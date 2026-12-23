import type { Experience } from './catalog';

export function durationText(duration: NonNullable<Experience['viator']>['duration'] | undefined) {
  if (!duration) return null;
  const unit = (value: number) => value % 60 === 0 ? `${value / 60}h` : `${Math.floor(value / 60) ? `${Math.floor(value / 60)}h ` : ''}${value % 60}m`;
  const { fromMinutes, toMinutes } = duration;
  if (fromMinutes !== null && toMinutes !== null && fromMinutes !== toMinutes) return `${unit(fromMinutes)}–${unit(toMinutes)}`;
  if (fromMinutes !== null && toMinutes !== null) return unit(fromMinutes);
  if (fromMinutes !== null) return `From ${unit(fromMinutes)}`;
  return toMinutes === null ? null : `Up to ${unit(toMinutes)}`;
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const formatTripPrice = (amount: number) => usd.format(amount);
