import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { TourCatalogBrowser } from '@/components/tour-catalog-browser';
import { TourCatalogGuide } from '@/components/tour-catalog-guide';
import { reviewedTours } from '@/lib/catalog';
import { catalogPriceRange, catalogSearchParams, filterCatalog, readCatalogFilters, type CatalogTour } from '@/lib/catalog-filters';
import { isMarineOnly, type Query } from '@/lib/planner';
import { origin, pageMetadata } from '@/lib/site';
import { formatTripPrice } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';
import styles from '@/components/tour-catalog.module.css';

const title = 'Corcovado National Park Tours | Compare & Book';
const name = 'Corcovado National Park Tours';
const canonical = new URL('/tours', origin).href;
const tours: CatalogTour[] = reviewedTours.map((entry) => ({
  ...entry,
  category: isMarineOnly(entry) ? 'nearby' : entry.length === 'multi' ? 'packages' : entry.length,
  isPrivate: listingFacts(entry.viatorCode).format === 'Private tour',
}));
const from = catalogPriceRange(tours.filter(({ category }) => category !== 'nearby'))?.min;
const townCount = new Set(tours.map(({ origin }) => origin)).size;
const lead = `Compare Corcovado National Park tours${from === undefined ? '' : ` from ${formatTripPrice(from)}`}.`;
const description = `${lead} Explore guided day trips, wildlife walks, private tours and overnight adventures from ${townCount === 4 ? 'four' : townCount} departure towns.`;

const recommendations = {
  'drake-sirena-day': { label: 'Best for first-time visitors', rationale: 'Explore Sirena’s wildlife-rich lowland forest without a long-distance trek.' },
  'drake-san-pedrillo': { label: 'Best for rainforest hiking', rationale: 'Spend the day on more rugged rainforest trails around northern Corcovado.' },
  'drake-sirena-overnight': { label: 'Best for a night inside the park', rationale: 'Sleep in shared accommodation at Sirena and return to the forest trails the next morning.' },
  'two-stations-refuge': { label: 'Best for visiting two ranger stations', rationale: 'Combine Sirena wildlife trails with San Pedrillo’s varied terrain and a night at a refuge.' },
};

type Props = { searchParams: Promise<Query> };

export async function generateMetadata({ searchParams }: Props) {
  return {
    ...pageMetadata(title, description, '/tours', Object.keys(await searchParams).length > 0),
    title: { absolute: title },
  };
}

export default async function ToursPage({ searchParams }: Props) {
  const initial = readCatalogFilters(await searchParams);
  const matches = filterCatalog(tours, initial);
  const ordered = (['day', 'overnight', 'packages', 'nearby'] as const).flatMap((category) => matches.filter((entry) => entry.category === category));
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${canonical}#page`, name, url: canonical, description,
        mainEntity: { '@id': `${canonical}#catalog` }, breadcrumb: { '@id': `${canonical}#breadcrumbs` } },
      { '@type': 'ItemList', '@id': `${canonical}#catalog`, name, numberOfItems: ordered.length,
        itemListElement: ordered.map((entry, index) => {
          const url = `${canonical}#tour-${entry.id}`;
          return {
            '@type': 'ListItem', position: index + 1, url,
            item: { '@type': 'TouristTrip', name: entry.title, url, description: entry.description,
              ...(entry.listingPhoto && { image: entry.listingPhoto }) },
          };
        }) },
      { '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name, item: canonical },
      ] },
    ],
  };

  return (
    <div className="wrap inner-page">
      <header className={styles.hero}>
        <p className="eyebrow"><Compass size={17} aria-hidden="true" /> Guided rainforest adventures · Costa Rica</p>
        <h1>{name}</h1>
        <p>Compare guided wildlife walks, rainforest hikes, private excursions and overnight adventures from Drake Bay, Puerto Jiménez, Sierpe and Uvita.</p>
        <ul className={styles.stats} role="list" aria-label="Catalog at a glance">
          <li>{tours.length} curated experiences</li><li>{townCount} departure towns</li>
          {from !== undefined && <li>Corcovado tours from {formatTripPrice(from)}</li>}
        </ul>
        <div className={styles.heroActions}>
          <Link href="/plan" className="button button-outline">Find my perfect tour <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href="/compare" className="text-link">Compare tours side by side <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </header>
      <TourCatalogBrowser key={catalogSearchParams(initial).toString()} tours={tours} initialFilters={initial} recommendations={recommendations} />
      <TourCatalogGuide tours={tours} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
