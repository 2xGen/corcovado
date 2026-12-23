import type { Experience } from './catalog';
import { isMarineOnly } from './planner';
import { formatTripPrice } from './tour-display';

function usdAmounts(tours: readonly Experience[]) {
  return tours.flatMap(({ price }) =>
    price && (price.currency ?? 'USD') === 'USD' && (price.unit ?? 'person') === 'person' && Number.isFinite(price.amount) && price.amount > 0
      ? [price.amount]
      : [],
  );
}

export function stationFromPrice(tours: readonly Experience[]) {
  const amounts = usdAmounts(tours);
  return amounts.length ? Math.min(...amounts) : null;
}

export function stationPriceSpan(tours: readonly Experience[]) {
  const amounts = usdAmounts(tours);
  if (!amounts.length) return null;
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  return min === max ? formatTripPrice(min) : `${formatTripPrice(min)}–${formatTripPrice(max)}`;
}

export function stationDurationSpan(tours: readonly Experience[]) {
  const hours = tours.flatMap((tour) => {
    if (tour.length === 'overnight') return [48];
    const duration = tour.viator?.duration;
    if (!duration) return [];
    return [duration.fromMinutes, duration.toMinutes].flatMap((minutes) => minutes === null ? [] : [minutes / 60]);
  });
  if (!hours.length) return null;
  const min = Math.min(...hours);
  const max = Math.max(...hours);
  if (tours.every((tour) => tour.length === 'overnight')) return 'Two days / one night';
  return min === max ? `${min} hours` : `${min}–${max} hours`;
}

export function stationPriceLabel(amount: number | null) {
  return amount === null ? null : `From ${formatTripPrice(amount)} per person`;
}

export function stationTripDuration(entry: Experience) {
  if (entry.length === 'overnight' || entry.length === 'multi') {
    return entry.length === 'overnight' ? 'Two days / one night' : 'Three days or more';
  }
  const duration = entry.viator?.duration;
  if (!duration) return null;
  const hours = (minutes: number) => minutes / 60;
  const { fromMinutes, toMinutes } = duration;
  if (fromMinutes !== null && toMinutes !== null && fromMinutes !== toMinutes) {
    return `${hours(fromMinutes)}–${hours(toMinutes)} hours`;
  }
  if (fromMinutes !== null) return `${hours(fromMinutes)} ${fromMinutes === 60 ? 'hour' : 'hours'}`;
  return toMinutes === null ? null : `Up to ${hours(toMinutes)} hours`;
}

export function sirenaTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.stations.includes('sirena') && !isMarineOnly(tour));
}

export function sirenaDayTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.length === 'day' && tour.stations.includes('sirena') && !isMarineOnly(tour));
}

export function sirenaOvernightTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.nightsInPark > 0 && tour.stations.includes('sirena'));
}

export function sanPedrilloDayTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.length === 'day' && tour.stations.includes('san-pedrillo') && !tour.stations.includes('sirena'));
}

export function sanPedrilloStationTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.stations.includes('san-pedrillo') && tour.origin !== 'sierpe');
}

export function sanPedrilloUvitaDayTours(tours: readonly Experience[]) {
  return sanPedrilloStationTours(tours).filter((tour) => tour.origin === 'uvita' && tour.length === 'day');
}

export function sanPedrilloDrakeDayTours(tours: readonly Experience[]) {
  return sanPedrilloStationTours(tours).filter((tour) => tour.origin === 'drake-bay' && tour.length === 'day');
}

export function sanPedrilloExpeditionTours(tours: readonly Experience[]) {
  return sanPedrilloStationTours(tours).filter((tour) => tour.length === 'overnight' || tour.length === 'multi');
}
