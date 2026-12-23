import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { reviewedTours } from '@/lib/catalog';
import { departureFromPrice, uvitaSanPedrilloFromPrice } from '@/lib/from-page';
import { formatTripPrice } from '@/lib/tour-display';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function PriceLine({ prefix, amount }: { prefix: string; amount: number | null }) {
  if (amount === null) return null;
  return <p className="station-price"><strong>{prefix} {formatTripPrice(amount)} per person.</strong></p>;
}

const towns = [
  {
    slug: 'drake-bay',
    title: 'Drake Bay',
    bestFor: 'Best for flexibility and extended adventures',
    copy: 'Explore Sirena and San Pedrillo on guided day trips, spend a night inside Corcovado or combine your rainforest adventure with snorkeling at Caño Island.',
    pricePrefix: 'Corcovado tours from',
    link: 'Explore tours from Drake Bay',
  },
  {
    slug: 'puerto-jimenez',
    title: 'Puerto Jiménez',
    bestFor: 'Best for exploring the Golfo Dulce side',
    copy: 'Visit Sirena by boat, stay overnight at the ranger station or explore coastal hiking routes via Carate and La Leona.',
    pricePrefix: 'Corcovado tours from',
    link: 'Explore tours from Puerto Jiménez',
  },
  {
    slug: 'sierpe',
    title: 'Sierpe',
    bestFor: 'Best for river access and onward connections',
    copy: 'Join a direct guided Corcovado excursion or travel through the mangroves to Drake Bay as part of a longer Osa Peninsula adventure.',
    pricePrefix: 'Corcovado tours from',
    link: 'Explore tours from Sierpe',
  },
  {
    slug: 'uvita',
    title: 'Uvita',
    bestFor: 'Best for day trips from the Costa Ballena',
    copy: 'Discover San Pedrillo’s rainforest trails on a guided boat excursion without changing your accommodation or staying overnight on the Osa Peninsula.',
    pricePrefix: 'San Pedrillo tours from',
    link: 'Explore tours from Uvita',
  },
] as const;

const comparison = [
  ['Drake Bay', 'Sirena, San Pedrillo, Caño Island', 'Wildlife, hiking and multi-day adventures'],
  ['Puerto Jiménez', 'Sirena, La Leona', 'Wildlife and southern Osa exploration'],
  ['Sierpe', 'Direct park excursions, Drake Bay connections', 'River journeys and onward travel'],
  ['Uvita', 'San Pedrillo, Caño Island', 'Day trips from the Costa Ballena'],
] as const;

export function FromGuide() {
  const prices = {
    'drake-bay': departureFromPrice(reviewedTours, 'drake-bay'),
    'puerto-jimenez': departureFromPrice(reviewedTours, 'puerto-jimenez'),
    sierpe: departureFromPrice(reviewedTours, 'sierpe'),
    uvita: uvitaSanPedrilloFromPrice(reviewedTours),
  };

  return (
    <div className="guide-page">
      <section className="section" id="departure-towns" aria-labelledby="explore-departures">
        <h2 id="explore-departures">Explore Corcovado departure towns</h2>
        <div className="home-advice-grid">
          {towns.map(({ slug, title, bestFor, copy, pricePrefix, link }) => (
            <article className="home-advice" id={slug} key={slug}>
              <h3>{title}</h3>
              <p><strong>{bestFor}</strong></p>
              <p>{copy}</p>
              <PriceLine prefix={pricePrefix} amount={prices[slug]} />
              <GuideLink href={`/from/${slug}`}>{link}</GuideLink>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="compare-departures" aria-labelledby="compare-departures-heading">
        <h2 id="compare-departures-heading">Compare Corcovado departure towns</h2>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Departure town</th>
                <th scope="col">Main destinations</th>
                <th scope="col">Best for</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([town, destinations, bestFor]) => (
                <tr key={town}>
                  <th scope="row">{town}</th>
                  <td>{destinations}</td>
                  <td>{bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="best-base" aria-labelledby="best-base-heading">
        <h2 id="best-base-heading">Where is the best place to stay for Corcovado?</h2>
        <div className="guide-panel">
          <p>Drake Bay is our recommendation if Corcovado is a major highlight of your Costa Rica itinerary and you want flexibility between different tours.</p>
          <p>Choose Puerto Jiménez if you are exploring Golfo Dulce, or Uvita if you prefer visiting Corcovado as a day trip from the Costa Ballena.</p>
          <p>Sierpe is worth considering for direct excursions and boat connections to Drake Bay.</p>
        </div>
      </section>

      <section className="section" id="already-booked" aria-labelledby="already-booked-heading">
        <h2 id="already-booked-heading">Already booked your accommodation?</h2>
        <div className="guide-panel">
          <p>Start with tours departing near your existing accommodation. Changing hotels or arranging additional transportation may not be necessary.</p>
          <p>Remember that a passenger boat transfer to Drake Bay is not a guided Corcovado National Park tour.</p>
        </div>
        <div className="inline-links">
          <GuideLink href="/stations">Compare Corcovado ranger stations</GuideLink>
          <GuideLink href="/tours">Explore all Corcovado tours</GuideLink>
        </div>
      </section>

      <section className="section" aria-labelledby="from-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Osa itinerary</p>
            <h2 id="from-plan">Find the right Corcovado adventure</h2>
            <p>Tell us where you’re staying, how much time you have and what you want to experience. Discover guided tours that match your travel plans and budget.</p>
          </div>
          <Link href="/plan" className="button button-lime">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
