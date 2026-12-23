import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { GuideChips, GuideJump } from '@/components/guide-ui';
import { reviewedTours } from '@/lib/catalog';
import {
  sanPedrilloDayTours,
  sirenaDayTours,
  sirenaOvernightTours,
  stationFromPrice,
} from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';

const sinacPark = 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx';
const sinacReservations = 'https://www.sinac.go.cr/ES/resvlinea/Paginas/default.aspx';
const visitCostaRica = 'https://www.visitcostarica.com/where-to-go/protected-areas/corcovado-national-park';
const adiBooking = 'https://adicorcovado.org/en/booking';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children} <ArrowUpRight size={17} aria-hidden="true" /></a>;
}

function fromPrice(amount: number | null) {
  return amount === null ? 'Check listing' : formatTripPrice(amount);
}

function twoStationOvernightTours() {
  return reviewedTours.filter((tour) => tour.stations.includes('sirena') && tour.stations.includes('san-pedrillo'));
}

export function permitsFaq() {
  return [
    ['Can I buy Corcovado tickets at the entrance?', 'Do not rely on purchasing admission on arrival. SINAC requires an advance reservation.'],
    ['How far in advance should I book Corcovado?', 'Book as early as possible once your travel dates are confirmed, particularly for overnight stays and popular travel periods.'],
    ['Is park admission included in guided tours?', 'Many guided tours include admission, but inclusions vary between operators. Review your selected package before booking.'],
    ['Do Corcovado permits include Caño Island?', 'No. Caño Island is a separate biological reserve with its own admission arrangements.'],
    ['What happens if my tour changes ranger stations?', 'Ask your operator to confirm that admission and guiding arrangements cover the replacement destination.'],
  ] as const;
}

