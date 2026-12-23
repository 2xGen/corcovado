import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { runCli } from './sync-viator.mjs';

const KEY = 'fake-api-key-for-tests';
const CODE = '46340P1';
const SECOND_CODE = '245350P2';
const PRIVATE_PATH = '.viator-cache/snapshot.json';
const SELECTED_PATH = '.viator-cache/selected-snapshot.json';
const PUBLIC_PATH = 'data/viator-public.json';
const PRICES_PATH = 'data/viator-prices.json';
const EMPTY_SNAPSHOT = { importedAt: null, products: {} };

async function setup(t, experiences = [{ viatorCode: CODE }]) {
  const projectRoot = await mkdtemp(join(tmpdir(), 'viator-sync-'));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  await mkdir(join(projectRoot, 'data'));
  await writeFile(join(projectRoot, 'data', 'experiences.json'), JSON.stringify(experiences));
  const run = async (options = {}) => {
    let output = '';
    const fetchImpl = t.mock.fn(options.fetchImpl ?? (() => {
      throw new Error('test must inject a local fetch mock');
    }));
    const exitCode = await runCli({
      args: [],
      env: { VIATOR_API_KEY: KEY },
      projectRoot,
      ...options,
      fetchImpl,
      stdout: { write: (text) => { output += text; } },
    });
    return { exitCode, output, calls: fetchImpl.mock.calls };
  };
  return {
    projectRoot,
    run,
    snapshot: async (path = PRIVATE_PATH) => JSON.parse(await readFile(join(projectRoot, path), 'utf8')),
  };
}

function variant(url, width = 400, height = 300) {
  return { url, width, height };
}

test('default sync uses the v2 single-product endpoint and saves only the safe projection', async (t) => {
  const experiences = [{ viatorCode: CODE, notes: 'local source' }, {}, { viatorCode: CODE }];
  const app = await setup(t, experiences);
  const publicFile = join(app.projectRoot, PUBLIC_PATH);
  await writeFile(publicFile, JSON.stringify(EMPTY_SNAPSHOT));
  await writeFile(join(app.projectRoot, '.env.local'), 'VIATOR_API_KEY="not-the-shell-key"\n');
  const affiliateUrl = `https://www.viator.com/en-GB/tours/Drake-Bay/Sirena/d762-${CODE}?mcid=42383&pid=P00045135&medium=api&version=2.0`;

  const result = await app.run({
    fetchImpl: async () => Response.json({
      productCode: CODE,
      status: 'ACTIVE',
      title: 'Private raw text',
      supplier: { contactEmail: 'someone@example.test', apiKey: KEY },
      productUrl: affiliateUrl,
      images: [
        { variants: [variant('https://media.tacdn.com/large-noncover.jpg', 2400, 1600)] },
        { isCover: true, variants: [
          variant('https://media.tacdn.com/cover-small.jpg'),
          variant('https://media.tacdn.com.untrusted.example/not-a-cover.jpg', 3000, 2000),
          variant(`https://dynamic-media-cdn.tripadvisor.com/media/cover.jpg?w=800&h=600&s=1&token=${KEY}#raw`, 800, 600),
        ] },
      ],
      itinerary: { itineraryType: 'STANDARD', duration: { fixedDurationInMinutes: 480 } },
      pricingInfo: { type: 'PER_PERSON', ageBands: [{ ageBand: 'ADULT', startAge: 18, endAge: 99 }] },
      reviews: { combinedAverageRating: 4.8, totalReviews: 113, sources: [{ provider: 'VIATOR' }] },
    }),
  });

  assert.equal(result.exitCode, 0, result.output);
  assert.equal(result.output, 'Imported 1 Viator product(s) into .viator-cache/snapshot.json.\n');
  assert.equal(result.calls.length, 1);
  const [url, options] = result.calls[0].arguments;
  assert.equal(url, `https://api.viator.com/partner/products/${CODE}`);
  assert.equal(options.method, 'GET');
  assert.equal(options.redirect, 'error');
  assert.ok(options.signal instanceof AbortSignal);
  assert.deepEqual(options.headers, {
    'exp-api-key': KEY,
    Accept: 'application/json;version=2.0',
    'Accept-Language': 'en-US',
  });

  const snapshot = await app.snapshot();
  assert.equal(new Date(snapshot.importedAt).toISOString(), snapshot.importedAt);
  assert.deepEqual(snapshot.products, {
    [CODE]: {
      productCode: CODE,
      productUrl: affiliateUrl,
      image: {
        url: 'https://dynamic-media-cdn.tripadvisor.com/media/cover.jpg?w=800&h=600&s=1',
        width: 800,
        height: 600,
      },
      duration: { fromMinutes: 480, toMinutes: 480 },
      fromPrice: null,
      rating: { score: 4.8, count: 113 },
    },
  });
  assert.deepEqual(await app.snapshot(PUBLIC_PATH), EMPTY_SNAPSHOT);
  assert.deepEqual(JSON.parse(await readFile(join(app.projectRoot, 'data', 'experiences.json'), 'utf8')), experiences);
});

