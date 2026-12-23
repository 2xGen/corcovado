import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Trees } from 'lucide-react';
import { GuideJump } from '@/components/guide-ui';
import { SanPedrilloGuide, sanPedrilloPageFaq } from '@/components/san-pedrillo-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'San Pedrillo Ranger Station, Corcovado | Hiking & Tours';
const description = 'Discover San Pedrillo Ranger Station in Corcovado National Park. Explore rainforest trails, waterfalls, guided day tours from Uvita and overnight jungle treks.';
const canonical = new URL('/stations/san-pedrillo', origin).href;
const image = images.sanPedrillo;

export const metadata = {
  ...pageMetadata(title, description, '/stations/san-pedrillo'),
  title: { absolute: title },
};

export default function SanPedrilloStationPage() {
  const faq = sanPedrilloPageFaq();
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
          { '@type': 'ListItem', position: 3, name: 'San Pedrillo', item: canonical },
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
        <span aria-current="page">San Pedrillo</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><Trees size={18} aria-hidden="true" /> Discover Corcovado’s wilder side · Costa Rica</p>
          <h1>San Pedrillo Ranger Station, Corcovado National Park</h1>
          <p>Explore dense tropical rainforest, hidden waterfalls, winding jungle trails and remote Pacific coastline at San Pedrillo Ranger Station.</p>
          <p>Located in the northern part of Corcovado National Park, San Pedrillo is an excellent destination for travelers who want to immerse themselves in the rainforest, discover its extraordinary biodiversity and experience a more adventurous side of Costa Rica’s Osa Peninsula.</p>
          <p>Visit on a guided day trip or embark on a two-day rainforest expedition.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Explore San Pedrillo tours <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button button-outline" href="#hiking-trails">Discover hiking trails <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Stock photo</Link></figcaption>
        </figure>
      </div>
      <GuideJump items={[
        { href: '#san-pedrillo-glance', label: 'At a glance' },
        { href: '#san-pedrillo-recommendations', label: 'Tours' },
        { href: '#hiking-trails', label: 'Trails' },
        { href: '#san-pedrillo-waterfall', label: 'Waterfall' },
        { href: '#san-pedrillo-wildlife', label: 'Wildlife' },
        { href: '#san-pedrillo-access', label: 'Getting there' },
        { href: '#san-pedrillo-overnight', label: 'Overnight' },
        { href: '#san-pedrillo-faq', label: 'FAQ' },
      ]} />
      <SanPedrilloGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
