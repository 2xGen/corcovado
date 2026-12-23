export const bases = {
  'drake-bay': 'Drake Bay',
  'puerto-jimenez': 'Puerto Jiménez',
  sierpe: 'Sierpe',
  uvita: 'Uvita',
} as const;

export const stations = {
  sirena: 'Sirena',
  'san-pedrillo': 'San Pedrillo',
  'la-leona': 'La Leona',
  'cano-island': 'Caño Island',
} as const;

export const lengths = {
  day: 'One day',
  overnight: 'Two days / one night',
  multi: 'Three days or more',
} as const;

export const interests = {
  wildlife: 'Wildlife encounters',
  family: 'Family-friendly adventures',
  hiking: 'Challenging jungle hikes',
  convenience: 'Comfort and convenience',
} as const;

export const budgets = {
  under150: 'Under $150',
  '150-300': '$150–$300',
  '300-500': '$300–$500',
  '500-plus': '$500+',
} as const;

export type Base = keyof typeof bases;
export type Station = keyof typeof stations;
export type Length = keyof typeof lengths;
export type Interest = keyof typeof interests;
type Budget = keyof typeof budgets;

export type Query = Record<string, string | string[] | undefined>;
export type Preferences = {
  base: Base | 'uvita-or-sierpe' | 'any';
  time: Length | 'any';
  interest: Interest;
  budget: Budget | 'any';
};

type Plannable = {
  origin: Base;
  stations: readonly Station[];
  length: Length;
  focus: readonly Interest[];
  price: { amount: number; currency?: string; unit?: string } | null;
};

export function isMarineOnly(entry: Pick<Plannable, 'stations'>) {
  return entry.stations.length === 1 && entry.stations[0] === 'cano-island';
}

export function groupDepartureTours<T extends Pick<Plannable, 'stations' | 'length'>>(routes: readonly T[]) {
  const groups = { day: [] as T[], overnight: [] as T[], marine: [] as T[] };
  for (const route of routes) {
    const type = isMarineOnly(route) ? 'marine' : route.length === 'day' ? 'day' : 'overnight';
    groups[type].push(route);
  }
  return groups;
}

function option<T extends string>(value: Query[string], options: readonly T[], fallback: T): T {
  return typeof value === 'string' && options.some((key) => key === value) ? value as T : fallback;
}

export function readPreferences(query: Query): Preferences {
  return {
    base: option(query.base, [...Object.keys(bases) as Base[], 'uvita-or-sierpe', 'any'], 'any'),
    time: option(query.time, [...Object.keys(lengths) as Length[], 'any'], 'any'),
    interest: option(query.interest, Object.keys(interests) as Interest[], 'wildlife'),
    budget: option(query.budget, [...Object.keys(budgets) as Budget[], 'any'], 'any'),
  };
}

function budgetMatches(amount: number, budget: Budget | 'any') {
  switch (budget) {
    case 'under150': return amount < 150;
    case '150-300': return amount >= 150 && amount < 300;
    case '300-500': return amount >= 300 && amount < 500;
    case '500-plus': return amount >= 500;
    case 'any': return true;
  }
}

function budgetAmount(price: Plannable['price']) {
  if (!price || (price.currency ?? 'USD') !== 'USD' || (price.unit ?? 'person') !== 'person') return null;
  return price.amount;
}

export function pickExperiences<T extends Plannable>(catalog: readonly T[], preferences: Preferences) {
  const { base, time, interest, budget } = preferences;
  const startsAndLengths = catalog.filter((entry) => (
    (base === 'any' || (base === 'uvita-or-sierpe' ? entry.origin === 'uvita' || entry.origin === 'sierpe' : entry.origin === base)) &&
    (time === 'any' || time === entry.length)
  ));
  const nearby = startsAndLengths.filter((entry) => {
    const amount = budgetAmount(entry.price);
    return isMarineOnly(entry) && (amount === null || budgetMatches(amount, budget));
  });
  const routes = startsAndLengths.filter((entry) => !isMarineOnly(entry));
  const options = routes.filter(({ price }) => {
    const amount = budgetAmount(price);
    return budget === 'any' || (amount !== null && budgetMatches(amount, budget));
  });
  const interestMatches = options.filter(({ focus }) => focus.includes(interest));
  const otherRoutes = options.filter(({ focus }) => !focus.includes(interest));
  const checkBudget = budget === 'any' ? [] : routes.filter(({ price }) => budgetAmount(price) === null);

  return { interestMatches, otherRoutes, checkBudget, nearby, matchingBaseAndTime: routes.length };
}

export function comparisonIds(query: Query, catalogIds: readonly string[], defaults: readonly string[]) {
  if (query.tour === undefined) return defaults.filter((id) => catalogIds.includes(id)).slice(0, 3);
  const requested = typeof query.tour === 'string' ? [query.tour] : query.tour;
  return [...new Set(requested.filter((id) => catalogIds.includes(id)))].slice(0, 3);
}