test('publish updates the public file only and excludes supplier photos', async (t) => {
  const app = await setup(t, [{ viatorCode: CODE }, { viatorCode: SECOND_CODE }]);
  const publicFile = join(app.projectRoot, PUBLIC_PATH);
  await writeFile(publicFile, JSON.stringify(EMPTY_SNAPSHOT));
  await writeFile(join(app.projectRoot, '.env.local'), `export VIATOR_API_KEY = "${KEY}" # local\n`);
  const result = await app.run({
    args: ['--publish'],
    env: {},
    fetchImpl: async (url) => Response.json(url.endsWith(CODE) ? {
      productCode: CODE,
      status: 'ACTIVE',
      productUrl: 'https://www.viator.com@untrusted.example/sirena',
      images: [
        { isCover: true, variants: [
          variant('http://media.tacdn.com/plain-http.jpg'),
          variant('https://user@media.tacdn.com/credential.jpg'),
          variant('https://media.tacdn.com:444/alternate-port.jpg'),
          variant('https://dynamic-media-cdn.tripadvisor.com.example.test/bad-host.jpg'),
          variant(`https://media.tacdn.com/${KEY}/secret-in-path.jpg`),
          variant('https://media.tacdn.com/not-a-number.jpg', '640', 480),
        ] },
        { variants: [variant('https://hare-media-cdn.tripadvisor.com/fallback.jpg?visitor=private')] },
      ],
      itinerary: { duration: { variableDurationFromMinutes: 180, variableDurationToMinutes: 240 } },
      reviews: { combinedAverageRating: 5.1, totalReviews: 17 },
    } : {
      productCode: SECOND_CODE,
      status: 'ACTIVE',
      productUrl: `https://www.viator.com/tours/example?mcid=123&email=user@example.test&key=${KEY}`,
      itinerary: { duration: { variableDurationToMinutes: 90 } },
      reviews: { combinedAverageRating: 0, totalReviews: 0 },
    }),
  });

  assert.equal(result.exitCode, 0, result.output);
  assert.equal(result.output, 'Imported 2 Viator product(s) into data/viator-public.json.\n');
  assert.ok(result.calls.every(({ arguments: [, request] }) => request.headers['exp-api-key'] === KEY));
  assert.deepEqual((await app.snapshot(PUBLIC_PATH)).products, {
    [CODE]: {
      productCode: CODE,
      productUrl: null,
      duration: { fromMinutes: 180, toMinutes: 240 },
      fromPrice: null,
      rating: null,
    },
    [SECOND_CODE]: {
      productCode: SECOND_CODE,
      productUrl: null,
      duration: { fromMinutes: null, toMinutes: 90 },
      fromPrice: null,
      rating: { score: 0, count: 0 },
    },
  });
  await assert.rejects(() => app.snapshot(), { code: 'ENOENT' });
});

test('any product failure preserves the previous destination and does not print raw data', async (t) => {
  const app = await setup(t, [{ viatorCode: CODE }, { viatorCode: SECOND_CODE }]);
  const previous = ' {\n "importedAt": null, "products": {} \n}\n';
  const publicFile = join(app.projectRoot, PUBLIC_PATH);
  await writeFile(publicFile, previous);

  for (const [failure, reason] of [
    [() => new Response(`raw body with ${KEY}`, { status: 429 }), 'unexpected HTTP status 429'],
    [() => Response.redirect('https://untrusted.example/collect'), 'unexpected HTTP status 302'],
    [() => new Response(`malformed text containing ${KEY}`), 'response was not valid JSON'],
    [() => Response.json({ productCode: 'different', status: 'ACTIVE' }), 'unexpected or inactive product'],
    [() => Response.json({ productCode: SECOND_CODE }), 'unexpected or inactive product'],
    [() => Response.json({ productCode: SECOND_CODE, status: 'INACTIVE' }), 'unexpected or inactive product'],
    [() => new Response(new Uint8Array(4 * 1024 * 1024 + 1)), 'response exceeded the size limit'],
    [() => { throw new Error(`network error includes ${KEY}`); }, 'network request failed'],
  ]) {
    const result = await app.run({
      args: ['--publish'],
      fetchImpl: async (url) => url.endsWith(CODE)
        ? Response.json({ productCode: CODE, status: 'ACTIVE' }) : failure(),
    });
    assert.equal(result.exitCode, 1);
    assert.equal(result.calls.length, 2);
    assert.equal(result.output, `Viator sync failed: product 2 of 2 failed (${reason}).\n`);
    assert.equal(await readFile(publicFile, 'utf8'), previous);
    assert.deepEqual((await readdir(join(app.projectRoot, 'data'))).sort(), ['experiences.json', 'viator-public.json']);
    await assert.rejects(() => app.snapshot(), { code: 'ENOENT' });
  }
});