export function PermitsGuide() {
  const sirenaDayFrom = stationFromPrice(sirenaDayTours(reviewedTours));
  const sanPedrilloDayFrom = stationFromPrice(sanPedrilloDayTours(reviewedTours));
  const overnightFrom = stationFromPrice(sirenaOvernightTours(reviewedTours));
  const twoStationFrom = stationFromPrice(twoStationOvernightTours());
  const faq = permitsFaq();

  return (
    <div className="guide-page">
      <GuideJump items={[
        { href: '#entry-requirements', label: 'Requirements' },
        { href: '#entrance-fees', label: 'Fees' },
        { href: '#book-permits', label: 'Reservations' },
        { href: '#guides', label: 'Guides' },
        { href: '#sirena-overnight', label: 'Overnight' },
        { href: '#park-rules', label: 'Rules' },
        { href: '#tour-costs', label: 'Tour costs' },
        { href: '#permits-faq', label: 'FAQ' },
      ]} />

      <section className="section" id="entry-requirements" aria-labelledby="entry-requirements-heading">
        <h2 id="entry-requirements-heading">Corcovado National Park entry requirements</h2>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Requirement</th>
                <th scope="col">What you need to know</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Advance reservation</th><td>Required</td></tr>
              <tr><th scope="row">Park admission</th><td>Required</td></tr>
              <tr><th scope="row">Authorized guide</th><td>Plan to visit with a guide</td></tr>
              <tr><th scope="row">Identification</th><td>Bring your passport or identification</td></tr>
              <tr><th scope="row">Overnight accommodation</th><td>Separate reservation</td></tr>
              <tr><th scope="row">Entry location</th><td>Designated park entrance</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="entrance-fees" aria-labelledby="entrance-fees-heading">
        <h2 id="entrance-fees-heading">Corcovado National Park entrance fees</h2>
        <div className="guide-panel">
          <p>The following admission fees are published by Costa Rica’s National System of Conservation Areas (SINAC).</p>
        </div>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Visitor</th>
                <th scope="col">Entrance fee</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">International adult</th><td>$16.95 USD</td></tr>
              <tr><th scope="row">International child</th><td>$5.65 USD</td></tr>
              <tr><th scope="row">Costa Rican or resident adult</th><td>₡1,808</td></tr>
              <tr><th scope="row">Costa Rican child</th><td>₡565</td></tr>
              <tr><th scope="row">Children under two</th><td>Free</td></tr>
            </tbody>
          </table>
        </div>
        <div className="guide-note">
          <p>Costa Rican nationals and residents over 65 also qualify for free admission.</p>
          <p>These fees cover park admission, not transportation, guiding, meals or overnight accommodation.</p>
          <p><strong>Source:</strong> <a href={sinacPark} target="_blank" rel="noopener noreferrer">SINAC — Corcovado National Park</a></p>
          <p>Last checked: December 23, 2026.</p>
        </div>
      </section>

      <section className="section" id="book-permits" aria-labelledby="book-permits-heading">
        <h2 id="book-permits-heading">How to book Corcovado National Park permits</h2>
        <div className="guide-panel">
          <p>There are two ways to arrange your visit.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Book through a guided tour operator</h3>
            <p>For most international visitors, this is the simplest option. Many guided excursions include park admission, transportation and guiding services in one package.</p>
            <p>Compare available tours and check whether admission is included before booking.</p>
            <GuideLink href="/tours">Compare guided Corcovado tours</GuideLink>
          </article>
          <article className="home-advice">
            <h3>Arrange your reservation directly</h3>
            <p>Contact the Osa Conservation Area (ACOSA) to arrange admission for your chosen sector and travel dates.</p>
            <p><strong>Reservations:</strong> <a href="mailto:acosa.reservaciones@sinac.go.cr">acosa.reservaciones@sinac.go.cr</a></p>
            <p><strong>Telephone:</strong> <a href="tel:+50627355036">+506 2735 5036</a></p>
            <p>The El Tigre sector has a separate reservation process through its local conservation association.</p>
            <ExternalLink href={sinacPark}>Official SINAC reservation information</ExternalLink>
          </article>
        </div>
      </section>

      <section className="section" id="guides" aria-labelledby="guides-heading">
        <h2 id="guides-heading">Can you visit Corcovado National Park without a guide?</h2>
        <div className="guide-panel">
          <p>Plan your visit with an authorized guide.</p>
          <p>Costa Rica’s official tourism authority describes authorized guiding as mandatory. SINAC also specifically requires guides on the longer hiking routes connecting Sirena with La Leona and Los Patos.</p>
          <p>If you intend to visit independently, obtain confirmation directly from ACOSA for your chosen sector and route before making travel arrangements.</p>
          <p>A knowledgeable local guide can also help you identify wildlife, understand the rainforest and navigate unfamiliar trails.</p>
        </div>
      </section>

      <section className="section" id="sirena-overnight" aria-labelledby="sirena-overnight-heading">
        <h2 id="sirena-overnight-heading">Booking an overnight stay at Sirena</h2>
        <div className="guide-panel">
          <p>Sleeping inside Corcovado National Park requires additional arrangements beyond standard park admission.</p>
          <p>An overnight itinerary should cover:</p>
          <GuideChips items={['Park admission for the relevant dates', 'Authorized guiding', 'Accommodation at Sirena Ranger Station', 'Meals and transportation, where included']} />
          <p>Sirena offers shared station accommodation rather than conventional hotel rooms.</p>
          <p>Some two-day Corcovado tours use forest refuges instead of Sirena Ranger Station. Check where you will actually spend the night.</p>
          <div className="inline-links">
            <GuideLink href="/overnight/sirena">Explore Sirena overnight tours</GuideLink>
            <ExternalLink href={adiBooking}>ADI Corcovado lodging reservations</ExternalLink>
          </div>
        </div>
      </section>

      <section className="section" id="park-rules" aria-labelledby="park-rules-heading">
        <h2 id="park-rules-heading">Corcovado National Park rules</h2>
        <div className="guide-panel">
          <p>Help protect Corcovado’s extraordinary biodiversity by following park regulations.</p>
          <GuideChips items={[
            'Stay on designated trails',
            'Do not feed, touch or disturb wildlife',
            'Do not remove plants, stones or other natural materials',
            'Do not bring pets or single-use plastics into the park',
            'Do not bring food into the Sirena sector',
            'Swimming at park beaches and nighttime hiking are prohibited',
          ]} />
          <p>Follow instructions from park staff and your guide throughout your visit.</p>
        </div>
      </section>

      <section className="section" id="tour-costs" aria-labelledby="tour-costs-heading">
        <h2 id="tour-costs-heading">How much does a complete Corcovado tour cost?</h2>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Experience</th>
                <th scope="col">Featured tours from</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Sirena day tour</th><td>{fromPrice(sirenaDayFrom)}</td></tr>
              <tr><th scope="row">San Pedrillo day tour</th><td>{fromPrice(sanPedrilloDayFrom)}</td></tr>
              <tr><th scope="row">Sirena overnight adventure</th><td>{fromPrice(overnightFrom)}</td></tr>
              <tr><th scope="row">Two-station overnight expedition</th><td>{fromPrice(twoStationFrom)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="guide-note">
          <p>Tour prices vary according to departure location, duration, group size and inclusions.</p>
        </div>
        <p className="station-follow"><GuideLink href="/tours">Compare all Corcovado tours and prices</GuideLink></p>
      </section>

      <section className="section" id="permits-faq" aria-labelledby="permits-faq-heading">
        <h2 id="permits-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="permits-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Ready to explore Corcovado?</p>
            <h2 id="permits-plan">Find guided wildlife walks, rainforest hikes and overnight adventures.</h2>
            <p>Compare tours from Drake Bay, Puerto Jiménez, Sierpe and Uvita, then choose the departure town that fits your trip.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/tours" className="button button-lime">Explore all Corcovado tours <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/from" className="hero-link">Choose your departure town <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/plan" className="hero-link">Plan your trip <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" id="official-information" aria-labelledby="official-information-heading">
        <h2 id="official-information-heading">Official information and reservations</h2>
        <div className="guide-panel">
          <p><ExternalLink href={sinacPark}>SINAC — Corcovado National Park</ExternalLink></p>
          <p><ExternalLink href={sinacReservations}>SINAC — Protected-area reservations</ExternalLink></p>
          <p><ExternalLink href={visitCostaRica}>Visit Costa Rica — Corcovado National Park</ExternalLink></p>
          <p><ExternalLink href={adiBooking}>ADI Corcovado — Sirena accommodation</ExternalLink></p>
          <p>CorcovadoPark.org is an independent travel planning platform. We do not issue national park permits or operate guided tours.</p>
        </div>
      </section>
    </div>
  );
}
