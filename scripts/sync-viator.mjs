import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

// Viator Partner API v2, GET /products/{product-code} (available with Basic access):
// https://docs.viator.com/partner-api/technical/#operation/products
const PRODUCT_ENDPOINT = 'https://api.viator.com/partner/products/';
// Full-access product lookup for selected URLs; not a catalog synchronization feed.
const BULK_ENDPOINT = `${PRODUCT_ENDPOINT}bulk`;
const SCHEDULES_ENDPOINT = 'https://api.viator.com/partner/availability/schedules/bulk';
const BULK_BATCH_SIZE = 25; // Keep payloads small; Viator allows up to 500 per request.
const PROJECT_ROOT = fileURLToPath(new URL('../', import.meta.url));
const PRODUCT_HOSTS = new Set(['www.viator.com', 'viator.com']);
const IMAGE_HOSTS = new Set([
  'media.tacdn.com',
  'media-cdn.tripadvisor.com',
  'dynamic-media-cdn.tripadvisor.com',
  'hare-media-cdn.tripadvisor.com', // Host in Viator's documented product examples.
]);
const ATTRIBUTION_PARAMS = new Map([
  ['mcid', /^\d{1,15}$/],
  ['pid', /^P\d{1,15}$/],
  ['medium', /^api$/],
  ['api_version', /^2\.0$/],
  ['version', /^2\.0$/],
]);
const PRODUCT_CODE = /^[a-z0-9][a-z0-9_-]{0,63}$/i;
const PRODUCT_PATH = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?tours\/[^/]+\/[^/]+\/d\d+-([a-z0-9][a-z0-9_-]{0,63})\/?$/i;
const MAX_RESPONSE_BYTES = 4 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;
const IMPORT_TIMEOUT_MS = 120_000;

// These messages are constructed here, never from a network or filesystem error.
class SyncError extends Error {}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function positiveInteger(value) {
  return Number.isSafeInteger(value) && value > 0;
}

function safeUrl(value, hosts, apiKey) {
  if (
    typeof value !== 'string' ||
    value.length > 2048 ||
    !/^https:\/\//i.test(value) ||
    /[\s\\\u0000-\u001f\u007f]/u.test(value)
  ) return null;

  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      !hosts.has(url.hostname) ||
      url.username || url.password || url.port
    ) return null;
    const path = decodeURIComponent(url.pathname);
    if (apiKey && path.includes(apiKey)) return null;
    return url;
  } catch {
    return null;
  }
}

function productUrl(value, apiKey) {
  const url = safeUrl(value, PRODUCT_HOSTS, apiKey);
  if (!url || value.includes('#')) return null;

  // The documented affiliate URL must be used verbatim for attribution. Reject
  // unexpected parameters instead of rewriting it. We never request a campaign.
  const seen = new Set();
  for (const [name, param] of url.searchParams) {
    if (seen.has(name) || !ATTRIBUTION_PARAMS.get(name)?.test(param) || (apiKey && param.includes(apiKey))) {
      return null;
    }
    seen.add(name);
  }
  return value;
}

function imageUrl(value, apiKey) {
  const url = safeUrl(value, IMAGE_HOSTS, apiKey);
  if (!url) return null;
  url.hash = '';

  // CDN dimensions may be encoded in the query. Discard all other parameters.
  const dimensions = new URLSearchParams();
  for (const [name, pattern] of [
    ['w', /^[1-9]\d{0,4}$/],
    ['h', /^[1-9]\d{0,4}$/],
    ['s', /^[01]$/],
  ]) {
    const param = url.searchParams.get(name);
    if (param !== null && pattern.test(param) && (!apiKey || !param.includes(apiKey))) {
      dimensions.set(name, param);
    }
  }
  url.search = dimensions.toString();
  return url.href;
}

function pickImage(images, apiKey) {
  let fallback = null;
  for (const image of Array.isArray(images) ? images : []) {
    let best = null;
    for (const variant of Array.isArray(image?.variants) ? image.variants : []) {
      const { width, height } = variant ?? {};
      if (!positiveInteger(width) || !positiveInteger(height)) continue;
      const url = imageUrl(variant.url, apiKey);
      if (!url) continue;
      if (!best || width * height > best.width * best.height) best = { url, width, height };
    }
    if (best && image.isCover === true) return best;
    fallback ??= best;
  }
  return fallback;
}

