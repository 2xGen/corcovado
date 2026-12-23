import Link from 'next/link';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const description = 'About the stock photos and Viator listing photos displayed on CorcovadoPark.org.';
export const metadata = pageMetadata('Photo credits', description, '/photo-credits');

export default function CreditsPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">Sources & licensing</p><h1>Photo credits</h1><p>{description}</p></header>
      <ul className="credit-list">
        {Object.values(images).map((image) => (
          <li key={image.src}><strong>{image.alt}</strong><p>{'credit' in image && image.credit ? image.credit : 'Stock photo supplied for this site.'}</p></li>
        ))}
      </ul>
      <p className="section-detail">The <Link href="/tours">tour catalog</Link> and the selected cards on the <Link href="/stations/san-pedrillo#route-options">San Pedrillo</Link> and <Link href="/from/uvita#route-options">Uvita</Link> guides display operator listing photos via the Viator Partner API. Other cards use stock photos to illustrate the region and its wildlife. The social preview uses the same stock coastline image as the homepage.</p>
    </div>
  );
}
