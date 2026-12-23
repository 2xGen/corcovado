import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideJump } from '@/components/guide-ui';
import { guideExperiences, reviewedTours, type Experience } from '@/lib/catalog';
import {
  sierpeConfirmStationDayTours,
  sierpeDayTours,
  sierpePackageTours,
  sierpeSirenaDayTours,
  sierpeTours,
} from '@/lib/from-page';
import { stationDurationSpan, stationFromPrice, stationTripDuration } from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function fromPrice(amount: number | null) {
  return amount === null ? 'Check listing' : formatTripPrice(amount);
}

function PriceLine({ amount }: { amount: number | null }) {
  if (amount === null) return null;
  return <p className="station-price"><strong>From {formatTripPrice(amount)} per person</strong></p>;
}

function catalogTours() {
  const reviewed = sierpeTours(reviewedTours);
  const extras = guideExperiences('sierpe').filter((tour) => !reviewed.some((entry) => entry.id === tour.id));
  return [...reviewed, ...extras];
}

function dayTourLabel(tour: Experience) {
  if (tour.stationMayVary) return tour.supplier ? `Corcovado with ${tour.supplier}` : tour.title;
  if (tour.stations.includes('sirena')) return tour.supplier ? `Sirena with ${tour.supplier}` : tour.title;
  return tour.title;
}

function packageDuration(tour: Experience) {
  if (/^four days\b/i.test(tour.title)) return '4-day package';
  return stationTripDuration(tour) ?? 'Multi-day';
}

function pricedTours(tours: readonly Experience[]) {
  return [...tours].sort((left, right) => (stationFromPrice([left]) ?? Number.POSITIVE_INFINITY) - (stationFromPrice([right]) ?? Number.POSITIVE_INFINITY));
}

export function sierpeFaq() {
  const tours = catalogTours();
  const dayFrom = stationFromPrice(sierpeDayTours(tours));
  const packageFrom = stationFromPrice(sierpePackageTours(tours));
  const duration = stationDurationSpan(sierpeDayTours(tours));
  const cost = dayFrom === null || packageFrom === null
    ? 'Prices vary according to destination, operator, group size and inclusions.'
    : `Featured day tours start at ${formatTripPrice(dayFrom)} per person, with multi-day packages starting at ${formatTripPrice(packageFrom)}.`;
  const length = duration
    ? `Featured excursions last approximately ${duration.replace('–', ' to ')}, including transportation and guided rainforest exploration.`
    : 'Featured excursions are full-day trips that include transportation and guided rainforest exploration.';
  return [
    ['Can you visit Corcovado directly from Sierpe?', 'Yes. Selected guided day tours depart from Sierpe without requiring an overnight stay in Drake Bay.'],
    ['How much does a Corcovado tour from Sierpe cost?', cost],
    ['How long is a Corcovado day trip from Sierpe?', length],
    ['Is Sierpe or Drake Bay better for visiting Corcovado?', 'Sierpe is convenient for direct excursions and onward boat connections. Drake Bay offers greater flexibility for travelers planning multiple rainforest and marine experiences.'],
    ['Can you visit Sirena and Caño Island from Sierpe?', 'Yes. Selected multi-day packages combine a Sirena excursion, Caño Island snorkeling and accommodation in Drake Bay.'],
  ] as const;
}

