import Link from 'next/link';
import { Columns3 } from 'lucide-react';
import { ComparePicker } from '@/components/compare-picker';
import { AffiliateNote, TourCard } from '@/components/experience-card';
import { durationText, experiences, featured } from '@/lib/catalog';
import { bases, comparisonIds, stations, type Query } from '@/lib/planner';
import { pageMetadata } from '@/lib/site';

const title = 'Compare Corcovado tours';
const description = 'Compare up to three Corcovado experiences side by side: departure, station, route, park nights and starting cost.';

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return pageMetadata(title, description, '/compare', Object.keys(await searchParams).length > 0);
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<Query> }) {
  const selectedIds = comparisonIds(await searchParams, experiences.map(({ id }) => id), featured.map(({ id }) => id));
  const selected = selectedIds.map((id) => experiences.find((entry) => entry.id === id)!);
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow"><Columns3 size={18} /> Side by side</p><h1>{title}</h1><p>{description}</p></header>
      <ComparePicker key={selectedIds.join(',')} initial={selectedIds} options={experiences.map(({ id, title, origin }) => ({ id, title, origin: bases[origin] }))} />
      <section id="comparison" className="section results" aria-labelledby="comparison-title">
        <h2 id="comparison-title">Trip details</h2>
        <AffiliateNote />
        {selected.length ? <div className="comparison-grid">
          {selected.map((entry, index) => {
            const rows = [
              ['Departure', bases[entry.origin]],
              ['Destination', entry.stations.map((station) => stations[station]).join(' + ') + (entry.stationMayVary ? ' · confirm exact station' : '')],
              ['Operator', entry.supplier ?? 'Check listing'],
              ['How you get there', entry.approach],
              ['Sleep inside the park', `${entry.nightsInPark} ${entry.nightsInPark === 1 ? 'night' : 'nights'}`],
              ['Lodging', entry.sleep],
              ['Listing duration', durationText(entry.viator?.duration) ?? 'Check exact itinerary'],
              ['What to confirm', entry.confirm],
            ];
            return (
              <div className="comparison-card" key={entry.id}>
                <TourCard entry={entry} variant="compact" placement="comparison-results" position={index + 1} showCompare={false} />
                <div className="comparison-body">
                  <dl>{rows.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
                </div>
              </div>
            );
          })}
        </div> : <div className="notice"><p>Choose at least one route above to see its trip details.</p><Link className="text-link" href="/compare">Restore the starter comparison</Link></div>}
      </section>
    </div>
  );
}
