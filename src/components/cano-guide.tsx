import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideChips, GuideJump } from '@/components/guide-ui';
import { WildlifeGallery } from '@/components/wildlife-gallery';
import { reviewedTours } from '@/lib/catalog';
import {
  canoDrakeSnorkelTours,
  canoIslandTours,
  canoPackageTours,
  canoUvitaSnorkelTours,
} from '@/lib/cano-page';
import { stationDurationSpan, stationFromPrice } from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';

const sinacCano = 'https://www.sinac.go.cr/ES/ac/acosa/Paginas/IsladelCa%C3%B1o.aspx';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function fromPrice(amount: number | null) {
  return amount === null ? 'Check listing' : formatTripPrice(amount);
}

function durationLabel(tours: Parameters<typeof stationDurationSpan>[0]) {
  const span = stationDurationSpan(tours);
  return span ? `Approximately ${span}` : 'Full day';
}

export function canoFaq() {
  const drakeFrom = stationFromPrice(canoDrakeSnorkelTours(reviewedTours));
  const uvitaFrom = stationFromPrice(canoUvitaSnorkelTours(reviewedTours));
  const cost = drakeFrom !== null && uvitaFrom !== null
    ? `Featured snorkeling excursions start at ${formatTripPrice(drakeFrom)} from Drake Bay and ${formatTripPrice(uvitaFrom)} from Uvita.`
    : 'Compare the featured snorkeling excursions for current starting prices from Drake Bay and Uvita.';
  return [
    ['How much does Caño Island snorkeling cost?', cost],
    ['Do I need snorkeling experience?', 'Requirements vary by operator. Beginners should confirm swimming requirements, flotation equipment and available assistance before booking.'],
    ['Is snorkeling equipment included?', 'Selected tours include snorkeling equipment and lunch. Review the inclusions of your chosen excursion.'],
    ['Can you visit Caño Island and Corcovado on the same day?', 'Plan them as separate full-day experiences to allow sufficient time at both destinations.'],
    ['Is Caño Island part of Corcovado National Park?', 'No. Isla del Caño is a separate biological reserve with its own entry arrangements.'],
  ] as const;
}

