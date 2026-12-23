import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogPriceRange, catalogSearchParams, defaultCatalogFilters, filterCatalog, readCatalogFilters } from '../src/lib/catalog-filters.ts';

function tour(id, overrides = {}) {
  return {
    id, origin: 'drake-bay', stations: ['sirena'], length: 'day', category: 'day', isPrivate: false, focus: ['wildlife'],
    price: { amount: 110, currency: 'USD', unit: 'person' },
    viator: { rating: { score: 4.8, count: 100 } },
    ...overrides,
  };
}

test('filter URLs normalize unknown and duplicate values and omit defaults', () => {
  assert.deepEqual(readCatalogFilters({ base: ['uvita', 'sierpe'], type: 'unsupported', budget: 'any' }), defaultCatalogFilters);
  const filters = readCatalogFilters({ station: 'sirena-and-san-pedrillo', time: 'overnight', sort: 'rating', unrelated: 'ignored' });
  assert.equal(catalogSearchParams(filters).toString(), 'station=sirena-and-san-pedrillo&time=overnight&sort=rating');
  assert.equal(catalogSearchParams(defaultCatalogFilters).toString(), '');
});

test('filters combine on the same listing and distinguish joint stations from single-station trips', () => {
  const entries = [
    tour('day'),
    tour('both', { stations: ['sirena', 'san-pedrillo'], length: 'overnight', category: 'overnight', focus: ['wildlife', 'hiking'] }),
    tour('private', { isPrivate: true }),
    tour('snorkel', { stations: ['cano-island'], category: 'nearby', origin: 'uvita' }),
  ];
  const select = (query) => filterCatalog(entries, readCatalogFilters(query)).map(({ id }) => id);
  assert.deepEqual(select({ station: 'sirena' }), ['day', 'private']);
  assert.deepEqual(select({ station: 'sirena-and-san-pedrillo', type: 'hiking', time: 'overnight' }), ['both']);
  assert.deepEqual(select({ base: 'uvita', type: 'snorkeling' }), ['snorkel']);
  assert.deepEqual(select({ base: 'uvita', type: 'wildlife' }), []);
  assert.deepEqual(select({ type: 'private' }), ['private']);
});

test('USD per-person budget bands exclude unknown and incomparable prices without overlapping', () => {
  const priced = [149.99, 150, 200, 350].map((amount) => tour(`${amount}`, { price: { amount } }));
  const entries = [...priced, tour('group', { price: { amount: 150, unit: 'group' } }), tour('eur', { price: { amount: 70, currency: 'EUR' } }), tour('unknown', { price: null })];
  assert.deepEqual(catalogPriceRange(entries), { min: 149.99, max: 350 });
  for (const [i, budget] of ['under150', '150-200', '200-350', '350-plus'].entries()) {
    assert.deepEqual(filterCatalog(entries, readCatalogFilters({ budget })), [priced[i]]);
  }
});

test('prices, ratings and review counts sort stably with missing data last', () => {
  const entries = [
    tour('unrated', { price: null, viator: { rating: { score: 5, count: 0 } } }),
    tour('more-reviewed', { price: { amount: 200 }, viator: { rating: { score: 4.7, count: 500 } } }),
    tour('first-tie'),
    tour('highest-rated', { price: { amount: 95 }, viator: { rating: { score: 5, count: 3 } } }),
    tour('second-tie'),
  ];
  const order = (sort) => filterCatalog(entries, readCatalogFilters({ sort })).map(({ id }) => id);
  assert.deepEqual(order('recommended'), entries.map(({ id }) => id));
  assert.deepEqual(order('price-asc'), ['highest-rated', 'first-tie', 'second-tie', 'more-reviewed', 'unrated']);
  assert.deepEqual(order('price-desc'), ['more-reviewed', 'first-tie', 'second-tie', 'highest-rated', 'unrated']);
  assert.deepEqual(order('rating'), ['highest-rated', 'first-tie', 'second-tie', 'more-reviewed', 'unrated']);
  assert.deepEqual(order('reviews'), ['more-reviewed', 'first-tie', 'second-tie', 'highest-rated', 'unrated']);
});