test('the per-request deadline also applies to reading the response body', async (t) => {
  const app = await setup(t);
  const result = await app.run({
    requestTimeoutMs: 20,
    fetchImpl: async (_, { signal }) => new Response(new ReadableStream({
      start(controller) {
        const keepAlive = setTimeout(() => controller.error(new Error('missing abort')), 1000);
        signal.addEventListener('abort', () => {
          clearTimeout(keepAlive);
          controller.error(signal.reason);
        }, { once: true });
      },
    })),
  });
  assert.equal(result.exitCode, 1);
  assert.equal(result.output, 'Viator sync failed: product 1 of 1 failed (request timed out).\n');
  await assert.rejects(() => app.snapshot(), { code: 'ENOENT' });
});

test('cloud flags, unknown arguments, and a missing or blank shell key stop before requests', async (t) => {
  const app = await setup(t);
  const envFile = join(app.projectRoot, '.env.local');
  for (const options of [{ env: { VERCEL: '1' } }, { env: { CI: 'false' } }, { args: [KEY] }, { env: {} }]) {
    const result = await app.run(options);
    assert.equal(result.exitCode, 1);
    assert.equal(result.calls.length, 0);
    assert.doesNotMatch(result.output, new RegExp(KEY));
  }
  await writeFile(envFile, `VIATOR_API_KEY=${KEY}\n`);
  const blank = await app.run({ env: { VIATOR_API_KEY: '' } });
  assert.equal(blank.exitCode, 1);
  assert.equal(blank.calls.length, 0);
  await assert.rejects(() => app.snapshot(), { code: 'ENOENT' });
});

test('input is validated before fetching and a site with no codes needs no key', async (t) => {
  const bad = await setup(t, [{ viatorCode: CODE }, { viatorCode: '../../unsupported?key=secret' }]);
  const failure = await bad.run();
  assert.equal(failure.exitCode, 1);
  assert.equal(failure.calls.length, 0);
  assert.equal(failure.output, 'Viator sync failed: experience 2 has an invalid Viator product code.\n');
  await assert.rejects(() => bad.snapshot(), { code: 'ENOENT' });

  const empty = await setup(t, [{}, { viatorCode: null }]);
  const allowed = await empty.run({ env: {} });
  assert.equal(allowed.exitCode, 0, allowed.output);
  assert.equal(allowed.calls.length, 0);
  assert.deepEqual((await empty.snapshot()).products, {});
});

test('a curated list extracts and deduplicates codes without a key or a request', async (t) => {
  const app = await setup(t);
  const list = 'tour picks.txt';
  await writeFile(join(app.projectRoot, list), [
    '# Hand-picked tours',
    ` https://www.viator.com/tours/Drake-Bay/Sirena/d762-${CODE}?pid=P123#photos `,
    '',
    `https://viator.com/en-GB/tours/Drake-Bay/Trek/d762-${SECOND_CODE}/`,
    `https://www.viator.com/en-US/tours/Drake-Bay/Sirena/d762-${CODE}`,
  ].join('\r\n'));
  const result = await app.run({ args: ['--urls', list, '--codes-only'], env: {} });

  assert.equal(result.exitCode, 0, result.output);
  assert.equal(result.output, `${CODE}\n${SECOND_CODE}\n`);
  assert.equal(result.calls.length, 0);
  await assert.rejects(() => app.snapshot(SELECTED_PATH), { code: 'ENOENT' });
});