export function SierpeGuide() {
  const tours = catalogTours();
  const dayTours = pricedTours(sierpeDayTours(tours));
  const sirenaDay = sierpeSirenaDayTours(tours);
  const confirmStationDay = sierpeConfirmStationDayTours(tours);
  const packages = sierpePackageTours(tours);
  const sirenaFrom = stationFromPrice(sirenaDay);
  const confirmStationFrom = stationFromPrice(confirmStationDay);
  const packageFrom = stationFromPrice(packages);
  const faq = sierpeFaq();
  const confirmStationDuration = stationDurationSpan(confirmStationDay);
  const categories = [
    sirenaDay.length ? {
      href: '#sirena-tours',
      eyebrow: 'Wildlife watching',
      title: 'Sirena day trips',
      duration: stationDurationSpan(sirenaDay) ?? 'Day trip',
      amount: sirenaFrom,
    } : null,
    confirmStationDay.length ? {
      href: '#san-pedrillo-tours',
      eyebrow: 'Rainforest hiking',
      title: 'San Pedrillo excursion',
      duration: `${confirmStationDuration ?? 'Day trip'} · Confirm station`,
      amount: confirmStationFrom,
    } : null,
    packages.length ? {
      href: '#package-tours',
      eyebrow: 'Extended adventure',
      title: 'Drake Bay & Corcovado',
      duration: packages.every((tour) => /^four days\b/i.test(tour.title)) ? '4-day package' : 'Multi-day',
      amount: packageFrom,
    } : null,
  ].filter((category) => category !== null);
  const groups = [
    { id: 'sirena-tours', title: 'Sirena day trips from Sierpe', intro: 'Travel from Sierpe to Sirena Ranger Station without staying overnight in Drake Bay.', entries: sirenaDay },
    { id: 'san-pedrillo-tours', title: 'Rainforest excursions from Sierpe', intro: 'These day trips list San Pedrillo, but the actual station should be confirmed before booking.', entries: confirmStationDay },
    { id: 'package-tours', title: 'Multi-day packages from Sierpe', intro: 'Combine Corcovado, Drake Bay lodging and a separate Caño Island snorkeling excursion. These packages do not include sleeping at Sirena Ranger Station.', entries: packages },
  ].filter((group) => group.entries.length > 0);

  return (
    <div className="guide-page">
      {!!categories.length && (
        <section className="section" id="experience-categories" aria-labelledby="experience-categories-heading">
          <h2 id="experience-categories-heading" className="visually-hidden">Recommended Sierpe experiences</h2>
          <div className="home-advice-grid home-advice-three">
            {categories.map(({ href, eyebrow, title, duration, amount }) => (
              <a className="home-advice guide-category" href={href} key={href}>
                <p className="eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
                <p>{duration}</p>
                {amount !== null && <p className="station-price"><strong>{formatTripPrice(amount)}</strong></p>}
                <p>Starting price</p>
              </a>
            ))}
          </div>
        </section>
      )}

      <GuideJump items={[
        { href: '#choose-adventure', label: 'Adventures' },
        { href: '#day-tours', label: 'Day tours' },
        { href: '#packages', label: 'Packages' },
        { href: '#getting-there', label: 'Getting there' },
        { href: '#route-options', label: 'Tours' },
        { href: '#sierpe-faq', label: 'FAQ' },
      ]} />

      <section className="section" id="choose-adventure" aria-labelledby="choose-adventure-heading">
        <h2 id="choose-adventure-heading">Choose your Corcovado adventure</h2>
        <div className="home-advice-grid home-advice-three">
          <article className="home-advice">
            <h3>Sirena wildlife day trips</h3>
            <p>Travel from Sierpe to Sirena Ranger Station and explore its wildlife-rich lowland rainforest with a guide.</p>
            <PriceLine amount={sirenaFrom} />
          </article>
          <article className="home-advice">
            <h3>San Pedrillo rainforest excursions</h3>
            <p>Discover tropical forest trails on a guided day trip. Confirm that your selected itinerary visits San Pedrillo before booking.</p>
            <PriceLine amount={confirmStationFrom} />
          </article>
          <article className="home-advice">
            <h3>Multi-day Osa Peninsula packages</h3>
            <p>Combine Corcovado National Park, accommodation in Drake Bay and a separate Caño Island snorkeling excursion.</p>
            <PriceLine amount={packageFrom} />
          </article>
        </div>
      </section>

      <section className="section" id="day-tours" aria-labelledby="day-tours-heading">
        <h2 id="day-tours-heading">Corcovado day tours from Sierpe</h2>
        <div className="guide-panel">
          <p>Explore Corcovado on a full-day excursion combining boat transportation and guided rainforest walks.</p>
        </div>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Experience</th>
                <th scope="col">Duration</th>
                <th scope="col">From</th>
              </tr>
            </thead>
            <tbody>
              {dayTours.map((tour) => (
                <tr key={tour.id}>
                  <th scope="row">{dayTourLabel(tour)}</th>
                  <td>{stationTripDuration(tour) ?? 'Day trip'}</td>
                  <td>{fromPrice(stationFromPrice([tour]))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!!confirmStationDay.length && (
          <div className="guide-note">
            <p>The {fromPrice(confirmStationFrom)} excursion lists San Pedrillo, but the actual station should be confirmed before booking.</p>
          </div>
        )}
        <p className="station-follow"><GuideLink href="/stations/sirena-vs-san-pedrillo">Compare Sirena and San Pedrillo</GuideLink></p>
      </section>

      <section className="section" id="packages" aria-labelledby="packages-heading">
        <h2 id="packages-heading">Multi-day Corcovado packages from Sierpe</h2>
        <div className="guide-panel">
          <p>Extend your adventure with a four-day package combining Drake Bay, Sirena Ranger Station and Caño Island.</p>
          <p>This experience is ideal for travelers who want to combine rainforest wildlife watching with marine adventures and accommodation in Drake Bay.</p>
          <p>The package does not include sleeping at Sirena Ranger Station.</p>
          {packages[0] && <p><strong>{packageDuration(packages[0])} from {fromPrice(packageFrom)} per person.</strong></p>}
          <GuideLink href="/cano-island">Discover Caño Island</GuideLink>
        </div>
      </section>

      <section className="section" id="getting-there" aria-labelledby="getting-there-heading">
        <h2 id="getting-there-heading">How to get to Corcovado from Sierpe</h2>
        <div className="guide-panel">
          <p>Sierpe provides river access toward the Pacific coastline and the Osa Peninsula.</p>
          <p>There are two main ways to organize your trip:</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Direct guided excursion</h3>
            <p>Book a Corcovado tour departing from Sierpe, with onward transportation arranged as part of the itinerary.</p>
          </article>
          <article className="home-advice">
            <h3>Travel via Drake Bay</h3>
            <p>Take a passenger boat to Drake Bay, stay locally and join a separate Corcovado excursion.</p>
          </article>
        </div>
        <div className="guide-note">
          <p>A passenger boat ticket to Drake Bay does not include national park admission or a guided Corcovado tour.</p>
          <p>Confirm your departure dock, parking arrangements, meeting time and expected return before traveling.</p>
        </div>
        <p className="station-follow"><GuideLink href="/from/drake-bay">Explore tours from Drake Bay</GuideLink></p>
      </section>

      {!!tours.length && (
        <section className="section" id="route-options" aria-labelledby="sierpe-tours-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="sierpe-tours-title">Tours departing from Sierpe</h2>
          <p className="section-detail">Compare direct Sirena day trips, rainforest excursions and multi-day packages that start in Sierpe.</p>
          <AffiliateNote />
          {groups.map(({ id, title, intro, entries }, index) => (
            <div className="result-group" id={id} key={id}>
              <h3>{title}</h3>
              <p>{intro}</p>
              <TourCollection entries={entries} titleTag="h4" placement={`sierpe-${index + 1}`} />
            </div>
          ))}
        </section>
      )}

      <section className="section" id="sierpe-faq" aria-labelledby="sierpe-faq-heading">
        <h2 id="sierpe-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="sierpe-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Osa itinerary</p>
            <h2 id="sierpe-plan">Find your ideal Corcovado adventure</h2>
            <p>Whether you’re planning a direct day trip or a longer Osa Peninsula adventure, compare experiences that match your travel plans and budget.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/tours" className="button button-lime">Compare all Corcovado tours <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/plan" className="hero-link">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
