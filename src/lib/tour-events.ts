export const tourVariants = ['grid', 'horizontal', 'compact'] as const;
export const tourEventNames = ['impression', 'affiliate_click', 'booking_click', 'compare_click'] as const;
export const tourEventBatchLimit = 25;

export type TourCardVariant = (typeof tourVariants)[number];
export type TourEventName = (typeof tourEventNames)[number];
export type TourEvent = {
  event: TourEventName;
  tourId: string;
  pagePath: string;
  variant: TourCardVariant;
  position: number;
  placement: string;
};

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const path = /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/;

export function parseTourEvent(value: unknown): TourEvent | null {
  if (!value || typeof value !== 'object') return null;
  const { event, tourId, pagePath, variant, position, placement } = value as Partial<TourEvent>;
  if (!event || !tourEventNames.includes(event) || !variant || !tourVariants.includes(variant)
    || typeof tourId !== 'string' || tourId.length > 80 || !slug.test(tourId)
    || typeof pagePath !== 'string' || pagePath.length > 100 || !path.test(pagePath)
    || typeof placement !== 'string' || placement.length > 80 || !slug.test(placement)
    || typeof position !== 'number' || !Number.isInteger(position) || position < 1 || position > 250) return null;
  return { event, tourId, pagePath, variant, position, placement };
}