test('a selected import requests only its codes and leaves other snapshots untouched', async (t) => {
  const app = await setup(t);
  const list = 'tour-urls.txt';
  await writeFile(join(app.projectRoot, list), `https://www.viator.com/tours/Drake-Bay/Trek/d762-${SECOND_CODE}\n`);
  await writeFile(join(app.projectRoot, '.env.local'), `VIATOR_API_KEY=${KEY}\n`);
  await writeFile(join(app.projectRoot, PUBLIC_PATH), JSON.stringify(EMPTY_SNAPSHOT));
  const result = await app.run({
    args: ['--urls', list],
    env: {},
    fetchImpl: async () => Response.json({
      productCode: SECOND_CODE,
      status: 'ACTIVE',
      images: [{ variants: [variant('https://media.tacdn.com/tour.jpg')] }],
    }),
  });

  assert.equal(result.exitCode, 0, result.output);
  assert.equal(result.output, `Imported 1 Viator product(s) into ${SELECTED_PATH}.\n`);
  assert.equal(result.calls.length, 1);
  assert.equal(result.calls[0].arguments[0], `https://api.viator.com/partner/products/${SECOND_CODE}`);
  assert.equal(result.calls[0].arguments[1].headers['exp-api-key'], KEY);
  assert.equal((await app.snapshot(SELECTED_PATH)).products[SECOND_CODE].image.url, 'https://media.tacdn.com/tour.jpg');
  assert.deepEqual(await app.snapshot(PUBLIC_PATH), EMPTY_SNAPSHOT);
  await assert.rejects(() => app.snapshot(), { code: 'ENOENT' });
});

test('invalid, empty, missing and publish-combined URL lists fail before requesting products', async (t) => {
  const app = await setup(t);
  const list = 'tour-urls.txt';
  const listPath = join(app.projectRoot, list);
  const args = ['--urls', list];
  assert.match((await app.run({ args })).output, /could not read the tour URL list/);

  for (const badUrl of [
    `https://www.viator.com.example.test/tours/Drake-Bay/Sirena/d762-${CODE}`,
    `https://www.viator.com/searchResults/all?text=${CODE}`,
    `https://www.viator.com/tours/Drake-Bay/Sirena/d762-${CODE}/extra`,
    `https://viator.com@untrusted.example/tours/Drake-Bay/Sirena/d762-${CODE}`,
    `http://www.viator.com/tours/Drake-Bay/Sirena/d762-${CODE}`,
  ]) {
    await writeFile(listPath, `https://www.viator.com/tours/Drake-Bay/Trek/d762-${SECOND_CODE}\n${badUrl}\n`);
    const result = await app.run({ args });
    assert.equal(result.exitCode, 1);
    assert.equal(result.calls.length, 0);
    assert.match(result.output, /line 2 must be a direct HTTPS Viator tour URL/);
  }

  await writeFile(listPath, '# Add URLs here\n\n');
  const empty = await app.run({ args });
  assert.equal(empty.exitCode, 1);
  assert.equal(empty.calls.length, 0);
  assert.match(empty.output, /tour URL list is empty/);

  const publish = await app.run({ args: [...args, '--publish'] });
  assert.equal(publish.exitCode, 1);
  assert.equal(publish.calls.length, 0);
  assert.match(publish.output, /usage:/);
  await assert.rejects(() => app.snapshot(SELECTED_PATH), { code: 'ENOENT' });
});

