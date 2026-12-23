import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { reviewedTours, type Experience } from '@/lib/catalog';
import {
  drakeBayCanoTours,
  drakeBayOvernightTours,
  drakeBayParkTours,
  drakeBaySanPedrilloDayTours,
  drakeBaySirenaDayTours,
  drakeBayTours,
} from '@/lib/from-page';
import { stationDurationSpan, stationFromPrice, stationTripDuration } from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';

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

function tourById(id: string) {
  return reviewedTours.find((tour) => tour.id === id) ?? null;
}

function priceOf(tour: Experience | null) {
  return tour ? stationFromPrice([tour]) : null;
}

export function drakeBayFaq() {
  const dayFrom = stationFromPrice(drakeBayParkTours(reviewedTours).filter((tour) => tour.length === 'day'));
  const overnightFrom = stationFromPrice(drakeBayOvernightTours(reviewedTours));
  const cost = dayFrom === null || overnightFrom === null
    ? 'Prices vary according to destination, operator, group size and inclusions.'
    : `Featured day tours start at ${formatTripPrice(dayFrom)} per person, while two-day overnight adventures start at ${formatTripPrice(overnightFrom)}.`;
  return [
    ['Is Drake Bay a good base for visiting Corcovado?', 'Yes. Drake Bay offers guided excursions to both Sirena and San Pedrillo, overnight expeditions and separate Caño Island snorkeling trips.'],
    ['How much does a Corcovado tour from Drake Bay cost?', cost],
    ['Can you visit Corcovado in one day from Drake Bay?', 'Yes. Guided boat excursions allow you to explore Sirena or San Pedrillo and return to Drake Bay the same day.'],
    ['Should I visit Sirena or San Pedrillo?', 'Choose Sirena for wildlife-focused walks or San Pedrillo for varied rainforest hiking. Both can be combined in selected two-day expeditions.'],
    ['How many days should I spend in Drake Bay?', 'Allow at least two full days if you want to experience both Corcovado and Caño Island. Consider additional time if you plan to stay overnight inside the national park.'],
  ] as const;
}

