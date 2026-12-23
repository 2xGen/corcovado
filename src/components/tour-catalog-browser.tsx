'use client';

import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronDown, Columns3, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { catalogPriceRange, catalogSearchParams, defaultCatalogFilters, filterCatalog, readCatalogFilters, type CatalogCategory, type CatalogFilters, type CatalogTour } from '@/lib/catalog-filters';
import { bases } from '@/lib/planner';
import { formatTripPrice } from '@/lib/tour-display';
import styles from './tour-catalog.module.css';

const groups = [
  { anchor: 'day', title: 'Corcovado National Park day tours', jump: 'Day tours', intro: 'Spend the day on Sirena’s wildlife trails or hike the more rugged forest around San Pedrillo, then return to your own accommodation.' },
  { anchor: 'overnight', title: 'Corcovado National Park overnight tours', jump: 'Overnight tours', intro: 'Choose between shared bunks inside the park at Sirena and longer hikes with a night at a refuge. The booking should say where you’ll sleep.', href: '/overnight/sirena', link: 'See what it’s like to stay at Sirena' },
  { anchor: 'packages', title: 'Multi-day Corcovado tour packages', jump: 'Multi-day packages', intro: 'Compare longer itineraries by where they sleep, which ranger stations they visit and what transportation is included.' },
  { anchor: 'nearby', title: 'Caño Island snorkeling tours', jump: 'Snorkeling', intro: 'Caño Island is a separate marine reserve, not another Corcovado ranger station. Pair snorkeling with a rainforest trip on a different day.', href: '/cano-island', link: 'Explore Caño Island Biological Reserve' },
] as const satisfies readonly { anchor: CatalogCategory; title: string; jump: string; intro: string; href?: string; link?: string }[];

