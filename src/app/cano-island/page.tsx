import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CanoGuide, canoFaq } from '@/components/cano-guide';
import { reviewedTours } from '@/lib/catalog';
import { canoIslandTours } from '@/lib/cano-page';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Caño Island Snorkeling & Tours, Costa Rica';
const description = 'Discover Caño Island snorkeling tours in Costa Rica. Compare excursions from Drake Bay and Uvita, explore marine wildlife and plan your island adventure.';
const canonical = new URL('/cano-island', origin).href;
const image = images.cano;

export const metadata = {
  ...pageMetadata(title, description, '/cano-island'),
  title: { absolute: title },
};

export default function CanoIslandPage() {
  const faq = canoFaq();
  const tours = canoIslandTours(reviewedTours);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#page`,
        name: title,
        url: canonical,
        description,
        breadcrumb: { '@id': `${canonical}#breadcrumbs` },
        mainEntity: { '@id': `${canonical}#tours` },
      },
      {
        '@type': 'ItemList',
        '@id': `${canonical}#tours`,
        name: 'Caño Island snorkeling tours',
        numberOfItems: tours.length,
        itemListElement: tours.map((tour, index) => {
          const url = `${canonical}#tour-${tour.id}`;
          return {
            '@type': 'ListItem',
            position: index + 1,
            url,
            item: {
              '@type': 'TouristTrip',
              name: tour.title,
              url,
              description: tour.description,
              ...(tour.listingPhoto && { image: tour.listingPhoto }),
            },
          };
        }),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Caño Island', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: faq.map(([question, answer]) => ({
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
        <span aria-current="page">Caño Island</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow">Discover Costa Rica’s underwater world</p>
          <h1>Caño Island Snorkeling & Tours</h1>
          <p>Explore the protected Pacific waters surrounding Isla del Caño, a remarkable marine destination off Costa Rica’s Osa Peninsula.</p>
          <p>Discover tropical fish, sea turtles and other marine wildlife on guided snorkeling excursions departing from Drake Bay and Uvita.</p>
          <p>Combine your ocean adventure with a visit to Corcovado National Park for an unforgettable rainforest and marine experience.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Explore snorkeling tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/plan">Plan your adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Stock photo</Link></figcaption>
        </figure>
      </div>
      <CanoGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