test('selected bulk lookup batches POST requests and handles unordered active and inactive products', async (t) => {
  const app = await setup(t);
  const list = 'tour-urls.txt';
  const codes = Array.from({ length: 26 }, (_, index) => `64201P${index + 1}`);
  const inactive = codes[11];
  await writeFile(join(app.projectRoot, list), codes.map((code) => `https://www.viator.com/tours/Drake-Bay/Trek/d762-${code}`).join('\n'));
  await writeFile(join(app.projectRoot, PUBLIC_PATH), JSON.stringify(EMPTY_SNAPSHOT));
  const result = await app.run({
    args: ['--urls', list, '--bulk'],
    fetchImpl: async (_, options) => Response.json(JSON.parse(options.body).productCodes.reverse().map((code) => code === inactive
      ? { productCode: code, status: 'INACTIVE' }
      : {
        productCode: code,
        status: 'ACTIVE',
        title: `Title ${code}`,
        productUrl: `https://www.viator.com/tours/Drake-Bay/Trek/d762-${code}?mcid=1&pid=P123&medium=api&api_version=2.0`,
        images: [{ isCover: true, variants: [variant('https://media-cdn.tripadvisor.com/media/trek.jpg')] }],
        supplier: { name: 'Example guide', contact: KEY },
        pricingInfo: { type: 'UNIT' },
        itinerary: { privateTour: true },
        inclusions: [{ typeDescription: 'Lunch' }, { otherDescription: 'Lunch' }, { otherDescription: KEY }],
      })),
  });
  assert.equal(result.exitCode, 0, result.output);
  assert.equal(result.calls.length, 2);
  const [url, request] = result.calls[0].arguments;
  assert.equal(url, 'https://api.viator.com/partner/products/bulk');
  assert.equal(request.method, 'POST');
  assert.equal(request.headers['Content-Type'], 'application/json;version=2.0');
  assert.equal(request.headers['exp-api-key'], KEY);
  assert.equal(request.redirect, 'error');
  assert.deepEqual(JSON.parse(request.body), { productCodes: codes.slice(0, 25) });
  assert.deepEqual(JSON.parse(result.calls[1].arguments[1].body), { productCodes: codes.slice(25) });
  const snapshot = await app.snapshot(SELECTED_PATH);
  assert.deepEqual(snapshot.inactiveProductCodes, [inactive]);
  assert.deepEqual(Object.keys(snapshot.products), codes.filter((code) => code !== inactive));
  const first = snapshot.products[codes[0]];
  assert.equal(first.image.url, 'https://media-cdn.tripadvisor.com/media/trek.jpg');
  assert.match(first.productUrl, /&api_version=2\.0$/);
  assert.deepEqual(first.reviewDetails, {
    title: `Title ${codes[0]}`, supplier: 'Example guide', pricingType: 'UNIT', privateTour: true, inclusions: ['Lunch'], exclusions: [],
  });
  assert.ok(!JSON.stringify(snapshot).includes(KEY));
  assert.deepEqual(await app.snapshot(PUBLIC_PATH), EMPTY_SNAPSHOT);
});

test('incomplete, duplicate, or rejected bulk responses do not replace the previous snapshot', async (t) => {
  const app = await setup(t);
  const list = 'tour-urls.txt';
  const codes = [CODE, SECOND_CODE];
  await writeFile(join(app.projectRoot, list), codes.map((code) => `https://www.viator.com/tours/Drake-Bay/Trek/d762-${code}`).join('\n'));
  await mkdir(join(app.projectRoot, '.viator-cache'));
  await writeFile(join(app.projectRoot, SELECTED_PATH), JSON.stringify(EMPTY_SNAPSHOT));
  const product = (code) => ({ productCode: code, status: 'ACTIVE' });
  for (const [response, message] of [
    [Response.json([product(CODE)]), /omitted 1 requested product/],
    [Response.json([product(CODE), product(CODE)]), /duplicate or unexpected product/],
    [Response.json([product(CODE), product('OTHER')]), /duplicate or unexpected product/],
    [new Response(KEY, { status: 403 }), /unexpected HTTP status 403/],
  ]) {
    const result = await app.run({ args: ['--urls', list, '--bulk'], fetchImpl: async () => response });
    assert.equal(result.exitCode, 1);
    assert.match(result.output, message);
    assert.ok(!result.output.includes(KEY));
    assert.deepEqual(await app.snapshot(SELECTED_PATH), EMPTY_SNAPSHOT);
  }
});

test('publishing a reviewed local selection makes no requests and excludes review-only fields', async (t) => {
  const app = await setup(t);
  const selectedFile = join(app.projectRoot, SELECTED_PATH);
  const importedAt = '2026-12-23T09:00:00.000Z';
  const tracked = (code) => `https://www.viator.com/tours/Drake-Bay/Sirena/d762-${code}?pid=P123&medium=api`;
  const product = (code, productUrl = tracked(code)) => ({
    productCode: code,
    productUrl,
    image: variant('https://media-cdn.tripadvisor.com/sirena.jpg'),
    duration: { fromMinutes: 420, toMinutes: 480 },
    rating: { score: 4.8, count: 10 },
    reviewDetails: { title: 'Review only' },
  });
  const writeSelection = (value) => writeFile(selectedFile, JSON.stringify({
    importedAt, products: { [value.productCode]: value }, inactiveProductCodes: [],
  }));
  await mkdir(join(app.projectRoot, '.viator-cache'));
  await writeSelection(product(CODE));

  const options = { args: ['--publish-selection'], env: {} };
  const published = await app.run(options);
  assert.equal(published.exitCode, 0, published.output);
  assert.equal(published.calls.length, 0);
  const previous = await app.snapshot(PUBLIC_PATH);
  assert.equal(previous.importedAt, importedAt);
  assert.equal(previous.products[CODE].productUrl, tracked(CODE));
  assert.ok(!Object.hasOwn(previous.products[CODE], 'image'));
  assert.ok(!Object.hasOwn(previous.products[CODE], 'reviewDetails'));

  for (const invalid of [product(SECOND_CODE), product(CODE, tracked(SECOND_CODE))]) {
    await writeSelection(invalid);
    const result = await app.run(options);
    assert.equal(result.exitCode, 1, result.output);
    assert.equal(result.calls.length, 0);
    assert.deepEqual(await app.snapshot(PUBLIC_PATH), previous);
  }
});

