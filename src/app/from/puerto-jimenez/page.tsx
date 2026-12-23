import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { PuertoJimenezGuide, puertoJimenezFaq } from '@/components/puerto-jimenez-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado Tours from Puerto Jiménez – Day & Overnight';
const description = 'Compare Corcovado tours from Puerto Jiménez. Visit Sirena by boat, hike La Leona via Carate or spend a night inside Corcovado National Park.';
const canonical = new URL('/from/puerto-jimenez', origin).href;
const image = images.forest;

export const metadata = {
  ...pageMetadata(title, description, '/from/puerto-jimenez'),
  title: { absolute: title },
};

export default function PuertoJimenezPage() {
  const faq = puertoJimenezFaq();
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
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Where to start', item: `${origin}/from` },
          { '@type': 'ListItem', position: 3, name: 'Puerto Jiménez', item: canonical },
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
        <Link href="/from">Where to start</Link>
        <span aria-current="page">Puerto Jiménez</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><MapPin size={18} aria-hidden="true" /> Your gateway to southern Corcovado · Costa Rica</p>
          <h1>Corcovado National Park Tours from Puerto Jiménez</h1>
          <p>Discover the wild landscapes of the Osa Peninsula from Puerto Jiménez.</p>
          <p>Travel by boat to Sirena Ranger Station, explore the coastal rainforest of La Leona or spend a night inside Corcovado National Park.</p>
          <p>Find the right guided experience for your interests, fitness level and available time.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Explore tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/plan">Find my ideal adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Stock photo</Link> · Corcovado area</figcaption>
        </figure>
      </div>
      <PuertoJimenezGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
