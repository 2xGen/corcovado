import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { SierpeGuide, sierpeFaq } from '@/components/sierpe-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado Tours from Sierpe – Day Trips & Packages';
const description = 'Discover Corcovado tours from Sierpe, including direct Sirena day trips, rainforest excursions and multi-day packages combining Drake Bay and Caño Island.';
const canonical = new URL('/from/sierpe', origin).href;
const image = images.sierpe;

export const metadata = {
  ...pageMetadata(title, description, '/from/sierpe'),
  title: { absolute: title },
};

export default function SierpePage() {
  const faq = sierpeFaq();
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
          { '@type': 'ListItem', position: 3, name: 'Sierpe', item: canonical },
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
        <span aria-current="page">Sierpe</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><MapPin size={18} aria-hidden="true" /> From the mangroves to the rainforest · Costa Rica</p>
          <h1>Corcovado National Park Tours from Sierpe</h1>
          <p>Discover Corcovado’s extraordinary wildlife and tropical rainforest on a guided boat excursion departing from Sierpe.</p>
          <p>Travel through river and coastal landscapes, visit Sirena Ranger Station or combine Corcovado with a longer adventure in Drake Bay and Caño Island.</p>
          <p>Direct day tours allow you to experience Corcovado without staying overnight in Drake Bay.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Explore tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/plan">Plan your adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Bernard Gagnon</Link> · Sierpe River</figcaption>
        </figure>
      </div>
      <SierpeGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
