import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { FromGuide } from '@/components/from-guide';
import { GuideJump } from '@/components/guide-ui';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Where to Visit Corcovado From: Best Departure Towns';
const description = 'Compare Drake Bay, Puerto Jiménez, Sierpe and Uvita as departure points for Corcovado National Park. Find the best base for your rainforest adventure.';
const canonical = new URL('/from', origin).href;

export const metadata = {
  ...pageMetadata(title, description, '/from'),
  title: { absolute: title },
};

export default function DepartureIndex() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonical}#page`,
        name: title,
        url: canonical,
        description,
        breadcrumb: { '@id': `${canonical}#breadcrumbs` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Where to start', item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="wrap inner-page">
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        <Link href="/">Home</Link>
        <span aria-current="page">Where to start</span>
      </nav>
      <header className="page-intro">
        <p className="eyebrow"><MapPin size={18} aria-hidden="true" /> Plan your journey · Costa Rica</p>
        <h1>Where to Start Your Corcovado National Park Trip</h1>
        <p>Choosing the right departure town can make all the difference to your Corcovado adventure.</p>
        <p>Compare Drake Bay, Puerto Jiménez, Sierpe and Uvita to find the best starting point for wildlife walks, rainforest hikes and overnight expeditions.</p>
        <div className="station-hero-actions">
          <a className="button button-green" href="#compare-departures">Compare departure towns <ArrowRight size={17} aria-hidden="true" /></a>
          <Link className="button button-outline" href="/plan">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </header>
      <GuideJump items={[
        { href: '#departure-towns', label: 'Departure towns' },
        { href: '#compare-departures', label: 'Compare' },
        { href: '#best-base', label: 'Where to stay' },
        { href: '#already-booked', label: 'Already booked' },
      ]} />
      <FromGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
