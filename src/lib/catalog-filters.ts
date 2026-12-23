import type { Experience } from './catalog';
import type { Query } from './planner';

export const optionValues = {
  base: ['any', 'drake-bay', 'puerto-jimenez', 'sierpe', 'uvita'],
  station: ['any', 'sirena', 'san-pedrillo', 'sirena-and-san-pedrillo', 'la-leona', 'cano-island'],
  time: ['any', 'day', 'overnight', 'multi'],
  type: ['any', 'wildlife', 'hiking', 'overnight', 'private', 'snorkeling'],
  budget: ['any', 'under150', '150-200', '200-350', '350-plus'],
  sort: ['recommended', 'price-asc', 'price-desc', 'rating', 'reviews'],
} as const;

type Key = keyof typeof optionValues;
export type CatalogFilters = { [K in Key]: (typeof optionValues)[K][number] };
export type CatalogCategory = 'day' | 'overnight' | 'packages' | 'nearby';
export type CatalogTour = Experience & { category: CatalogCategory; isPrivate: boolean };
type Filterable = Pick<CatalogTour, 'origin' | 'stations' | 'length' | 'focus' | 'price' | 'category' | 'isPrivate' | 'viator'>;
const keys = Object.keys(optionValues) as Key[];

export const defaultCatalogFilters: CatalogFilters = {
  base: 'any', station: 'any', time: 'any', type: 'any', budget: 'any', sort: 'recommended',
};

function option<T extends string>(input: Query[string], allowed: readonly T[], fallback: T): T {
  return allowed.find((value) => value === input) ?? fallback;
}

export function readCatalogFilters(query: Query): CatalogFilters {
  return {
    base: option(query.base, optionValues.base, 'any'),
    station: option(query.station, optionValues.station, 'any'),
    time: option(query.time, optionValues.time, 'any'),
    type: option(query.type, optionValues.type, 'any'),
    budget: option(query.budget, optionValues.budget, 'any'),
    sort: option(query.sort, optionValues.sort, 'recommended'),
  };
}

export function catalogSearchParams(filters: CatalogFilters) {
  return new URLSearchParams(keys.flatMap((key) => filters[key] === defaultCatalogFilters[key] ? [] : [[key, filters[key]]]));
}

export function catalogPrice(price: Filterable['price']) {
  return price && (price.currency ?? 'USD') === 'USD' && (price.unit ?? 'person') === 'person'
    && Number.isFinite(price.amount) && price.amount > 0 ? price.amount : null;
}

export function catalogPriceRange(entries: readonly Pick<Filterable, 'price'>[]) {
  const amounts = entries.flatMap(({ price }) => {
    const amount = catalogPrice(price);
    return amount === null ? [] : [amount];
  });
  return amounts.length ? { min: Math.min(...amounts), max: Math.max(...amounts) } : null;
}

function matchesStation(tour: Filterable, station: CatalogFilters['station']) {
  if (station === 'any') return true;
  if (station === 'sirena-and-san-pedrillo') return tour.stations.includes('sirena') && tour.stations.includes('san-pedrillo');
  return tour.stations.length === 1 && tour.stations[0] === station;
}

function matchesType(tour: Filterable, type: CatalogFilters['type']) {
  switch (type) {
    case 'any': return true;
    case 'private': return tour.isPrivate;
    case 'overnight': return tour.category === 'overnight' || tour.category === 'packages';
    case 'snorkeling': return tour.category === 'nearby';
    default: return tour.category !== 'nearby' && tour.focus.includes(type);
  }
}

const budgetBounds = {
  under150: [0, 150],
  '150-200': [150, 200],
  '200-350': [200, 350],
  '350-plus': [350, Infinity],
} as const;

function matchesBudget(tour: Filterable, budget: CatalogFilters['budget']) {
  if (budget === 'any') return true;
  const amount = catalogPrice(tour.price);
  const [min, max] = budgetBounds[budget];
  return amount !== null && amount >= min && amount < max;
}

export function catalogRating(rating: NonNullable<Experience['viator']>['rating'] | undefined) {
  return rating && Number.isFinite(rating.score) && rating.score >= 1 && rating.score <= 5
    && Number.isSafeInteger(rating.count) && rating.count > 0 ? rating : null;
}

function compareNullable(a: number | null, b: number | null, direction: 1 | -1) {
  if (a === null) return b === null ? 0 : 1;
  if (b === null) return -1;
  return direction * (a - b);
}

export function filterCatalog<T extends Filterable>(entries: readonly T[], filters: CatalogFilters) {
  const matching = entries.filter((entry) => (
    (filters.base === 'any' || entry.origin === filters.base)
    && matchesStation(entry, filters.station)
    && (filters.time === 'any' || entry.length === filters.time)
    && matchesType(entry, filters.type)
    && matchesBudget(entry, filters.budget)
  ));
  if (filters.sort === 'recommended') return matching;
  return matching.sort((a, b) => {
    if (filters.sort === 'price-asc' || filters.sort === 'price-desc') {
      return compareNullable(catalogPrice(a.price), catalogPrice(b.price), filters.sort === 'price-asc' ? 1 : -1);
    }
    const ratingA = catalogRating(a.viator?.rating);
    const ratingB = catalogRating(b.viator?.rating);
    const score = compareNullable(ratingA?.score ?? null, ratingB?.score ?? null, -1);
    const reviews = compareNullable(ratingA?.count ?? null, ratingB?.count ?? null, -1);
    return filters.sort === 'rating' ? score || reviews : reviews || score;
  });
}
