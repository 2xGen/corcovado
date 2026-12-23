import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { affiliateDisclaimer } from '@/lib/disclosure';

function Brand({ tag = 'Independent trip planner' }: { tag?: string }) {
  return (
    <Link href="/" className="brand" aria-label={`CorcovadoPark.org home — ${tag}`}>
      <span className="brand-name">Corcovado<span>Park</span><small>.org</small></span>
      <span className="brand-tag">{tag}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand tag="Explore · Plan · Experience" />
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/stations">Ranger stations</Link>
          <Link href="/from">Where to start</Link>
          <Link href="/tours">Explore tours</Link>
        </nav>
        <Link href="/plan" className="button button-outline header-button">Plan my trip <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Independent planning for Costa Rica’s Osa Peninsula. We don’t operate tours or issue park permits.</p>
            <span className="footer-locator"><MapPin size={14} /> Osa Peninsula, Costa Rica</span>
          </div>
          <nav aria-label="Explore" className="footer-links">
            <strong>Explore</strong>
            <Link href="/stations">Ranger stations</Link>
            <Link href="/from">Departure towns</Link>
            <Link href="/overnight/sirena">Sirena overnight</Link>
            <Link href="/cano-island">Caño Island</Link>
          </nav>
          <nav aria-label="Plan and resources" className="footer-links">
            <strong>Plan with confidence</strong>
            <Link href="/plan">Trip planner</Link>
            <Link href="/compare">Compare tours</Link>
            <Link href="/permits-and-guides">Permits and guides</Link>
            <a href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">Official park information <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <p className="footer-disclaimer">{affiliateDisclaimer} <Link href="/about">About & disclosure</Link></p>
        <div className="footer-bottom">
          <span>CorcovadoPark.org · Independent travel planning</span>
          <nav aria-label="Site information"><Link href="/about">About & disclosure</Link><Link href="/privacy">Privacy</Link><Link href="/photo-credits">Photo credits</Link></nav>
        </div>
      </div>
    </footer>
  );
}

export function PlannerCallout({ note = 'Start with your base and time. Then see which routes are worth a closer look.' }: { note?: string }) {
  return (
    <div className="planner-callout">
      <div className="callout-copy"><span className="eyebrow"><Compass size={16} /> Your Osa itinerary</span><h2>Find the trip that fits.</h2><p>{note}</p></div>
      <Link href="/plan" className="button button-lime">Open the trip planner <ArrowDownRight size={18} /></Link>
    </div>
  );
}
