import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideJump } from '@/components/guide-ui';
import { guideExperiences, reviewedTours } from '@/lib/catalog';
import {
  puertoJimenezLaLeonaTours,
  puertoJimenezOvernightTours,
  puertoJimenezSirenaDayTours,
  puertoJimenezTours,
} from '@/lib/from-page';
import { stationDurationSpan, stationFromPrice } from '@/lib/station-page';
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
  const reviewed = puertoJimenezTours(reviewedTours);
  const extras = guideExperiences('puerto-jimenez').filter((tour) => !reviewed.some((entry) => entry.id === tour.id));
  return [...reviewed, ...extras];
}

export function puertoJimenezFaq() {
  const tours = catalogTours();
  const sirenaFrom = stationFromPrice(puertoJimenezSirenaDayTours(tours));
  const laLeonaFrom = stationFromPrice(puertoJimenezLaLeonaTours(tours));
  const overnightFrom = stationFromPrice(puertoJimenezOvernightTours(tours));
  const cost = sirenaFrom === null || laLeonaFrom === null || overnightFrom === null
    ? 'Prices vary according to destination, operator, group size and inclusions.'
    : `Featured Sirena day tours start at ${formatTripPrice(sirenaFrom)} per person, La Leona hikes at ${formatTripPrice(laLeonaFrom)} and overnight packages at ${formatTripPrice(overnightFrom)}.`;
  return [
    ['Can you visit Corcovado from Puerto Jiménez in one day?', 'Yes. Guided boat excursions to Sirena and coastal hikes at La Leona are available as day trips.'],
    ['How much does a Corcovado tour from Puerto Jiménez cost?', cost],
    ['Can you reach Sirena without a long hike?', 'Yes. Boat-based excursions from Puerto Jiménez allow visitors to reach Sirena without completing the long overland approach.'],
    ['Is La Leona the same as Sirena?', 'No. They are different sectors of Corcovado National Park. A standard La Leona day hike does not continue through to Sirena.'],
    ['Do I need to arrange park admission separately?', 'This depends on your selected tour. Review the package inclusions and confirm park admission and guiding arrangements before booking.'],
  ] as const;
}