const fields = [
  { name: 'base', label: 'Departure town', options: [['any', 'All departure towns'], ...Object.entries(bases)] },
  { name: 'station', label: 'Destination', options: [
    ['any', 'All destinations'], ['sirena', 'Sirena'], ['san-pedrillo', 'San Pedrillo'],
    ['sirena-and-san-pedrillo', 'Sirena and San Pedrillo'], ['la-leona', 'La Leona'], ['cano-island', 'Caño Island'],
  ] },
  { name: 'time', label: 'Duration', options: [['any', 'Any duration'], ['day', 'Full-day tours'], ['overnight', 'Two days / one night'], ['multi', 'Three days or more']] },
  { name: 'type', label: 'Tour type', options: [
    ['any', 'All experiences'], ['wildlife', 'Wildlife watching'], ['hiking', 'Rainforest hiking'],
    ['overnight', 'Overnight adventures'], ['private', 'Private tours'], ['snorkeling', 'Snorkeling'],
  ] },
  { name: 'budget', label: 'Budget per person', options: [['any', 'Any budget'], ['under150', 'Under $150'], ['150-200', '$150–$200'], ['200-350', '$200–$350'], ['350-plus', '$350+']] },
  { name: 'sort', label: 'Sort by', options: [['recommended', 'Recommended'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Highest rated'], ['reviews', 'Most reviewed']] },
] as const satisfies readonly { name: keyof CatalogFilters; label: string; options: readonly (readonly [string, string])[] }[];

type Recommendations = Readonly<Record<string, { label: string; rationale: string }>>;
const comparisonKey = 'corcovado-tour-comparison';
const comparisonChange = 'corcovado-comparison-change';
let comparisonMemory = '[]';
let inaccessibleStorage = false;

function comparisonSnapshot() {
  try {
    return inaccessibleStorage ? comparisonMemory : localStorage.getItem(comparisonKey) ?? '[]';
  } catch {
    return comparisonMemory;
  }
}

function watchComparison(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(comparisonChange, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(comparisonChange, listener);
  };
}

function saveComparison(ids: readonly string[]) {
  comparisonMemory = JSON.stringify(ids);
  try {
    localStorage.setItem(comparisonKey, comparisonMemory);
  } catch {
    inaccessibleStorage = true;
  }
  window.dispatchEvent(new Event(comparisonChange));
}

function selectedTours(snapshot: string, tours: readonly CatalogTour[]) {
  try {
    const raw: unknown = JSON.parse(snapshot);
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((id): id is string => typeof id === 'string' && tours.some((tour) => tour.id === id)))].slice(0, 3);
  } catch {
    return [];
  }
}

const noopSubscribe = () => () => {};
const countText = (count: number) => `${count} ${count === 1 ? 'experience' : 'experiences'}`;

export function TourCatalogBrowser({ tours, initialFilters, recommendations }: {
  tours: readonly CatalogTour[];
  initialFilters: CatalogFilters;
  recommendations: Recommendations;
}) {
  const [filters, setFilters] = useState(initialFilters);
  const [filtersOpen, setFiltersOpen] = useState(() => catalogSearchParams(initialFilters).size > 0);
  const [compareMessage, setCompareMessage] = useState('');
  const enhanced = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const saved = useSyncExternalStore(watchComparison, comparisonSnapshot, () => '[]');
  const ids = selectedTours(saved, tours);

  useEffect(() => {
    function restoreFilters() {
      const params = new URLSearchParams(location.search);
      setFilters(readCatalogFilters(Object.fromEntries(fields.map(({ name }) => [name, params.getAll(name).length === 1 ? params.get(name)! : undefined]))));
    }
    window.addEventListener('popstate', restoreFilters);
    return () => window.removeEventListener('popstate', restoreFilters);
  }, []);

  function updateFilters(next: CatalogFilters) {
    setFilters(next);
    const search = catalogSearchParams(next).toString();
    window.history.replaceState(null, '', `/tours${search ? `?${search}` : ''}${location.hash}`);
  }

  function toggleTour(id: string) {
    if (ids.includes(id)) {
      saveComparison(ids.filter((selected) => selected !== id));
      setCompareMessage('');
    } else if (ids.length < 3) {
      saveComparison([...ids, id]);
      setCompareMessage('');
    } else {
      setCompareMessage('You can compare up to three tours. Remove one to add another.');
    }
  }

  const matching = filterCatalog(tours, filters);
  const refined = catalogSearchParams(filters).size > 0;
  const sections = groups.flatMap((group) => {
    const entries = matching.filter(({ category }) => category === group.anchor);
    return entries.length ? [{ group, entries }] : [];
  });
  const featured = Object.keys(recommendations).flatMap((id) => tours.find((tour) => tour.id === id) ?? []);
  const compareQuery = new URLSearchParams(ids.map((id) => ['tour', id]));
  const selection = enhanced ? { ids, toggle: toggleTour } : undefined;

  return (
    <>
      <section id="filters" className={styles.filters} aria-labelledby="filters-title">
        <noscript><style>{'#catalog-filters[data-collapsed] { display: grid } #catalog-filter-toggle { display: none }'}</style></noscript>
        <div className={styles.filterHeading}>
          <div><p className="eyebrow"><SlidersHorizontal size={15} aria-hidden="true" /> Filter your adventure</p><h2 id="filters-title">Find your Corcovado adventure</h2></div>
          <button type="button" id="catalog-filter-toggle" className={`button button-outline ${styles.filterToggle}`} aria-expanded={filtersOpen}
            aria-controls="catalog-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
            {filtersOpen ? 'Hide filters' : 'Show filters'} <ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
        <form id="catalog-filters" method="get" action="/tours#filter-results" className={styles.filterForm}
          data-collapsed={!filtersOpen ? 'true' : undefined} onSubmit={(event) => {
            event.preventDefault();
            updateFilters(filters);
          }}>
          {fields.map(({ name, label, options }) => (
            <label key={name}>
              <span>{label}</span>
              <span className="select-shell">
                <select name={name} value={filters[name]} onChange={(event) => updateFilters(readCatalogFilters({ ...filters, [name]: event.target.value }))}>
                  {options.filter(([value]) => (
                    (value !== 'la-leona' || filters.station === value || tours.some(({ stations }) => stations.includes('la-leona')))
                    && (value !== 'multi' || filters.time === value || tours.some(({ length }) => length === 'multi'))
                  )).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                </select>
                <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
              </span>
            </label>
          ))}
          <noscript><button className="button button-green" type="submit">Show matching tours</button></noscript>
        </form>
        <div className={styles.filterFooter} id="filter-results">
          <p role="status">{countText(matching.length)}{refined ? ' shown' : ''}{filters.sort !== 'recommended' ? ' · sorted within each section' : ''}</p>
          {refined && <Link href="/tours#filters" className={styles.reset} onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
              updateFilters(defaultCatalogFilters);
            }
          }}>Reset filters</Link>}
        </div>
      </section>
      <nav className={styles.jump} aria-label="Tour catalog sections">
        {sections.map(({ group }) => <a href={`#${group.anchor}`} key={group.anchor}>{group.jump} <ArrowDown size={13} aria-hidden="true" /></a>)}
        <a href="#prices">Prices <ArrowDown size={13} aria-hidden="true" /></a>
        <a href="#faq">FAQs <ArrowDown size={13} aria-hidden="true" /></a>
      </nav>
      <AffiliateNote />
      {!refined && featured.length > 0 && (
        <section className={styles.recommendations} aria-labelledby="recommended-title">
          <div className="section-head"><div>
            <p className="eyebrow">Our recommendations</p>
            <h2 id="recommended-title">Best Corcovado National Park tours</h2>
            <p>Four starting points for different travel styles, selected for their routes, activities and lodging.</p>
          </div></div>
          <TourCollection entries={featured} variant="compact" placement="catalog-recommended" selection={selection} recommendations={recommendations} />
        </section>
      )}
      {!sections.length && <div className={`notice ${styles.noResults}`}>
        <h2>No tours match these filters</h2>
        <p>Try a different departure town, destination or budget. Budget filtering uses listed USD prices per person.</p>
        <Link href="/tours#filters" className="text-link" onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            updateFilters(defaultCatalogFilters);
            setFiltersOpen(true);
            document.getElementById('filters')?.scrollIntoView();
          }
        }}>See all tours <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>}
      {sections.map(({ group, entries }) => {
        const range = catalogPriceRange(entries);
        return (
          <section className={`section ${styles.tourSection}`} id={group.anchor} key={group.anchor} aria-labelledby={`${group.anchor}-title`}>
            <div className="section-head"><div>
              <h2 id={`${group.anchor}-title`}>{group.title}</h2>
              <p>{group.intro}</p>
            </div><p className={styles.tourCount}>{countText(entries.length)}{range && <> · From {formatTripPrice(range.min)}</>}</p></div>
            <TourCollection entries={entries} variant="horizontal" placement={`catalog-${group.anchor}`} selection={selection} anchorIds />
            {'href' in group && <Link href={group.href} className={`text-link ${styles.afterList}`}>{group.link} <ArrowRight size={17} aria-hidden="true" /></Link>}
          </section>
        );
      })}
      {!!ids.length && (
        <aside className={styles.tray} data-compare-tray="" aria-label="Selected tours">
          <div className={styles.trayHeading}>
            <p><Columns3 size={17} aria-hidden="true" /> <strong>{ids.length} of 3 selected</strong></p>
            <button type="button" className={styles.reset} onClick={() => { saveComparison([]); setCompareMessage(''); }}>Clear all</button>
            <Link href={`/compare?${compareQuery}#comparison`} className="button button-green">Compare tours <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className={styles.trayItems} role="list">
            {ids.map((id) => {
              const { title } = tours.find((tour) => tour.id === id)!;
              return <li key={id}><button type="button" onClick={() => toggleTour(id)} aria-label={`Remove ${title} from comparison`}>{title} <X size={14} aria-hidden="true" /></button></li>;
            })}
          </ul>
          {compareMessage && <p className={styles.trayMessage} role="status">{compareMessage}</p>}
        </aside>
      )}
    </>
  );
}
