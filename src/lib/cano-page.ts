import type { Experience } from './catalog';
import { isMarineOnly } from './planner';

const CANO_TOUR_ORDER = [
  'drake-cano-pacheco',
  'drake-cano-snorkeling',
  'uvita-cano-bahia-aventuras',
  'sierpe-osa-package',
] as const;

export function canoIslandTours(tours: readonly Experience[]) {
  const byId = new Map(tours.map((tour) => [tour.id, tour]));
  return CANO_TOUR_ORDER.flatMap((id) => {
    const tour = byId.get(id);
    return tour ? [tour] : [];
  });
}

export function canoSnorkelTours(tours: readonly Experience[]) {
  return canoIslandTours(tours).filter(isMarineOnly);
}

export function canoDrakeSnorkelTours(tours: readonly Experience[]) {
  return canoSnorkelTours(tours).filter((tour) => tour.origin === 'drake-bay');
}

export function canoUvitaSnorkelTours(tours: readonly Experience[]) {
  return canoSnorkelTours(tours).filter((tour) => tour.origin === 'uvita');
}

export function canoPackageTours(tours: readonly Experience[]) {
  return canoIslandTours(tours).filter((tour) => tour.stations.includes('cano-island') && !isMarineOnly(tour));
}