export function CanoGuide() {
  const tours = canoIslandTours(reviewedTours);
  const drakeTours = canoDrakeSnorkelTours(reviewedTours);
  const uvitaTours = canoUvitaSnorkelTours(reviewedTours);
  const packageTours = canoPackageTours(reviewedTours);
  const drakeFrom = stationFromPrice(drakeTours);
  const uvitaFrom = stationFromPrice(uvitaTours);
  const faq = canoFaq();
  const groups = [
    { id: 'drake-snorkeling', title: 'Caño Island snorkeling from Drake Bay', intro: 'Compare guided snorkeling excursions that depart from Drake Bay.', entries: drakeTours },
    { id: 'uvita-snorkeling', title: 'Caño Island snorkeling from Uvita', intro: 'These marine excursions visit the Caño Island Biological Reserve from the Costa Ballena.', entries: uvitaTours },
    { id: 'multi-day-packages', title: 'Multi-day Corcovado and Caño Island packages', intro: 'These longer itineraries combine Drake Bay lodging, Corcovado and a separate Caño Island snorkeling day.', entries: packageTours },
  ].filter((group) => group.entries.length > 0);

  return (
    <div className="guide-page">
      <GuideJump items={[
        { href: '#biological-reserve', label: 'Reserve' },
        { href: '#drake-bay', label: 'Drake Bay' },
        { href: '#uvita', label: 'Uvita' },
        { href: '#compare-tours', label: 'Compare' },
        { href: '#wildlife', label: 'Wildlife' },
        { href: '#route-options', label: 'Tours' },
        { href: '#cano-faq', label: 'FAQ' },
      ]} />

      <section className="section" id="biological-reserve" aria-labelledby="biological-reserve-heading">
        <h2 id="biological-reserve-heading">Discover Caño Island Biological Reserve</h2>
        <div className="guide-panel">
          <p>Isla del Caño Biological Reserve protects a tropical island and its surrounding marine environment.</p>
          <p>Its underwater landscapes and marine biodiversity make it a popular destination for snorkeling and scuba diving along Costa Rica’s southern Pacific coast.</p>
          <p>Caño Island is a separate protected area from Corcovado National Park, with its own admission arrangements.</p>
        </div>
      </section>

      <section className="section" id="drake-bay" aria-labelledby="drake-bay-heading">
        <h2 id="drake-bay-heading">Caño Island snorkeling from Drake Bay</h2>
        <div className="guide-panel">
          <p>Drake Bay is an excellent base for combining Corcovado wildlife walks with a day of snorkeling at Caño Island.</p>
          <p>Featured excursions include boat transportation and guided snorkeling, with equipment and lunch included in selected packages.</p>
          {drakeFrom !== null && <p><strong>Snorkeling tours from {formatTripPrice(drakeFrom)} per person.</strong></p>}
          <GuideLink href="/from/drake-bay">Explore more Drake Bay adventures</GuideLink>
        </div>
      </section>

      <section className="section" id="uvita" aria-labelledby="uvita-heading">
        <h2 id="uvita-heading">Caño Island snorkeling from Uvita</h2>
        <div className="guide-panel">
          <p>Discover Caño Island on a full-day boat excursion from the Costa Ballena.</p>
          <p>This option is ideal for travelers staying in Uvita, Dominical or Ojochal who want to experience the marine reserve without relocating to Drake Bay.</p>
          {uvitaFrom !== null && <p><strong>Snorkeling tours from {formatTripPrice(uvitaFrom)} per person.</strong></p>}
          <GuideLink href="/from/uvita">Explore more Uvita adventures</GuideLink>
        </div>
      </section>

      <section className="section" id="compare-tours" aria-labelledby="compare-tours-heading">
        <h2 id="compare-tours-heading">Compare Caño Island snorkeling tours</h2>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Departure</th>
                <th scope="col">Duration</th>
                <th scope="col">Featured tours from</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Drake Bay</th>
                <td>{durationLabel(drakeTours)}</td>
                <td>{fromPrice(drakeFrom)}</td>
              </tr>
              <tr>
                <th scope="row">Uvita</th>
                <td>{durationLabel(uvitaTours)}</td>
                <td>{fromPrice(uvitaFrom)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="guide-note">
          <p>Compare snorkeling time, equipment, reserve admission, meals and cancellation conditions when choosing your excursion.</p>
        </div>
      </section>

      <section className="section" id="marine-wildlife" aria-labelledby="marine-wildlife-heading">
        <h2 id="marine-wildlife-heading">Marine wildlife at Caño Island</h2>
        <div className="guide-panel">
          <p>Discover a different side of Costa Rica’s extraordinary biodiversity beneath the Pacific Ocean.</p>
          <p>Marine wildlife you may encounter includes:</p>
          <GuideChips items={[
            'Sea turtles',
            'Tropical reef fish',
            'Rays',
            'Reef sharks',
            'Dolphins during boat journeys',
            'Humpback whales during migration seasons',
          ]} />
          <p>Wildlife encounters depend on natural conditions and are never guaranteed.</p>
        </div>
      </section>

      <WildlifeGallery variant="cano" />

      <section className="section" id="snorkeling-or-diving" aria-labelledby="snorkeling-or-diving-heading">
        <h2 id="snorkeling-or-diving-heading">Snorkeling or scuba diving at Caño Island?</h2>
        <div className="guide-panel">
          <p>Snorkeling allows you to explore marine life from the surface, while scuba diving offers access to deeper underwater environments.</p>
          <p>Scuba diving requires a separate booking with a dive operator. Certification and experience requirements depend on the selected dive.</p>
        </div>
      </section>

      <section className="section" id="combine-corcovado" aria-labelledby="combine-corcovado-heading">
        <h2 id="combine-corcovado-heading">Combine Caño Island and Corcovado National Park</h2>
        <div className="guide-panel">
          <p>Experience two different sides of the Osa Peninsula: tropical rainforest and Pacific marine life.</p>
          <p>Spend one day exploring Corcovado’s wildlife-rich trails and another snorkeling around Caño Island.</p>
          <p>Multi-day packages combining Drake Bay accommodation, Corcovado and Caño Island are also available.</p>
          <GuideLink href="/tours">Explore Corcovado tours</GuideLink>
        </div>
      </section>

      {!!tours.length && (
        <section className="section" id="route-options" aria-labelledby="cano-tours-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="cano-tours-title">Caño Island snorkeling tours</h2>
          <p className="section-detail">Standalone snorkeling tours are listed first, followed by the multi-day package. Caño Island is a separate marine reserve, not Corcovado National Park.</p>
          <AffiliateNote />
          {groups.map(({ id, title, intro, entries }, index) => (
            <div className="result-group" id={id} key={id}>
              <h3>{title}</h3>
              <p>{intro}</p>
              <TourCollection entries={entries} variant="horizontal" titleTag="h4" placement={`cano-island-${index + 1}`} anchorIds />
            </div>
          ))}
        </section>
      )}

      <section className="section" id="cano-faq" aria-labelledby="cano-faq-heading">
        <h2 id="cano-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="cano-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Rainforest meets ocean</p>
            <h2 id="cano-plan">Plan your Osa Peninsula adventure</h2>
            <p>Combine guided rainforest walks, tropical wildlife encounters and unforgettable snorkeling experiences in one Costa Rica itinerary.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/plan" className="button button-lime">Find your ideal adventure <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/tours" className="hero-link">Compare all tours <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" id="keep-planning" aria-labelledby="keep-planning-heading">
        <h2 id="keep-planning-heading">Keep planning</h2>
        <div className="guide-panel">
          <p><GuideLink href="/from/drake-bay">Corcovado tours from Drake Bay</GuideLink></p>
          <p><GuideLink href="/from/uvita">Corcovado tours from Uvita</GuideLink></p>
          <p><GuideLink href="/from/sierpe">Corcovado tours from Sierpe</GuideLink></p>
          <p><GuideLink href="/permits-and-guides">Corcovado permits and guides</GuideLink></p>
        </div>
      </section>

      <section className="section" id="official-information" aria-labelledby="official-information-heading">
        <h2 id="official-information-heading">Official information</h2>
        <div className="guide-panel">
          <p><a className="text-link" href={sinacCano} target="_blank" rel="noopener noreferrer">SINAC — Isla del Caño Biological Reserve</a></p>
          <p>CorcovadoPark.org is an independent travel planning platform. We do not operate snorkeling tours or issue reserve permits.</p>
        </div>
      </section>
    </div>
  );
}