export function PuertoJimenezGuide() {
  const tours = catalogTours();
  const sirenaDay = puertoJimenezSirenaDayTours(tours);
  const laLeona = puertoJimenezLaLeonaTours(tours);
  const overnight = puertoJimenezOvernightTours(tours);
  const sirenaFrom = stationFromPrice(sirenaDay);
  const laLeonaFrom = stationFromPrice(laLeona);
  const overnightFrom = stationFromPrice(overnight);
  const faq = puertoJimenezFaq();
  const categories = [
    {
      href: '#sirena-tours',
      eyebrow: 'Wildlife watching',
      title: 'Sirena by boat',
      duration: stationDurationSpan(sirenaDay) ?? 'Day trip',
      amount: sirenaFrom,
    },
    {
      href: '#la-leona-tours',
      eyebrow: 'Coastal hiking',
      title: 'La Leona via Carate',
      duration: laLeona.every((tour) => tour.length === 'day') ? 'One day' : stationDurationSpan(laLeona) ?? 'Day trip',
      amount: laLeonaFrom,
    },
    {
      href: '#overnight-tour-cards',
      eyebrow: 'Overnight adventure',
      title: 'Sleep at Sirena',
      duration: 'Two days',
      amount: overnightFrom,
    },
  ];
  const groups = [
    { id: 'sirena-tours', title: 'Sirena day tours from Puerto Jiménez', intro: 'Travel by boat to Sirena and explore the wildlife-rich lowland rainforest.', entries: sirenaDay },
    { id: 'la-leona-tours', title: 'La Leona coastal hikes', intro: 'Travel by road to Carate and explore Corcovado’s coastal rainforest on foot. A La Leona day hike does not continue through to Sirena.', entries: laLeona },
    { id: 'overnight-tour-cards', title: 'Sirena overnight tours from Puerto Jiménez', intro: 'Spend a night at Sirena Ranger Station and continue exploring the rainforest the next day.', entries: overnight },
  ].filter((group) => group.entries.length > 0);

  return (
    <div className="guide-page">
      <section className="section" id="experience-categories" aria-labelledby="experience-categories-heading">
        <h2 id="experience-categories-heading" className="visually-hidden">Recommended Puerto Jiménez experiences</h2>
        <div className="home-advice-grid home-advice-three">
          {categories.map(({ href, eyebrow, title, duration, amount }) => (
            <a className="home-advice puerto-category" href={href} key={href}>
              <p className="eyebrow">{eyebrow}</p>
              <h3>{title}</h3>
              <p>{duration}</p>
              {amount !== null && <p className="station-price"><strong>{formatTripPrice(amount)}</strong></p>}
              <p>Starting price</p>
            </a>
          ))}
        </div>
      </section>

      <GuideJump items={[
        { href: '#choose-adventure', label: 'Adventures' },
        { href: '#day-tours', label: 'Day tours' },
        { href: '#overnight-tours', label: 'Overnight' },
        { href: '#getting-there', label: 'Getting there' },
        { href: '#route-options', label: 'Tours' },
        { href: '#puerto-jimenez-faq', label: 'FAQ' },
      ]} />

      <section className="section" id="choose-adventure" aria-labelledby="choose-adventure-heading">
        <h2 id="choose-adventure-heading">Choose your Corcovado adventure</h2>
        <div className="home-advice-grid home-advice-three">
          <article className="home-advice">
            <h3>Sirena wildlife tours</h3>
            <p>Travel by boat to Sirena and explore its wildlife-rich lowland rainforest without completing a long-distance jungle trek.</p>
            <PriceLine amount={sirenaFrom} />
          </article>
          <article className="home-advice">
            <h3>La Leona coastal hikes</h3>
            <p>Travel to Carate by road and explore Corcovado’s coastal forest on foot. An excellent alternative for travelers who prefer hiking to a boat-based excursion.</p>
            <PriceLine amount={laLeonaFrom} />
          </article>
          <article className="home-advice">
            <h3>Sirena overnight adventures</h3>
            <p>Spend a night at Sirena Ranger Station and enjoy additional time exploring the rainforest with your guide.</p>
            <PriceLine amount={overnightFrom} />
          </article>
        </div>
      </section>

      <section className="section" id="day-tours" aria-labelledby="day-tours-heading">
        <h2 id="day-tours-heading">Corcovado day tours from Puerto Jiménez</h2>
        <div className="guide-panel">
          <p>Puerto Jiménez offers two contrasting day-trip experiences: wildlife-focused boat excursions to Sirena and coastal rainforest hikes at La Leona.</p>
        </div>
        <div className="station-table-wrap">
          <table className="station-table">
            <thead>
              <tr>
                <th scope="col">Experience</th>
                <th scope="col">Access</th>
                <th scope="col">Best for</th>
                <th scope="col">From</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Sirena day tour</th>
                <td>Boat</td>
                <td>Wildlife watching</td>
                <td>{fromPrice(sirenaFrom)}</td>
              </tr>
              <tr>
                <th scope="row">La Leona day hike</th>
                <td>Road and walking</td>
                <td>Coastal rainforest hiking</td>
                <td>{fromPrice(laLeonaFrom)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="guide-panel">
          <p>Choose Sirena if wildlife watching is your priority. Choose La Leona if you prefer exploring the coastal rainforest on foot.</p>
          <GuideLink href="/stations/sirena">Discover Sirena Ranger Station</GuideLink>
        </div>
      </section>

      <section className="section" id="overnight-tours" aria-labelledby="overnight-tours-heading">
        <h2 id="overnight-tours-heading">Corcovado overnight tours from Puerto Jiménez</h2>
        <div className="guide-panel">
          <p>Experience Corcovado beyond a standard day trip by spending a night at Sirena Ranger Station.</p>
          <p>Explore the surrounding rainforest over two days, enjoy additional opportunities for wildlife observation and sleep in shared accommodation inside the national park.</p>
          {overnightFrom !== null && <p><strong>Featured overnight tours start at {formatTripPrice(overnightFrom)} per person.</strong></p>}
          <GuideLink href="/overnight/sirena">Discover Sirena overnight experiences</GuideLink>
        </div>
      </section>

      <section className="section" id="getting-there" aria-labelledby="getting-there-heading">
        <h2 id="getting-there-heading">How to get to Corcovado from Puerto Jiménez</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>By boat to Sirena</h3>
            <p>Guided boat excursions depart from Puerto Jiménez and provide access to Sirena’s local rainforest trails.</p>
            <p>Confirm your waterfront meeting point and check-in time with your operator. Beach landings may involve stepping into shallow water.</p>
          </article>
          <article className="home-advice">
            <h3>By road to Carate and La Leona</h3>
            <p>The southern coastal approach involves traveling by road to Carate before continuing on foot toward La Leona.</p>
            <p>A La Leona day hike explores this sector of Corcovado without continuing all the way to Sirena.</p>
            <p>Check whether return transportation between Puerto Jiménez and Carate is included in your tour.</p>
          </article>
        </div>
      </section>

      <section className="section" id="puerto-or-drake" aria-labelledby="puerto-or-drake-heading">
        <h2 id="puerto-or-drake-heading">Puerto Jiménez or Drake Bay?</h2>
        <div className="guide-panel">
          <p>Puerto Jiménez is a practical base for travelers exploring Golfo Dulce and the southern Osa Peninsula.</p>
          <p>Drake Bay offers a wider selection of featured excursions to both Sirena and San Pedrillo, alongside Caño Island snorkeling trips.</p>
          <p>If your accommodation is already booked in Puerto Jiménez, there is no need to relocate simply to experience Sirena.</p>
          <div className="inline-links">
            <GuideLink href="/from/drake-bay">Compare Corcovado tours from Drake Bay</GuideLink>
            <GuideLink href="/from">Explore all Corcovado departure towns</GuideLink>
          </div>
        </div>
      </section>

      {!!tours.length && (
        <section className="section" id="route-options" aria-labelledby="puerto-jimenez-tours-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="puerto-jimenez-tours-title">Tours departing from Puerto Jiménez</h2>
          <p className="section-detail">Compare Sirena boat trips, La Leona coastal hikes and overnight stays at the ranger station.</p>
          <AffiliateNote />
          {groups.map(({ id, title, intro, entries }, index) => (
            <div className="result-group" id={id} key={id}>
              <h3>{title}</h3>
              <p>{intro}</p>
              <TourCollection entries={entries} titleTag="h4" placement={`puerto-jimenez-${index + 1}`} />
            </div>
          ))}
        </section>
      )}

      <section className="section" id="puerto-jimenez-faq" aria-labelledby="puerto-jimenez-faq-heading">
        <h2 id="puerto-jimenez-faq-heading">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}{question.startsWith('Do I need to arrange park admission') && <> <Link href="/permits-and-guides">Learn about Corcovado permits and guides</Link></>}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="puerto-jimenez-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Osa itinerary</p>
            <h2 id="puerto-jimenez-plan">Find your ideal Corcovado adventure</h2>
            <p>From wildlife encounters at Sirena to coastal rainforest hikes at La Leona, discover the experience that fits your Costa Rica itinerary.</p>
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