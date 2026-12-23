import Link from 'next/link';
import { affiliateDisclaimer } from '@/lib/disclosure';
import { pageMetadata } from '@/lib/site';

const description = 'How CorcovadoPark.org researches and compares park trips, who runs the tours and how affiliate links work.';
export const metadata = pageMetadata('About this independent planner', description, '/about');

export default function AboutPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">About & disclosure</p><h1>An independent Corcovado trip planner</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div>
          <h2>Independence</h2>
          <p>{affiliateDisclaimer}</p>
          <p>We compare departure points, ranger stations and practical details so you can choose a trip that fits. CorcovadoPark.org is not affiliated with Costa Rica’s park authorities, SINAC or the national park administration. We do not issue permits, take reservations or operate tours.</p>
        </div>
        <div>
          <h2>Affiliate partnerships</h2>
          <p>Some links on this site take you to Viator to book with a tour operator. Those booking links may include affiliate attribution. If you book through them, we may earn a commission at no extra cost to you. The price you pay is set by the booking platform and the operator, not by this website.</p>
          <p>The booking platform and the operator provide the booking terms, availability, inclusions and trip details. Confirm critical details directly before travel. Official-source links, such as SINAC park pages, are not affiliate booking links.</p>
        </div>
        <div>
          <h2>How we select and compare tours</h2>
          <p>We list reviewed experiences that match a real departure town, route and destination. We use official park guidance for rules and source individual routes with operator information and published listing evidence. Advertised prices are dated starting points, not checkout prices. If information conflicts or we can’t verify it, we say what to confirm. A tour that fits your choices is not necessarily available.</p>
          <p>Affiliate commissions do not determine which tours appear, how they are grouped, or the planning advice on this site. Ratings and review counts, when shown, are reported by Viator. They are not reviews collected by CorcovadoPark.org.</p>
        </div>
        <div><h2>Photography</h2><p>We use stock photos supplied for this site to illustrate destinations and wildlife. Cards labeled “Tour photo via Viator” display operator listing photos. See our <Link href="/photo-credits">photo credits</Link>.</p></div>
        <div><h2>Where to go for official advice</h2><p>Visit <a href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">SINAC’s official park page</a> for park information, or read our <Link href="/permits-and-guides">guide to park permits and lodging</Link> for help identifying the right authority.</p></div>
      </div>
    </div>
  );
}