test('price refresh requests only published editorial tours and publishes dated retail prices', async (t) => {
  const [unpublished, nonEditorial, inactive, missingPrice] = ['100P1', '200P1', '300P1', '400P1'];
  const codes = [CODE, SECOND_CODE, inactive, missingPrice];
  const app = await setup(t, [...codes, unpublished].map((viatorCode) => ({ viatorCode })));
  const published = { products: Object.fromEntries([...codes, nonEditorial].map((code) => [code, { productCode: code }])) };
  await writeFile(join(app.projectRoot, PUBLIC_PATH), JSON.stringify(published));
  const result = await app.run({
    args: ['--prices'],
    fetchImpl: async (url) => url.endsWith('/products/bulk') ? Response.json([
      { productCode: SECOND_CODE, status: 'ACTIVE', pricingInfo: { type: 'UNIT', unitType: 'GROUP' } },
      { productCode: missingPrice, status: 'ACTIVE', pricingInfo: { type: 'PER_PERSON' } },
      { productCode: inactive, status: 'INACTIVE' },
      { productCode: CODE, status: 'ACTIVE', pricingInfo: { type: 'PER_PERSON' } },
    ]) : Response.json({ availabilitySchedules: [
      { productCode: CODE, currency: 'USD', summary: { fromPrice: 125.5, fromPriceBeforeDiscount: 150 } },
      { productCode: SECOND_CODE, currency: 'CRC', summary: { fromPrice: 75000, partnerNetPrice: 60000 }, internal: KEY },
      { productCode: missingPrice, currency: 'USD', bookableItems: [] },
    ] }),
  });
  assert.equal(result.exitCode, 0, result.output);
  assert.deepEqual(result.calls.map(({ arguments: [url, options] }) => [url, options.method, JSON.parse(options.body)]), [
    ['https://api.viator.com/partner/products/bulk', 'POST', { productCodes: codes }],
    ['https://api.viator.com/partner/availability/schedules/bulk', 'POST', { productCodes: [CODE, SECOND_CODE, missingPrice] }],
  ]);
  const snapshot = await app.snapshot(PRICES_PATH);
  assert.equal(new Date(snapshot.checkedAt).toISOString(), snapshot.checkedAt);
  assert.deepEqual(snapshot.prices, {
    [CODE]: { amount: 125.5, currency: 'USD', unit: 'person' },
    [SECOND_CODE]: { amount: 75000, currency: 'CRC', unit: 'group' },
  });
  assert.deepEqual(await app.snapshot(PUBLIC_PATH), published);
});

test('a failed price refresh preserves the previous snapshot and does not print raw data', async (t) => {
  const app = await setup(t);
  await writeFile(join(app.projectRoot, PUBLIC_PATH), JSON.stringify({ products: { [CODE]: { productCode: CODE } } }));
  const previous = { checkedAt: '2026-12-22T09:00:00.000Z', prices: { [CODE]: { amount: 100, currency: 'USD', unit: 'person' } } };
  await writeFile(join(app.projectRoot, PRICES_PATH), JSON.stringify(previous));
  for (const [response, reason] of [
    [new Response(KEY, { status: 429 }), 'unexpected HTTP status 429'],
    [Response.json({ availabilitySchedules: [] }), 'response omitted 1 requested schedule(s)'],
  ]) {
    const result = await app.run({
      args: ['--prices'],
      fetchImpl: async (url) => url.endsWith('/products/bulk')
        ? Response.json([{ productCode: CODE, status: 'ACTIVE' }]) : response,
    });
    assert.equal(result.exitCode, 1, result.output);
    assert.ok(result.output.includes(reason));
    assert.ok(!result.output.includes(KEY));
    assert.deepEqual(await app.snapshot(PRICES_PATH), previous);
  }
});
