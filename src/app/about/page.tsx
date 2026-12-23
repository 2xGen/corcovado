import Link from 'next/link';
import { pageMetadata } from '@/lib/site';

const description = 'How CorcovadoPark.org researches and compares park trips, who runs the tours and how affiliate links work.';
export const metadata = pageMetadata('About this independent planner', description, '/about');

export default function AboutPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">About & disclosure</p><h1>An independent Corcovado trip planner</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div><h2>What this site does</h2><p>We compare departure points, ranger stations and practical details so you can choose a trip that fits. CorcovadoPark.org is not affiliated with Costa Rica’s park authorities and does not issue permits, take reservations or operate tours.</p></div>
        <div><h2>How bookings work</h2><p>Some links take you to Viator to book with a tour operator. We may earn a commission at no extra cost to you. The booking platform and the operator provide the booking terms, availability and trip details. Confirm critical details directly before travel.</p></div>
        <div><h2>How we compare trips</h2><p>We use official park guidance for rules and source individual routes with operator information and published listing evidence. Advertised prices are dated starting points, not checkout prices. If information conflicts or we can’t verify it, we say what to confirm. A tour that fits your choices is not necessarily available.</p></div>
        <div><h2>Photography</h2><p>We use stock photos supplied for this site to illustrate destinations and wildlife. Cards labeled “Tour photo via Viator” display operator listing photos. See our <Link href="/photo-credits">photo credits</Link>.</p></div>
        <div><h2>Where to go for official advice</h2><p>Visit <a href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">SINAC’s official park page</a> for park information, or read our <Link href="/permits-and-guides">guide to park permits and lodging</Link> for help identifying the right authority.</p></div>
      </div>
    </div>
  );
}
