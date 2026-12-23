import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Trees } from 'lucide-react';
import { GuideJump } from '@/components/guide-ui';
import { SirenaGuide, sirenaPageFaq } from '@/components/sirena-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Sirena Ranger Station, Corcovado | Tours & Travel Guide';
const description = 'Discover Sirena Ranger Station in Corcovado National Park. Explore wildlife, guided day tours, overnight stays, hiking trails and how to get there.';
const canonical = new URL('/stations/sirena', origin).href;
const image = images.sirena;

export const metadata = {
  ...pageMetadata(title, description, '/stations/sirena'),
  title: { absolute: title },
};

export default function SirenaStationPage() {
  const faq = sirenaPageFaq();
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
          { '@type': 'ListItem', position: 2, name: 'Ranger stations', item: `${origin}/stations` },
          { '@type': 'ListItem', position: 3, name: 'Sirena', item: canonical },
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
        <Link href="/stations">Ranger stations</Link>
        <span aria-current="page">Sirena</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><Trees size={18} aria-hidden="true" /> The wild heart of Corcovado · Costa Rica</p>
          <h1>Sirena Ranger Station, Corcovado National Park</h1>
          <p>Discover wildlife-rich tropical rainforest, remote Pacific beaches and extraordinary nature encounters at Sirena Ranger Station.</p>
          <p>Located deep within Corcovado National Park, Sirena offers an unforgettable opportunity to explore one of Costa Rica’s wildest landscapes. Visit on a guided day tour or spend a night inside the rainforest for an even more immersive adventure.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#sirena-tours">Explore Sirena tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/overnight/sirena">Discover overnight stays <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Stock photo</Link></figcaption>
        </figure>
      </div>
      <GuideJump items={[
        { href: '#sirena-glance', label: 'At a glance' },
        { href: '#sirena-recommendations', label: 'Tours' },
        { href: '#sirena-wildlife', label: 'Wildlife' },
        { href: '#sirena-trails', label: 'Trails' },
        { href: '#sirena-access', label: 'Getting there' },
        { href: '#sirena-sleep', label: 'Overnight' },
        { href: '#sirena-faq', label: 'FAQ' },
      ]} />
      <SirenaGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
