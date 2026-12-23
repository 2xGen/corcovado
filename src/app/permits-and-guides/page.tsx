import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PermitsGuide, permitsFaq } from '@/components/permits-guide';
import { images } from '@/lib/images';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Corcovado National Park Permits, Entrance Fees & Guides';
const description = 'Learn how to visit Corcovado National Park, including entrance fees, permits, guide requirements, official reservations and Sirena overnight bookings.';
const canonical = new URL('/permits-and-guides', origin).href;
const image = images.forest;
const sinacPark = 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx';

export const metadata = {
  ...pageMetadata(title, description, '/permits-and-guides'),
  title: { absolute: title },
};

export default function PermitsPage() {
  const faq = permitsFaq();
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
          { '@type': 'ListItem', position: 2, name: 'Permits and guides', item: canonical },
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
        <span aria-current="page">Permits and guides</span>
      </nav>
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow">Plan with confidence · Park information</p>
          <h1>Corcovado National Park Permits, Entrance Fees & Guides</h1>
          <p>Planning a visit to Corcovado National Park? Advance reservations, park admission and guiding arrangements are essential parts of organizing your rainforest adventure.</p>
          <p>Most guided tour operators can arrange these requirements for you, making it easier to explore Corcovado without organizing everything separately.</p>
          <div className="station-hero-actions">
            <Link className="button button-green" href="/tours">Explore guided Corcovado tours <ArrowRight size={17} aria-hidden="true" /></Link>
            <a className="button button-outline" href={sinacPark} target="_blank" rel="noopener noreferrer">Official park information <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </header>
        <figure>
          <div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div>
          <figcaption><Link href="/photo-credits">Stock photo</Link></figcaption>
        </figure>
      </div>
      <PermitsGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}
