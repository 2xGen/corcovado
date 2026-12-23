import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { comparisonIds, groupDepartureTours, pickExperiences, readPreferences } from '../src/lib/planner.ts';
import { guides } from '../src/lib/guides.ts';
import { images } from '../src/lib/images.ts';

const catalog = JSON.parse(await readFile(new URL('../data/experiences.json', import.meta.url), 'utf8'));

test('planner respects origin, length, interest and budget without implying availability', () => {
  const result = pickExperiences(catalog, readPreferences({ base: 'drake-bay', time: 'day', interest: 'wildlife', budget: 'under150' }));
  assert.deepEqual(result.interestMatches.map(({ id }) => id), ['drake-sirena-day']);
  assert.deepEqual(result.otherRoutes.map(({ id }) => id), ['drake-san-pedrillo']);
  assert.deepEqual(result.checkBudget.map(({ id }) => id), ['drake-sirena-jacamar', 'drake-sirena-gitana-private']);
  assert.deepEqual(result.nearby.map(({ id }) => id), ['drake-cano-snorkeling', 'drake-cano-pacheco']);
});

test('Uvita or Sierpe does not silently substitute Drake Bay', () => {
  const result = pickExperiences(catalog, readPreferences({ base: 'uvita-or-sierpe', time: 'day', interest: 'convenience' }));
  const landRoutes = [...result.interestMatches, ...result.otherRoutes];
  assert.deepEqual([...new Set(landRoutes.map(({ origin }) => origin))].sort(), ['sierpe', 'uvita']);
  assert.ok(result.interestMatches.some(({ viatorCode }) => viatorCode === '412886P2'));
  assert.ok(result.otherRoutes.some(({ viatorCode }) => viatorCode === '5606772P6'));
});

test('unknown prices are not treated as in-budget', () => {
  const result = pickExperiences(catalog, readPreferences({ base: 'puerto-jimenez', time: 'day', budget: 'under150' }));
  assert.equal(result.interestMatches.length, 0);
  assert.equal(result.otherRoutes.length, 0);
  assert.deepEqual(result.checkBudget.map(({ id }) => id), ['puerto-sirena-day', 'puerto-sirena-pacheco-day']);
});

test('budget matching accepts imported USD per-person prices only', () => {
  const entry = catalog.find(({ id }) => id === 'puerto-sirena-day');
  const options = [
    { ...entry, id: 'usd-person', price: { amount: 140, currency: 'USD', unit: 'person' } },
    { ...entry, id: 'usd-group', price: { amount: 140, currency: 'USD', unit: 'group' } },
    { ...entry, id: 'crc-person', price: { amount: 75000, currency: 'CRC', unit: 'person' } },
  ];
  const filtered = pickExperiences(options, readPreferences({ budget: 'under150' }));
  assert.deepEqual(filtered.interestMatches.map(({ id }) => id), ['usd-person']);
  assert.deepEqual(filtered.checkBudget.map(({ id }) => id), ['usd-group', 'crc-person']);
  assert.equal(pickExperiences(options, readPreferences({})).interestMatches.length, 3);
});

test('planner falls back to closest catalog routes instead of an empty shortlist', () => {
  const multi = pickExperiences(catalog, readPreferences({ base: 'drake-bay', time: 'multi', interest: 'hiking', budget: '300-500' }));
  assert.equal(multi.interestMatches.length + multi.otherRoutes.length + multi.checkBudget.length, 0);
  assert.ok(multi.closestLength.length > 0);
  assert.ok(multi.closestLength.every(({ origin, length }) => origin === 'drake-bay' && length === 'overnight'));
  assert.ok(multi.closestLength[0].focus.includes('hiking'));
  assert.deepEqual(multi.closestBase.map(({ id }) => id), ['sierpe-osa-package']);

  const pricedDay = catalog
    .filter(({ origin, length, stations }) => origin === 'drake-bay' && length === 'day' && !(stations.length === 1 && stations[0] === 'cano-island'))
    .map((entry) => ({ ...entry, price: { amount: entry.id === 'drake-san-pedrillo' ? 125 : 110, currency: 'USD', unit: 'person' } }));
  const budget = pickExperiences(pricedDay, readPreferences({ base: 'drake-bay', time: 'day', interest: 'hiking', budget: '300-500' }));
  assert.equal(budget.interestMatches.length + budget.otherRoutes.length + budget.checkBudget.length, 0);
  assert.ok(budget.closestBudget.length > 0);
  assert.ok(budget.closestBudget.every(({ origin, length }) => origin === 'drake-bay' && length === 'day'));
  assert.equal(budget.closestBudget[0].id, 'drake-san-pedrillo');

  const uvitaOvernight = pickExperiences(catalog, readPreferences({ base: 'uvita', time: 'overnight', interest: 'hiking' }));
  assert.ok(uvitaOvernight.closestLength.every(({ origin, length }) => origin === 'uvita' && length === 'day'));
  assert.ok(uvitaOvernight.closestBase.every(({ origin, length }) => origin !== 'uvita' && length === 'overnight'));
  assert.ok(uvitaOvernight.closestBase.some(({ origin }) => origin === 'drake-bay'));
});