function normalizeDuration(duration) {
  const fixed = duration?.fixedDurationInMinutes;
  if (positiveInteger(fixed)) return { fromMinutes: fixed, toMinutes: fixed };
  const from = duration?.variableDurationFromMinutes;
  const to = duration?.variableDurationToMinutes;
  const fromMinutes = positiveInteger(from) ? from : null;
  const toMinutes = positiveInteger(to) ? to : null;
  if (fromMinutes === null && toMinutes === null) return null;
  if (fromMinutes !== null && toMinutes !== null && fromMinutes > toMinutes) return null;
  return { fromMinutes, toMinutes };
}

function projectProduct(product, code, apiKey, includeImage = true) {
  if (!isObject(product) || product.productCode !== code || product.status !== 'ACTIVE') {
    throw new SyncError('unexpected or inactive product');
  }
  const score = product.reviews?.combinedAverageRating;
  const count = product.reviews?.totalReviews;
  return {
    productCode: code,
    productUrl: productUrl(product.productUrl, apiKey),
    ...(includeImage ? { image: pickImage(product.images, apiKey) } : {}),
    duration: normalizeDuration(product.itinerary?.duration),
    // The single-product endpoint's pricingInfo defines age bands and units, not amounts.
    fromPrice: null,
    rating: Number.isFinite(score) && score >= 0 && score <= 5 &&
      Number.isSafeInteger(count) && count >= 0 ? { score, count } : null,
  };
}

function projectSelectedProduct(product, code, apiKey) {
  const projection = projectProduct(product, code, apiKey);
  const text = (value) => typeof value === 'string' && !value.includes(apiKey)
    ? value.trim().slice(0, 600) || null : null;
  const list = (items) => Array.isArray(items) ? [...new Set(items.slice(0, 40)
    .map((item) => text(item?.otherDescription) ?? text(item?.typeDescription))
    .filter((item) => item && item !== 'Other'))] : [];
  const pricingType = product.pricingInfo?.type;
  return {
    ...projection,
    reviewDetails: {
      title: text(product.title),
      supplier: text(product.supplier?.name),
      pricingType: pricingType === 'PER_PERSON' || pricingType === 'UNIT' ? pricingType : null,
      privateTour: typeof product.itinerary?.privateTour === 'boolean' ? product.itinerary.privateTour : null,
      inclusions: list(product.inclusions),
      exclusions: list(product.exclusions),
    },
  };
}

async function readProductCodes(projectRoot) {
  let experiences;
  try {
    experiences = JSON.parse(await readFile(join(projectRoot, 'data', 'experiences.json'), 'utf8'));
  } catch {
    throw new SyncError('could not read data/experiences.json as JSON');
  }
  if (!Array.isArray(experiences)) throw new SyncError('experiences must be a JSON array');

  const codes = new Set();
  for (const [index, experience] of experiences.entries()) {
    if (!isObject(experience)) throw new SyncError(`experience ${index + 1} must be an object`);
    const code = experience.viatorCode;
    if (code === undefined || code === null) continue;
    if (typeof code !== 'string' || !PRODUCT_CODE.test(code)) {
      throw new SyncError(`experience ${index + 1} has an invalid Viator product code`);
    }
    codes.add(code);
  }
  return codes;
}

async function readSelectedCodes(projectRoot, file) {
  let contents;
  try {
    contents = await readFile(resolve(projectRoot, file), 'utf8');
  } catch {
    throw new SyncError('could not read the tour URL list');
  }

  const codes = new Set();
  for (const [index, rawLine] of contents.split(/\r\n|\n|\r/).entries()) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const url = safeUrl(line, PRODUCT_HOSTS);
    const code = url?.pathname.match(PRODUCT_PATH)?.[1];
    if (!code) throw new SyncError(`line ${index + 1} must be a direct HTTPS Viator tour URL`);
    codes.add(code);
  }
  if (!codes.size) throw new SyncError('the tour URL list is empty');
  return codes;
}

