import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { DrakeBayGuide, drakeBayFaq } from '@/components/drake-bay-guide';
import { GuideJump } from '@/components/guide-ui';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado Tours from Drake Bay – Day & Overnight Trips';
const description = 'Compare Corcovado tours from Drake Bay. Discover Sirena wildlife walks, San Pedrillo hikes, overnight rainforest adventures and Caño Island snorkeling.';
const canonical = new URL('/from/drake-bay', origin).href;
const image = images.coast;

export const metadata = {
  ...pageMetadata(title, description, '/from/drake-bay'),
  title: { absolute: title },
};

export default function DrakeBayPage() {
  const faq = drakeBayFaq();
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
          { '@type': 'ListItem', position: 3, name: 'Drake Bay', item: canonical },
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
        <span aria-current="page">Drake Bay</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><MapPin size={18} aria-hidden="true" /> Your gateway to Corcovado · Osa Peninsula</p>
          <h1>Corcovado National Park Tours from Drake Bay</h1>
          <p>Discover wildlife-rich rainforest, remote jungle trails and unforgettable overnight adventures from Drake Bay.</p>
          <p>Explore Sirena Ranger Station, hike through San Pedrillo or spend a night inside Corcovado National Park. Drake Bay is an excellent base for combining rainforest adventures with snorkeling at Caño Island.</p>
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
      <GuideJump items={[
        { href: '#choose-adventure', label: 'Adventures' },
        { href: '#day-tours', label: 'Day tours' },
        { href: '#overnight-tours', label: 'Overnight' },
        { href: '#cano-island', label: 'Caño Island' },
        { href: '#planning', label: 'Planning' },
        { href: '#route-options', label: 'Tours' },
        { href: '#drake-bay-faq', label: 'FAQ' },
      ]} />
      <DrakeBayGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
