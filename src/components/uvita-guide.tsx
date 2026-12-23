import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideChips, GuideJump } from '@/components/guide-ui';
import { reviewedTours, type Experience } from '@/lib/catalog';
import { uvitaCanoTours, uvitaSanPedrilloDayTours, uvitaTours } from '@/lib/from-page';
import { stationDurationSpan, stationFromPrice } from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function catalogTours() {
  return uvitaTours(reviewedTours);
}

function pricedTours(tours: readonly Experience[]) {
  return [...tours].sort((left, right) => (stationFromPrice([left]) ?? Number.POSITIVE_INFINITY) - (stationFromPrice([right]) ?? Number.POSITIVE_INFINITY));
}

export function uvitaFaq() {
  return [
    ['Can you visit Corcovado National Park in one day from Uvita?', 'Yes. Guided boat excursions allow you to visit San Pedrillo and return to Uvita on the same day.'],
    ['Which Corcovado ranger station can you visit from Uvita?', 'San Pedrillo is the main destination featured in our Uvita-based Corcovado excursions.'],
    ['Can you see whales on the way to Corcovado?', 'Selected excursions offer seasonal whale-watching opportunities during the boat journey. Sightings are not guaranteed.'],
    ['Do I need to stay in Drake Bay to visit Corcovado?', 'No. Direct day trips from Uvita allow you to experience Corcovado without changing accommodation.'],
    ['Is Caño Island part of Corcovado National Park?', 'No. Caño Island is a separate biological reserve known for its marine biodiversity and snorkeling experiences.'],
  ] as const;
}

