import Link from 'next/link';
import { ArrowRight, Trees } from 'lucide-react';
import { GuideJump } from '@/components/guide-ui';
import { StationsGuide, stationFaq } from '@/components/stations-guide';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado National Park Ranger Stations & Entrances';
const description = "Explore Corcovado National Park's ranger stations and entrances. Compare Sirena, San Pedrillo, La Leona and other sectors to find your ideal rainforest adventure.";
const canonical = new URL('/stations', origin).href;

export const metadata = {
  ...pageMetadata(title, description, '/stations'),
  title: { absolute: title },
};

export default function StationIndex() {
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
          { '@type': 'ListItem', position: 2, name: 'Ranger stations', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: stationFaq.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };

  return (
    <div className="wrap inner-page">
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        <Link href="/">Home</Link>
        <span aria-current="page">Ranger stations</span>
      </nav>
      <header className="page-intro">
        <p className="eyebrow"><Trees size={18} aria-hidden="true" /> Explore the rainforest · Osa Peninsula</p>
        <h1>Corcovado National Park Ranger Stations</h1>
        <p>From wildlife-rich lowland rainforest to remote Pacific beaches and challenging jungle trails, each part of Corcovado National Park offers a different adventure.</p>
        <p>Explore the park’s ranger stations, compare entrance points and discover which sector best matches your interests, travel plans and hiking experience.</p>
        <div className="station-hero-actions">
          <a className="button button-green" href="#compare-stations">Compare ranger stations <ArrowRight size={17} aria-hidden="true" /></a>
          <Link className="button button-outline" href="/plan">Find your perfect Corcovado tour <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </header>
      <GuideJump items={[
        { href: '#choose-station', label: 'Which station' },
        { href: '#sirena', label: 'Sirena' },
        { href: '#san-pedrillo', label: 'San Pedrillo' },
        { href: '#compare-stations', label: 'Compare' },
        { href: '#station-tours', label: 'Tours' },
        { href: '#station-faq', label: 'FAQ' },
      ]} />
      <StationsGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
