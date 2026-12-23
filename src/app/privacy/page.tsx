import { pageMetadata } from '@/lib/site';

const description = 'How the CorcovadoPark.org planner handles your choices and how external booking links work.';
export const metadata = pageMetadata('Privacy', description, '/privacy');

export default function PrivacyPage() {
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow">Site information</p><h1>Privacy</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div><h2>Planner choices</h2><p>The planner, tour filters and comparison put choices in the page URL so you can share the same results. A shared URL can include choices such as your base or budget band. The tour catalog saves up to three selected tour IDs in this browser so you can keep comparing while you browse. Use “Clear all” to clear that selection. We do not ask for your name, contact details, account or payment information.</p></div>
        <div><h2>Tour card measurement</h2><p>We count tour-card views, booking clicks and compare clicks to see which placements are helpful. We log the tour, page path, card style, placement and position. These events don’t include your planner choices, cookies or a visitor identifier, and aren’t sent to an external analytics provider.</p></div>
        <div><h2>Visitor analytics</h2><p>We use Vercel Web Analytics to count visitors and page views. This helps us see which pages are used. Vercel Analytics is designed to work without advertising cookies.</p></div>
        <div><h2>Website requests</h2><p>Our hosting infrastructure can receive standard technical request information such as IP addresses, requested URLs, and browser details to serve and operate the site.</p></div>
        <div><h2>Third-party websites</h2><p>When you follow a booking or official-source link, another website handles your visit under its own privacy and booking rules. Booking links may include affiliate attribution. If supplier images are published from the API, they are identified separately and may be delivered through an image provider.</p></div>
      </div>
    </div>
  );
}