export function DrakeBayGuide() {
  const tours = drakeBayTours(reviewedTours);
  const parkTours = drakeBayParkTours(reviewedTours);
  const sirenaDay = drakeBaySirenaDayTours(reviewedTours);
  const sanPedrilloDay = drakeBaySanPedrilloDayTours(reviewedTours);
  const overnight = drakeBayOvernightTours(reviewedTours);
  const cano = drakeBayCanoTours(reviewedTours);
  const privateSirena = sirenaDay.filter((tour) => listingFacts(tour.viatorCode).format === 'Private tour');
  const sirenaOvernight = overnight.filter((tour) => tour.nightsInPark > 0 && tour.stations.includes('sirena'));
  const wildExpedition = tourById('drake-san-pedrillo-wild-expedition');
  const combined = tourById('two-stations-refuge');
  const sirenaDayFrom = stationFromPrice(sirenaDay);
  const sanPedrilloDayFrom = stationFromPrice(sanPedrilloDay);
  const overnightFrom = stationFromPrice(overnight);
  const canoFrom = stationFromPrice(cano);
  const privateFrom = stationFromPrice(privateSirena);
  const sirenaOvernightFrom = stationFromPrice(sirenaOvernight);
  const faq = drakeBayFaq();
  const groups = [
    { title: 'Corcovado day trips', intro: 'Compare Sirena wildlife walks and San Pedrillo rainforest hikes departing from Drake Bay.', entries: parkTours.filter((tour) => tour.length === 'day') },
    { title: 'Overnight and multi-day trips', intro: 'Spend two days exploring Corcovado, with a night at Sirena Ranger Station or a rustic forest refuge.', entries: overnight },
    { title: 'Caño Island snorkeling', intro: 'These trips visit a separate marine reserve, not Corcovado National Park.', entries: cano },
  ].filter((group) => group.entries.length > 0);

  return (
    <div className="guide-page">
      <section className="section" id="choose-adventure" aria-labelledby="choose-adventure-heading">
        <h2 id="choose-adventure-heading">Choose your Drake Bay adventure</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Wildlife watching</h3>
            <p>Explore Sirena’s lowland rainforest and look for tapirs, monkeys, scarlet macaws and other tropical wildlife.</p>
            <PriceLine amount={sirenaDayFrom} />
          </article>
          <article className="home-advice">
            <h3>Rainforest hiking</h3>
            <p>Discover San Pedrillo’s forest trails, rivers and varied jungle terrain.</p>
            <PriceLine amount={sanPedrilloDayFrom} />
          </article>
          <article className="home-advice">
            <h3>Overnight adventures</h3>
            <p>Spend two days exploring Corcovado, with accommodation at Sirena Ranger Station or a rustic forest refuge.</p>
            <PriceLine amount={overnightFrom} />
          </article>
          <article className="home-advice">
            <h3>Caño Island snorkeling</h3>
            <p>Discover the underwater world of Caño Island Biological Reserve on a separate marine excursion.</p>
            <PriceLine amount={canoFrom} />
          </article>
        </div>
      </section>

      <section className="section" id="day-tours" aria-labelledby="day-tours-heading">
        <h2 id="day-tours-heading">Corcovado day tours from Drake Bay</h2>
        <div className="guide-panel">
          <p>Choose between a wildlife-focused Sirena excursion and a more adventurous San Pedrillo rainforest hike. Shared and private guided experiences are available.</p>
        </div>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Destination</th>
                <th scope="col">Best for</th>
                <th scope="col">Duration</th>
                <th scope="col">From</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Sirena</th>
                <td>Wildlife watching</td>
                <td>{stationDurationSpan(sirenaDay) ?? 'Check listing'}</td>
                <td>{fromPrice(sirenaDayFrom)}</td>
              </tr>
              <tr>
                <th scope="row">San Pedrillo</th>
                <td>Rainforest hiking</td>
                <td>{stationDurationSpan(sanPedrilloDay) ?? 'Check listing'}</td>
                <td>{fromPrice(sanPedrilloDayFrom)}</td>
              </tr>
              <tr>
                <th scope="row">Private Sirena tour</th>
                <td>Personalized guiding</td>
                <td>{privateSirena[0] ? stationTripDuration(privateSirena[0]) ?? 'Check listing' : 'Check listing'}</td>
                <td>{fromPrice(privateFrom)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="station-follow">Not sure which station to choose?</p>
        <GuideLink href="/stations/sirena-vs-san-pedrillo">Compare Sirena vs San Pedrillo</GuideLink>
      </section>

      <section className="section" id="overnight-tours" aria-labelledby="overnight-tours-heading">
        <h2 id="overnight-tours-heading">Overnight Corcovado tours from Drake Bay</h2>
        <div className="guide-panel">
          <p>Spend more time exploring the rainforest on a two-day expedition.</p>
          <p>Choose a night at Sirena Ranger Station for additional wildlife-focused exploration, a San Pedrillo refuge trek for extended hiking, or a combined expedition visiting both ranger stations.</p>
        </div>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Experience</th>
                <th scope="col">Accommodation</th>
                <th scope="col">From</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Sirena overnight</th>
                <td>Shared station accommodation</td>
                <td>{fromPrice(sirenaOvernightFrom)}</td>
              </tr>
              <tr>
                <th scope="row">San Pedrillo Wild Expedition</th>
                <td>Rustic refuge</td>
                <td>{fromPrice(priceOf(wildExpedition))}</td>
              </tr>
              <tr>
                <th scope="row">Sirena and San Pedrillo</th>
                <td>Rustic refuge</td>
                <td>{fromPrice(priceOf(combined))}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="station-follow"><GuideLink href="/overnight/sirena">Discover Sirena overnight experiences</GuideLink></p>
      </section>

      <section className="section" id="cano-island" aria-labelledby="cano-island-heading">
        <h2 id="cano-island-heading">Caño Island snorkeling tours from Drake Bay</h2>
        <div className="guide-panel">
          <p>Complement your rainforest adventure with a day exploring the Pacific waters around Caño Island.</p>
          <p>Guided snorkeling excursions offer opportunities to discover tropical fish and other marine wildlife.</p>
          <p>Caño Island is a separate biological reserve, not part of Corcovado National Park.</p>
          <GuideLink href="/cano-island">Explore Caño Island</GuideLink>
        </div>
      </section>

      <section className="section" id="planning" aria-labelledby="planning-heading">
        <h2 id="planning-heading">Planning your Corcovado trip from Drake Bay</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Where do tours depart?</h3>
            <p>Many guided excursions depart from the Drake Bay beachfront. Your exact meeting point depends on the operator and the location of your accommodation.</p>
            <p>Confirm whether you need to walk to the meeting beach or arrange a separate pickup from your lodge.</p>
          </article>
          <article className="home-advice">
            <h3>Arriving from Sierpe</h3>
            <p>If you’re traveling to Drake Bay by passenger boat from Sierpe, plan to arrive the day before your Corcovado excursion.</p>
            <p>Passenger boat transfers and national park tours are separate journeys unless specifically included in your package.</p>
            <GuideLink href="/from/sierpe">Explore direct Corcovado tours from Sierpe</GuideLink>
          </article>
          <article className="home-advice">
            <h3>What should you expect?</h3>
            <p>Boat-based excursions may involve wet beach boarding and landings. Bring suitable footwear, waterproof protection for your belongings and comfortable clothing for tropical rainforest conditions.</p>
          </article>
        </div>
      </section>

      {!!tours.length && (
        <section className="section" id="route-options" aria-labelledby="drake-bay-tours-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="drake-bay-tours-title">Tours departing from Drake Bay</h2>
          <p className="section-detail">Compare Sirena wildlife walks, San Pedrillo hikes, overnight expeditions and separate Caño Island snorkeling trips.</p>
          <AffiliateNote />
          {groups.map(({ title, intro, entries }, index) => (
            <div className="result-group" key={title}>
              <h3>{title}</h3>
              <p>{intro}</p>
              <TourCollection entries={entries} titleTag="h4" placement={`drake-bay-${index + 1}`} />
            </div>
          ))}
        </section>
      )}

      <section className="section" id="drake-bay-faq" aria-labelledby="drake-bay-faq-heading">
        <h2 id="drake-bay-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="section" aria-labelledby="drake-bay-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Drake Bay adventure</p>
            <h2 id="drake-bay-plan">Find your perfect Drake Bay adventure</h2>
            <p>Whether you’re looking for a wildlife-focused day trip, a challenging rainforest hike or an immersive overnight expedition, discover the experience that matches your interests, available time and budget.</p>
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
