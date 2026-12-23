import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Trees } from 'lucide-react';
import { GuideJump } from '@/components/guide-ui';
import { StationCompareGuide, stationCompareFaq } from '@/components/station-compare-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Sirena vs San Pedrillo: Which Corcovado Tour Is Best?';
const description = 'Compare Sirena and San Pedrillo in Corcovado National Park. Discover differences in wildlife, hiking, prices, boat access and overnight tours.';
const canonical = new URL('/stations/sirena-vs-san-pedrillo', origin).href;

export const metadata = {
  ...pageMetadata(title, description, '/stations/sirena-vs-san-pedrillo'),
  title: { absolute: title },
};

export default function StationComparePage() {
  const faq = stationCompareFaq();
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
          { '@type': 'ListItem', position: 3, name: 'Sirena vs San Pedrillo', item: canonical },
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
        <span aria-current="page">Sirena vs San Pedrillo</span>
      </nav>
      <header className="page-intro compare-hero">
        <div>
          <p className="eyebrow"><Trees size={18} aria-hidden="true" /> Two ranger stations · Two different adventures</p>
          <h1>Sirena vs San Pedrillo: Which Corcovado Ranger Station Is Best?</h1>
          <p>Wildlife-rich lowland rainforest or adventurous jungle trails and waterfalls?</p>
          <p>Sirena and San Pedrillo offer two different ways to experience Corcovado National Park. Choosing the right ranger station depends on the wildlife you hope to encounter, your hiking preferences, where you’re staying and how much time you have.</p>
          <p>Compare both destinations and discover the Corcovado experience that suits you best.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Compare Sirena and San Pedrillo tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/plan">Find my ideal Corcovado experience <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="compare-split">
          <figure>
            <div className="compare-split-photo"><Image src={images.sirena.src} alt={images.sirena.alt} fill sizes="(max-width: 760px) 94vw, 560px" preload /></div>
            <figcaption><strong>Sirena</strong> Wildlife-focused lowland rainforest · <Link href="/photo-credits">Stock photo</Link></figcaption>
          </figure>
          <figure>
            <div className="compare-split-photo"><Image src={images.sanPedrillo.src} alt={images.sanPedrillo.alt} fill sizes="(max-width: 760px) 94vw, 560px" preload /></div>
            <figcaption><strong>San Pedrillo</strong> Rainforest hiking, rivers and waterfalls · <Link href="/photo-credits">Stock photo</Link></figcaption>
          </figure>
        </div>
      </header>
      <GuideJump items={[
        { href: '#quick-answer', label: 'Quick answer' },
        { href: '#compare-glance', label: 'At a glance' },
        { href: '#route-options', label: 'Tours' },
        { href: '#wildlife-compare', label: 'Wildlife' },
        { href: '#hiking-compare', label: 'Hiking' },
        { href: '#access-compare', label: 'Getting there' },
        { href: '#price-compare', label: 'Prices' },
        { href: '#overnight-compare', label: 'Overnight' },
        { href: '#compare-faq', label: 'FAQ' },
      ]} />
      <StationCompareGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