test('every planner preference combination returns at least one park route', () => {
  const bases = ['any', 'drake-bay', 'puerto-jimenez', 'sierpe', 'uvita', 'uvita-or-sierpe'];
  const times = ['any', 'day', 'overnight', 'multi'];
  const interests = ['wildlife', 'family', 'hiking', 'convenience'];
  const budgets = ['any', 'under150', '150-300', '300-500', '500-plus'];
  for (const base of bases) for (const time of times) for (const interest of interests) for (const budget of budgets) {
    const result = pickExperiences(catalog, readPreferences({ base, time, interest, budget }));
    const shown = result.interestMatches.length + result.otherRoutes.length + result.checkBudget.length
      + result.closestBudget.length + result.closestLength.length + result.closestBase.length;
    assert.ok(shown > 0, `${base} ${time} ${interest} ${budget}`);
  }
});

test('an overnight refuge is not a night inside Sirena', () => {
  const result = pickExperiences(catalog, readPreferences({ base: 'drake-bay', time: 'overnight', interest: 'wildlife' }));
  assert.equal(result.interestMatches.find(({ id }) => id === 'drake-sirena-overnight').nightsInPark, 1);
  assert.equal(result.interestMatches.find(({ id }) => id === 'two-stations-refuge').nightsInPark, 0);
});

test('invalid or duplicate query inputs are normalized safely', () => {
  assert.deepEqual(readPreferences({ base: ['drake-bay', 'sierpe'], time: 'unknown', interest: 'constructor', budget: 'bad' }),
    { base: 'any', time: 'any', interest: 'wildlife', budget: 'any' });
  const ids = ['a', 'b', 'c', 'd'];
  assert.deepEqual(comparisonIds({}, ids, ['a', 'b', 'c']), ['a', 'b', 'c']);
  assert.deepEqual(comparisonIds({ tour: ['', 'd', 'd', 'unknown', 'c', 'b', 'a'] }, ids, ['a']), ['d', 'c', 'b']);
  assert.deepEqual(comparisonIds({ tour: '' }, ids, ['a']), []);
});

test('catalog and guide image keys resolve to bundled stock assets', async () => {
  assert.equal(new Set(catalog.map(({ id }) => id)).size, catalog.length);
  assert.equal(new Set(catalog.map(({ viatorCode }) => viatorCode)).size, catalog.length);
  assert.equal(new Set(guides.map(({ path }) => path)).size, guides.length);
  for (const entry of catalog) assert.ok(images[entry.image], entry.id);
  for (const { related, image } of guides) {
    assert.ok(images[image]);
    for (const slug of related) assert.ok(guides.some((guide) => guide.slug === slug), slug);
  }
  for (const [key, photo] of Object.entries(images)) {
    assert.match(photo.src, /^\/images\/[a-z-]+\.webp$/, key);
    assert.ok(photo.alt, key);
    const bytes = await readFile(new URL(`../public${photo.src}`, import.meta.url));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', key);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', key);
  }
});

test('all selected listings keep tracked booking links without publishing supplier photos', async () => {
  const { products } = JSON.parse(await readFile(new URL('../data/viator-public.json', import.meta.url), 'utf8'));
  const codes = ['46340P1', '46340P2', '46340P3', '245350P2', '5681497P2', '384250P1', '370064P1',
    '324609P1', '46340P8', '46340P7', '473756P5', '86152P1', '86152P18',
    '245350P1', '412886P2', '364476P5', '5606772P6', '245350P6', '5492748P2', '5622971P4', '5622971P7',
    '302052P1', '290671P5'];

  for (const code of codes) {
    const entry = catalog.find(({ viatorCode }) => viatorCode === code);
    const product = products[code];
    assert.ok(entry?.supplier, code);
    assert.equal(product.productCode, code);
    assert.ok(!Object.hasOwn(product, 'image'), code);
    const link = new URL(product.productUrl);
    assert.ok(link.pathname.endsWith(`-${code}`), code);
    assert.match(link.searchParams.get('pid'), /^P\d+$/, code);
    assert.equal(product.fromPrice, null);
    assert.ok(!Object.hasOwn(product, 'reviewDetails'), code);
  }

  const byCode = (code) => catalog.find(({ viatorCode }) => viatorCode === code);
  assert.deepEqual(byCode('46340P3').stations, ['cano-island']);
  assert.equal(byCode('384250P1').nightsInPark, 1);
  assert.equal(byCode('46340P8').origin, 'puerto-jimenez');
  assert.equal(byCode('46340P8').nightsInPark, 1);
  assert.equal(byCode('86152P18').origin, 'sierpe');
  assert.deepEqual(byCode('86152P18').stations, ['sirena']);
});

test('San Pedrillo guide selects exactly six tours with distinct Viator listing photos', async () => {
  const selection = JSON.parse(await readFile(new URL('../data/san-pedrillo-tours.json', import.meta.url), 'utf8'));
  assert.deepEqual(selection.map(({ productCode }) => productCode), [
    '245350P1', '412886P2', '364476P5', '5606772P6', '245350P6', '5492748P2',
  ]);
  assert.equal(new Set(selection.map(({ photoUrl }) => photoUrl)).size, selection.length);
  for (const { photoUrl } of selection) {
    assert.match(photoUrl, /^https:\/\/media-cdn\.tripadvisor\.com\/media\/attractions-splice-spp-720x480\/(?:[\w-]+\/)+[\w-]+\.jpg$/);
  }
});

