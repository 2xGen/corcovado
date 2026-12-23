import type { Experience } from './catalog';
import { isMarineOnly } from './planner';
import { formatTripPrice } from './tour-display';

export { formatTripPrice } from './tour-display';

type Tour = Pick<Experience, 'origin' | 'length' | 'stations' | 'nightsInPark' | 'price'>;

export function homeTripPrices(tours: readonly Tour[]) {
  const priced = tours.flatMap((tour) => {
    const { price } = tour;
    return price && (price.currency ?? 'USD') === 'USD' && (price.unit ?? 'person') === 'person' && Number.isFinite(price.amount) && price.amount > 0
      ? [{ ...tour, amount: price.amount }] : [];
  });
  const day = priced.filter((tour) => tour.length === 'day' && !isMarineOnly(tour));
  const overnight = priced.filter((tour) => tour.length === 'overnight' && !isMarineOnly(tour));
  const ranges = [
    { label: 'Day tours from Drake Bay', tours: day.filter((tour) => tour.origin === 'drake-bay') },
    { label: 'Day tours from Puerto Jiménez', tours: day.filter((tour) => tour.origin === 'puerto-jimenez') },
    { label: 'Day tours from Sierpe', tours: day.filter((tour) => tour.origin === 'sierpe') },
    { label: 'Day tours from Uvita', tours: day.filter((tour) => tour.origin === 'uvita') },
    { label: 'Sirena ranger-station overnights', tours: overnight.filter((tour) => tour.nightsInPark > 0 && tour.stations.includes('sirena')) },
    { label: 'Other two-day rainforest trips', tours: overnight.filter((tour) => tour.nightsInPark === 0) },
    { label: 'Caño Island snorkeling', tours: priced.filter(isMarineOnly) },
  ];

  const minimum = (options: typeof priced) => options.length ? Math.min(...options.map(({ amount }) => amount)) : null;
  return {
    rows: ranges.flatMap(({ label, tours: options }) => {
      const low = minimum(options);
      if (low === null) return [];
      const high = Math.max(...options.map(({ amount }) => amount));
      return [{ label, value: low === high ? `From ${formatTripPrice(low)}` : `${formatTripPrice(low)}–${formatTripPrice(high)}` }];
    }),
    dayFrom: minimum(day),
    overnightFrom: minimum(overnight),
  };
}