async function readBoundedJson(response) {
  const reader = response.body?.getReader();
  if (!reader) throw new SyncError('empty response');
  const chunks = [];
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_RESPONSE_BYTES) {
        void reader.cancel().catch(() => {});
        throw new SyncError('response exceeded the size limit');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, length)));
  } catch {
    throw new SyncError('response was not valid JSON');
  }
}

async function fetchViatorJson(url, apiKey, fetchImpl, signal, body) {
  try {
    signal.throwIfAborted();
    const response = await fetchImpl(url, {
      method: body === undefined ? 'GET' : 'POST',
      headers: {
        'exp-api-key': apiKey,
        Accept: 'application/json;version=2.0',
        'Accept-Language': 'en-US',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json;version=2.0' }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      redirect: 'error',
      signal,
    });
    if (!response.ok || response.redirected) {
      void response.body?.cancel().catch(() => {});
      const { status } = response;
      throw new SyncError(Number.isInteger(status) && status >= 100 && status <= 599
        ? `unexpected HTTP status ${status}` : 'unexpected HTTP response');
    }
    const product = await readBoundedJson(response);
    signal.throwIfAborted();
    return product;
  } catch (error) {
    if (signal.aborted) throw new SyncError('request timed out');
    if (error instanceof SyncError) throw error;
    throw new SyncError('network request failed');
  }
}

function indexBulk(response, productCodes, label) {
  if (!Array.isArray(response)) throw new SyncError(`expected an array of ${label}s`);
  const pending = new Set(productCodes);
  const byCode = new Map();
  for (const item of response) {
    if (!isObject(item) || !pending.delete(item.productCode)) {
      throw new SyncError(`duplicate or unexpected ${label} in response`);
    }
    byCode.set(item.productCode, item);
  }
  if (pending.size) throw new SyncError(`response omitted ${pending.size} requested ${label}(s)`);
  return byCode;
}

async function fetchBulk(productCodes, apiKey, fetchImpl, signal) {
  const response = await fetchViatorJson(BULK_ENDPOINT, apiKey, fetchImpl, signal, { productCodes });
  return indexBulk(response, productCodes, 'product');
}

async function writeSnapshot(path, snapshot) {
  let tempDir;
  try {
    await mkdir(dirname(path), { recursive: true });
    tempDir = await mkdtemp(join(dirname(path), '.viator-'));
    const tempFile = join(tempDir, 'snapshot.json');
    await writeFile(tempFile, `${JSON.stringify(snapshot, null, 2)}\n`, { flag: 'wx' });
    await rename(tempFile, path);
  } catch {
    throw new SyncError('could not atomically write the snapshot');
  } finally {
    if (tempDir) await rm(tempDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function publishSelection(projectRoot, reviewedCodes, apiKey) {
  let selected;
  try {
    selected = JSON.parse(await readFile(join(projectRoot, '.viator-cache/selected-snapshot.json'), 'utf8'));
  } catch {
    throw new SyncError('could not read the local selected snapshot');
  }
  if (!isObject(selected?.products) || !Number.isFinite(Date.parse(selected.importedAt)) ||
      !Array.isArray(selected.inactiveProductCodes) || selected.inactiveProductCodes.length > 0) {
    throw new SyncError('the selected snapshot is invalid or contains inactive products');
  }
  const entries = Object.entries(selected.products);
  if (!entries.length) throw new SyncError('the selected snapshot has no products');

  const products = Object.fromEntries(entries.map(([code, product]) => {
    if (!reviewedCodes.has(code) || product?.productCode !== code) {
      throw new SyncError('each selected product must match an entry in the editorial catalog');
    }
    // Keep supplier photos and review notes out of the website data.
    const projection = projectProduct({
      productCode: code,
      status: 'ACTIVE',
      productUrl: product.productUrl,
      itinerary: { duration: {
        variableDurationFromMinutes: product.duration?.fromMinutes,
        variableDurationToMinutes: product.duration?.toMinutes,
      } },
      reviews: { combinedAverageRating: product.rating?.score, totalReviews: product.rating?.count },
    }, code, apiKey, false);
    if (projection.productUrl && new URL(projection.productUrl).pathname.match(PRODUCT_PATH)?.[1] !== code) {
      throw new SyncError('a selected booking link does not match its catalog product');
    }
    return [code, projection];
  }));
  const path = 'data/viator-public.json';
  await writeSnapshot(join(projectRoot, path), { importedAt: new Date(selected.importedAt).toISOString(), products });
  return `Published ${entries.length} reviewed Viator product(s) into ${path}.`;
}

function priceProjection(product, schedule) {
  const { type, unitType } = product.pricingInfo ?? {};
  const units = ['GROUP', 'ROOM', 'PACKAGE', 'VEHICLE', 'BIKE', 'BOAT', 'AIRCRAFT'];
  const unit = type === 'PER_PERSON' ? 'person' :
    type === 'UNIT' ? (units.includes(unitType) ? unitType.toLowerCase() : 'unit') : null;
  const amount = schedule.summary?.fromPrice;
  const currency = schedule.currency;
  if (!unit || !Number.isFinite(amount) || amount <= 0 ||
      typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency)) return null;
  return { amount, currency, unit };
}

async function syncPrices({ codes, projectRoot, getApiKey, fetchImpl, requestTimeoutMs }) {
  let published;
  try {
    published = JSON.parse(await readFile(join(projectRoot, 'data/viator-public.json'), 'utf8'));
  } catch {
    throw new SyncError('could not read the public Viator catalog');
  }
  if (!isObject(published?.products)) throw new SyncError('invalid public Viator catalog');
  const selected = [...codes].filter((code) => published.products[code]?.productCode === code);
  if (!selected.length) throw new SyncError('no published products match the editorial catalog');

  const apiKey = (await getApiKey())?.trim();
  if (!apiKey || !/^[\x21-\x7e]+$/.test(apiKey)) throw new SyncError('set a valid VIATOR_API_KEY to import prices');
  const deadline = AbortSignal.timeout(IMPORT_TIMEOUT_MS);
  const signal = () => AbortSignal.any([deadline, AbortSignal.timeout(requestTimeoutMs)]);
  const prices = [];
  for (let offset = 0; offset < selected.length; offset += BULK_BATCH_SIZE) {
    const batch = selected.slice(offset, offset + BULK_BATCH_SIZE);
    const products = await fetchBulk(batch, apiKey, fetchImpl, signal());
    if ([...products.values()].some(({ status }) => status !== 'ACTIVE' && status !== 'INACTIVE')) {
      throw new SyncError('unexpected product status in price refresh');
    }
    const productCodes = batch.filter((code) => products.get(code).status === 'ACTIVE');
    if (!productCodes.length) continue;
    const result = await fetchViatorJson(SCHEDULES_ENDPOINT, apiKey, fetchImpl, signal(), { productCodes });
    const schedules = indexBulk(result?.availabilitySchedules, productCodes, 'schedule');
    for (const code of productCodes) {
      const price = priceProjection(products.get(code), schedules.get(code));
      if (price) prices.push([code, price]);
    }
  }

  const path = 'data/viator-prices.json';
  await writeSnapshot(join(projectRoot, path), { checkedAt: new Date().toISOString(), prices: Object.fromEntries(prices) });
  return `Imported starting prices for ${prices.length} of ${selected.length} published Viator product(s) into ${path}.`;
}

async function syncViator({ codes, projectRoot, relativePath, selected, bulk, getApiKey, fetchImpl, requestTimeoutMs }) {
  const outputs = [];
  const inactiveProductCodes = [];
  if (codes.size > 0) {
    const apiKey = (await getApiKey())?.trim();
    if (!apiKey || !/^[\x21-\x7e]+$/.test(apiKey)) {
      throw new SyncError('set a valid VIATOR_API_KEY to import products');
    }

    const importDeadline = AbortSignal.timeout(IMPORT_TIMEOUT_MS);
    const newSignal = () => AbortSignal.any([importDeadline, AbortSignal.timeout(requestTimeoutMs)]);
    const collect = (product, code) => {
      if (selected && product?.productCode === code && product.status === 'INACTIVE') {
        inactiveProductCodes.push(code);
        return;
      }
      outputs.push([code, selected ? projectSelectedProduct(product, code, apiKey) :
        projectProduct(product, code, apiKey, relativePath !== 'data/viator-public.json')]);
    };
    const orderedCodes = [...codes];
    if (bulk) {
      for (let offset = 0; offset < orderedCodes.length; offset += BULK_BATCH_SIZE) {
        const batch = orderedCodes.slice(offset, offset + BULK_BATCH_SIZE);
        try {
          const byCode = await fetchBulk(batch, apiKey, fetchImpl, newSignal());
          for (const code of batch) collect(byCode.get(code), code);
        } catch (error) {
          const reason = error instanceof SyncError ? error.message : 'unexpected failure';
          throw new SyncError(`Viator bulk lookup failed for products ${offset + 1}–${offset + batch.length} (${reason})`);
        }
      }
    } else {
      for (const [index, code] of orderedCodes.entries()) {
        try {
          const product = await fetchViatorJson(`${PRODUCT_ENDPOINT}${encodeURIComponent(code)}`, apiKey, fetchImpl, newSignal());
          collect(product, code);
        } catch (error) {
          const reason = error instanceof SyncError ? error.message : 'unexpected failure';
          throw new SyncError(`product ${index + 1} of ${codes.size} failed (${reason})`);
        }
      }
    }
  }
  const snapshot = {
    importedAt: new Date().toISOString(),
    products: Object.fromEntries(outputs),
    ...(selected ? { inactiveProductCodes } : {}),
  };
  await writeSnapshot(join(projectRoot, relativePath), snapshot);
  const inactive = inactiveProductCodes.length ? ` ${inactiveProductCodes.length} inactive product(s) recorded separately.` : '';
  return `Imported ${outputs.length} Viator product(s) into ${relativePath}.${inactive}`;
}

export async function runCli({
  args = process.argv.slice(2),
  env = process.env,
  projectRoot = PROJECT_ROOT,
  fetchImpl = globalThis.fetch,
  requestTimeoutMs = REQUEST_TIMEOUT_MS,
  stdout = process.stdout,
} = {}) {
  try {
    if (Object.hasOwn(env, 'VERCEL') || Object.hasOwn(env, 'CI')) {
      throw new SyncError('this command must be run locally, outside Vercel and CI');
    }
    const publish = args.length === 1 && args[0] === '--publish';
    const promote = args.length === 1 && args[0] === '--publish-selection';
    const prices = args.length === 1 && args[0] === '--prices';
    const selected = args[0] === '--urls' && Boolean(args[1]) && !args[1].startsWith('-') &&
      (args.length === 2 || (args.length === 3 && ['--codes-only', '--bulk'].includes(args[2])));
    if (args.length > 0 && !publish && !selected && !promote && !prices) {
      throw new SyncError('usage: node scripts/sync-viator.mjs [--publish | --publish-selection | --prices | --urls <file> [--codes-only | --bulk]]');
    }
    const codes = selected ? await readSelectedCodes(projectRoot, args[1]) : await readProductCodes(projectRoot);
    if (selected && args[2] === '--codes-only') {
      stdout.write(`${[...codes].join('\n')}\n`);
      return 0;
    }
    const relativePath = publish ? 'data/viator-public.json' :
      selected ? '.viator-cache/selected-snapshot.json' : '.viator-cache/snapshot.json';

    const getApiKey = async () => {
      if (env.VIATOR_API_KEY !== undefined) return env.VIATOR_API_KEY;
      try {
        return parseEnv(await readFile(join(projectRoot, '.env.local'), 'utf8')).VIATOR_API_KEY;
      } catch (error) {
        if (error?.code === 'ENOENT') return undefined;
        throw new SyncError('could not load the project .env.local');
      }
    };
    const bulk = selected && args[2] === '--bulk';
    const request = { codes, projectRoot, getApiKey, fetchImpl, requestTimeoutMs };
    const summary = promote ? await publishSelection(projectRoot, codes, (await getApiKey())?.trim()) :
      prices ? await syncPrices(request) : await syncViator({ ...request, relativePath, selected, bulk });
    stdout.write(`${summary}\n`);
    return 0;
  } catch (error) {
    const message = error instanceof SyncError ? error.message : 'unexpected importer failure';
    stdout.write(`Viator sync failed: ${message}.\n`);
    return 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await runCli();
}