test('San Pedrillo additions use actual departures, lodging and route caveats', () => {
  const byCode = (code) => catalog.find(({ viatorCode }) => viatorCode === code);
  for (const code of ['412886P2', '364476P5', '5606772P6', '5492748P2']) {
    const tour = byCode(code);
    assert.equal(tour.origin, 'uvita', code);
    assert.equal(tour.length, 'day', code);
    assert.deepEqual(tour.stations, ['san-pedrillo'], code);
  }
  assert.equal(byCode('5492748P2').stationMayVary, true);
  assert.deepEqual(byCode('245350P1').stations, ['sirena', 'san-pedrillo']);
  const expedition = byCode('245350P6');
  assert.equal(expedition.origin, 'drake-bay');
  assert.equal(expedition.length, 'overnight');
  assert.equal(expedition.nightsInPark, 0);
  assert.deepEqual(expedition.stations, ['san-pedrillo']);
});

test('station comparison groups distinct and comparable day trips and overnights', () => {
  const guide = guides.find(({ slug }) => slug === 'sirena-vs-san-pedrillo');
  const tourIds = guide.tours.groups.flatMap(({ experienceIds }) => experienceIds);
  assert.equal(new Set(tourIds).size, 7);
  const byId = new Map(catalog.map((entry) => [entry.id, entry]));
  const [sameBase, otherBases, overnights] = guide.tours.groups
    .map(({ experienceIds }) => experienceIds.map((id) => byId.get(id)));

  assert.deepEqual(sameBase.map(({ origin, length, stations }) => [origin, length, stations]), [
    ['drake-bay', 'day', ['sirena']],
    ['drake-bay', 'day', ['san-pedrillo']],
  ]);
  assert.deepEqual(otherBases.map(({ origin, length }) => [origin, length]), [
    ['puerto-jimenez', 'day'], ['uvita', 'day'],
  ]);
  assert.ok(overnights.every(({ origin, length }) => origin === 'drake-bay' && length === 'overnight'));
  assert.deepEqual(overnights.map(({ nightsInPark }) => nightsInPark), [1, 0, 0]);
  assert.deepEqual(overnights[2].stations, ['sirena', 'san-pedrillo']);
});

test('departure groups separate snorkeling from land tours and keep mixed packages together', async () => {
  const uvita = JSON.parse(await readFile(new URL('../data/uvita-tours.json', import.meta.url), 'utf8'));
  const codes = ['412886P2', '5622971P4', '5622971P7'];
  assert.deepEqual(uvita.map(({ productCode }) => productCode), codes);
  assert.equal(new Set(uvita.map(({ photoUrl }) => photoUrl)).size, codes.length);
  for (const { photoUrl } of uvita) {
    assert.match(photoUrl, /^https:\/\/media-cdn\.tripadvisor\.com\/media\/attractions-splice-spp-720x480\/(?:[\w-]+\/)+[\w-]+\.jpg$/);
  }
  const routes = codes.map((code) => catalog.find(({ viatorCode }) => viatorCode === code));
  assert.ok(routes.every(({ origin }) => origin === 'uvita'));
  const launch = groupDepartureTours(routes);
  assert.deepEqual(launch.day.map(({ viatorCode }) => viatorCode), codes.slice(0, 2));
  assert.deepEqual(launch.marine.map(({ viatorCode }) => viatorCode), ['5622971P7']);
  assert.deepEqual(launch.overnight, []);

  const sierpe = groupDepartureTours(catalog.filter(({ origin }) => origin === 'sierpe'));
  assert.deepEqual(sierpe.marine, []);
  assert.deepEqual(sierpe.overnight.map(({ id }) => id), ['sierpe-osa-package']);
});

test('tour catalog photos cover reviewed Viator listings and exclude starter-only entries', async () => {
  const [snapshot, additional, sanPedrillo, uvita] = await Promise.all(
    ['viator-public', 'catalog-tour-photos', 'san-pedrillo-tours', 'uvita-tours'].map(async (name) =>
      JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url), 'utf8'))),
  );
  const photos = new Map(Object.entries(additional));
  for (const { productCode, photoUrl } of [...sanPedrillo, ...uvita]) {
    if (photos.has(productCode)) assert.equal(photos.get(productCode), photoUrl, productCode);
    photos.set(productCode, photoUrl);
  }
  assert.deepEqual([...photos.keys()].sort(), Object.keys(snapshot.products).sort());
  for (const [productCode, photoUrl] of photos) {
    assert.ok(catalog.some(({ viatorCode }) => viatorCode === productCode));
    assert.match(photoUrl, /^https:\/\/media-cdn\.tripadvisor\.com\/media\/attractions-splice-spp-720x480\/(?:[\w-]+\/)+[\w-]+\.jpg$/);
  }
});