export function UvitaGuide() {
  const tours = catalogTours();
  const parkTours = pricedTours(uvitaSanPedrilloDayTours(tours));
  const canoTours = pricedTours(uvitaCanoTours(tours));
  const parkFrom = stationFromPrice(parkTours);
  const canoFrom = stationFromPrice(canoTours);
  const parkDuration = stationDurationSpan(parkTours);
  const canoDuration = stationDurationSpan(canoTours);
  const faq = uvitaFaq();
  const stationMayVary = parkTours.some((tour) => tour.stationMayVary);
  const categories = [
    parkTours.length ? {
      href: '#corcovado-tours',
      eyebrow: 'Rainforest adventure',
      title: 'Corcovado day tours',
      description: 'Explore San Pedrillo’s tropical rainforest, wildlife and hiking trails.',
      duration: `${parkDuration ?? 'Day trip'} · Guided hiking`,
      amount: parkFrom,
      cta: 'Explore Corcovado tours',
    } : null,
    canoTours.length ? {
      href: '#cano-tours',
      eyebrow: 'Ocean adventure',
      title: 'Caño Island snorkeling',
      description: 'Discover tropical marine life in a protected biological reserve.',
      duration: `${canoDuration ?? 'Day trip'} · Snorkeling`,
      amount: canoFrom,
      cta: 'Explore snorkeling tours',
    } : null,
  ].filter((category) => category !== null);
  const groups = [
    { id: 'corcovado-tours', title: 'Corcovado day tours from Uvita', intro: 'Compare guided San Pedrillo rainforest hikes that depart from the Costa Ballena.', entries: parkTours },
    { id: 'cano-tours', title: 'Caño Island snorkeling from Uvita', intro: 'These marine excursions visit the Caño Island Biological Reserve and do not include Corcovado National Park.', entries: canoTours },
  ].filter((group) => group.entries.length > 0);

  return (
    <div className="guide-page">
      {!!categories.length && (
        <section className="section" id="experience-categories" aria-labelledby="experience-categories-heading">
          <h2 id="experience-categories-heading" className="visually-hidden">Recommended Uvita experiences</h2>
          <div className="home-advice-grid">
            {categories.map(({ href, eyebrow, title, description, duration, amount, cta }) => (
              <a className="home-advice guide-category" href={href} key={href}>
                <p className="eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>{duration}</p>
                {amount !== null && <p className="station-price"><strong>{formatTripPrice(amount)}</strong></p>}
                <p>Starting price per person</p>
                <span className="text-link">{cta} <ArrowRight size={17} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>
      )}

      <GuideJump items={[
        { href: '#choose-adventure', label: 'Adventures' },
        { href: '#corcovado-day-tours', label: 'Corcovado' },
        { href: '#cano-snorkeling', label: 'Caño Island' },
        { href: '#choose-experience', label: 'Compare' },
        { href: '#planning', label: 'Planning' },
        { href: '#route-options', label: 'Tours' },
        { href: '#uvita-faq', label: 'FAQ' },
      ]} />

      <section className="section" id="choose-adventure" aria-labelledby="choose-adventure-heading">
        <h2 id="choose-adventure-heading">Choose your adventure from Uvita</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Corcovado rainforest day trips</h3>
            <p>Explore San Pedrillo Ranger Station with a local guide. Discover tropical vegetation, wildlife, forest streams and varied hiking terrain.</p>
            <GuideLink href="/stations/san-pedrillo">Discover San Pedrillo Ranger Station</GuideLink>
          </article>
          <article className="home-advice">
            <h3>Caño Island snorkeling</h3>
            <p>Trade the rainforest trails for tropical marine life. Explore the protected Pacific waters around Caño Island on a guided snorkeling excursion.</p>
            <GuideLink href="/cano-island">Discover Caño Island</GuideLink>
          </article>
        </div>
      </section>

      <section className="section" id="corcovado-day-tours" aria-labelledby="corcovado-day-tours-heading">
        <h2 id="corcovado-day-tours-heading">Corcovado day tours from Uvita</h2>
        <div className="guide-panel">
          <p>Visiting Corcovado from Uvita is an excellent option for travelers staying in Uvita, Dominical, Ojochal and the surrounding Costa Ballena region.</p>
          <p>Featured excursions combine boat transportation with several hours of guided rainforest exploration at San Pedrillo.</p>
          <p>Depending on the selected tour, your experience may include:</p>
          <GuideChips items={['Return boat transportation', 'Guided rainforest hiking', 'National park admission', 'Lunch', 'Seasonal marine wildlife observation']} />
        </div>
        {stationMayVary && (
          <div className="guide-note">
            <p>One featured listing may substitute Campanario if San Pedrillo permits are unavailable. Confirm the assigned station before booking.</p>
          </div>
        )}
      </section>

      <section className="section" id="cano-snorkeling" aria-labelledby="cano-snorkeling-heading">
        <h2 id="cano-snorkeling-heading">Caño Island snorkeling tours from Uvita</h2>
        <div className="guide-panel">
          <p>Discover tropical fish and other marine wildlife in the waters surrounding Caño Island.</p>
          <p>Featured snorkeling excursions include equipment, guided snorkeling sessions and lunch.</p>
          <p>Caño Island is a separate biological reserve. These excursions do not include a visit to Corcovado National Park.</p>
        </div>
      </section>

      <section className="section" id="choose-experience" aria-labelledby="choose-experience-heading">
        <h2 id="choose-experience-heading">Corcovado or Caño Island: which should you choose?</h2>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Experience</th>
                <th scope="col">Corcovado</th>
                <th scope="col">Caño Island</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Main activity</th><td>Rainforest hiking</td><td>Snorkeling</td></tr>
              <tr><th scope="row">Environment</th><td>Tropical forest</td><td>Pacific Ocean</td></tr>
              <tr><th scope="row">Wildlife</th><td>Monkeys, birds and forest animals</td><td>Tropical fish and marine wildlife</td></tr>
              <tr><th scope="row">Duration</th><td>Full day</td><td>Full day</td></tr>
              <tr><th scope="row">Best for</th><td>Hikers and nature lovers</td><td>Ocean and snorkeling enthusiasts</td></tr>
            </tbody>
          </table>
        </div>
        <div className="guide-note">
          <p>If you have two full days available, consider experiencing both destinations.</p>
        </div>
      </section>

      <section className="section" id="planning" aria-labelledby="planning-heading">
        <h2 id="planning-heading">Planning your departure from Uvita</h2>
        <div className="guide-panel">
          <p>Many excursions depart from the Punta Uvita area near Marino Ballena National Park.</p>
          <p>Confirm your exact meeting point and boat launch location before booking. Some tours may include road transportation to another departure point.</p>
          <p>Boat journeys and beach landings depend on sea conditions. Bring suitable footwear, sun protection and waterproof storage for your belongings.</p>
        </div>
      </section>

      {!!tours.length && (
        <section className="section" id="route-options" aria-labelledby="uvita-tours-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="uvita-tours-title">Tours departing from Uvita</h2>
          <p className="section-detail">Compare San Pedrillo rainforest hikes and Caño Island snorkeling excursions that start on the Costa Ballena.</p>
          <AffiliateNote />
          {groups.map(({ id, title, intro, entries }, index) => (
            <div className="result-group" id={id} key={id}>
              <h3>{title}</h3>
              <p>{intro}</p>
              <TourCollection entries={entries} titleTag="h4" placement={`uvita-${index + 1}`} />
            </div>
          ))}
        </section>
      )}

      <section className="section" id="uvita-faq" aria-labelledby="uvita-faq-heading">
        <h2 id="uvita-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="uvita-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Costa Rica adventure</p>
            <h2 id="uvita-plan">Rainforest or ocean? Discover your perfect day trip.</h2>
            <p>Compare guided Corcovado hikes and Caño Island snorkeling excursions to find the experience that matches your interests and travel plans.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/tours" className="button button-lime">Compare all tours <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/plan" className="hero-link">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
