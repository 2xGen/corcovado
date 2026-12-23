import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { UvitaGuide, uvitaFaq } from '@/components/uvita-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado Tours from Uvita – Day Trips & Snorkeling';
const description = 'Explore Corcovado National Park on a guided day trip from Uvita. Compare San Pedrillo rainforest hikes and Caño Island snorkeling excursions.';
const canonical = new URL('/from/uvita', origin).href;
const image = images.uvita;

export const metadata = {
  ...pageMetadata(title, description, '/from/uvita'),
  title: { absolute: title },
};

export default function UvitaPage() {
  const faq = uvitaFaq();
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
          { '@type': 'ListItem', position: 3, name: 'Uvita', item: canonical },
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
        <span aria-current="page">Uvita</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow"><MapPin size={18} aria-hidden="true" /> From the Costa Ballena to Corcovado</p>
          <h1>Corcovado National Park Tours from Uvita</h1>
          <p>Discover Costa Rica’s extraordinary rainforest on a guided day trip from Uvita.</p>
          <p>Travel along the Pacific coastline to San Pedrillo Ranger Station, explore tropical forest trails and look for wildlife without needing to stay overnight on the Osa Peninsula.</p>
          <p>For a different adventure, discover the protected waters of Caño Island Biological Reserve on a guided snorkeling excursion.</p>
          <div className="station-hero-actions">
            <a className="button button-green" href="#route-options">Explore tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button button-outline" href="/plan">Find my ideal adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo uvita-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Mariordo</Link> · Punta Uvita</figcaption>
        </figure>
      </div>
      <UvitaGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
