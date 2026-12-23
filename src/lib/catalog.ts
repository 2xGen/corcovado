import seed from '../../data/experiences.json';
import published from '../../data/viator-public.json';
import priceSnapshot from '../../data/viator-prices.json';
import sanPedrilloPicks from '../../data/san-pedrillo-tours.json';
import uvitaPicks from '../../data/uvita-tours.json';
import catalogPhotos from '../../data/catalog-tour-photos.json';
import type { ImageKey } from './images';
import type { Base, Interest, Length, Station } from './planner';
import { tourBookingUrl } from './tour-booking';

type ViatorProduct = {
  productCode: string;
  productUrl: string | null;
  duration: { fromMinutes: number | null; toMinutes: number | null } | null;
  rating: { score: number; count: number } | null;
};

type ViatorPrice = { amount: number; currency: string; unit: string };
type Rate = { amount: number; source: string; checked: string; currency?: string; unit?: string };

export type Experience = {
  id: string;
  viatorCode: string;
  title: string;
  origin: Base;
  stations: Station[];
  stationMayVary?: boolean;
  length: Length;
  nightsInPark: number;
  sleep: string;
  approach: string;
  focus: Interest[];
  image: ImageKey;
  listingPhoto?: string;
  description: string;
  confirm: string;
  supplier: string | null;
  price: Rate | null;
  url: string;
  viator?: ViatorProduct;
  importedAt: string | null;
};

const products: Record<string, ViatorProduct | undefined> = published.products;
const { prices, checkedAt: priceDate }: { prices: Record<string, ViatorPrice | undefined>; checkedAt: string | null } = priceSnapshot;
const listingPhotos = new Map([
  ...Object.entries(catalogPhotos),
  ...[...sanPedrilloPicks, ...uvitaPicks].map(({ productCode, photoUrl }): [string, string] => [productCode, photoUrl]),
]);

export const experiences = (seed as Omit<Experience, 'viator' | 'importedAt' | 'listingPhoto'>[]).map((entry): Experience => {
  const viator = products[entry.viatorCode];
  const url = tourBookingUrl(entry.url, viator?.productUrl);
  const price = viator ? prices[entry.viatorCode] : undefined;
  return {
    ...entry,
    viator,
    url,
    listingPhoto: listingPhotos.get(entry.viatorCode),
    price: price && priceDate ? { ...price, source: url, checked: priceDate.slice(0, 10) } : entry.price,
    importedAt: viator ? published.importedAt : null,
  };
});

export const reviewedTours = experiences.filter(
  (entry) => entry.viator?.productCode === entry.viatorCode && entry.viator.productUrl && entry.listingPhoto,
);

export function experiencesById(ids: readonly string[]): Experience[] {
  return ids.flatMap((id) => experiences.find((entry) => entry.id === id) ?? []);
}

export const featured = experiencesById(['drake-sirena-day', 'drake-san-pedrillo', 'drake-sirena-overnight']);

function curatedTours(routes: Experience[], picks: readonly { productCode: string; photoUrl: string }[]): Experience[] {
  const byCode = new Map(routes.map((entry) => [entry.viatorCode, entry]));
  return picks.flatMap(({ productCode, photoUrl }) => {
    const entry = byCode.get(productCode);
    return entry ? [{ ...entry, listingPhoto: photoUrl }] : [];
  });
}

export function guideExperiences(slug: string): Experience[] {
  switch (slug) {
    case 'drake-bay':
    case 'puerto-jimenez':
    case 'sierpe':
      return experiences.filter((entry) => entry.origin === slug);
    case 'uvita':
      return curatedTours(experiences.filter((entry) => entry.origin === 'uvita'), uvitaPicks);
    case 'san-pedrillo':
      return curatedTours(experiences.filter((entry) => entry.stations.includes('san-pedrillo')), sanPedrilloPicks);
    case 'sirena':
    case 'cano-island':
      return experiences.filter((entry) => entry.stations.includes(slug));
    case 'overnight':
      return experiences.filter((entry) => entry.length === 'overnight' && entry.stations.includes('sirena'));
    default:
      return [];
  }
}

export function priceText(price: Experience['price']) {
  if (!price) return 'Check price on Viator';
  const { amount, currency = 'USD', unit = 'person' } = price;
  const formatted = currency === 'USD' ? `$${amount.toLocaleString('en-US')} USD` :
    `${currency} ${amount.toLocaleString('en-US')}`;
  return `${formatted} / ${unit}`;
}

export { durationText } from './tour-display';
