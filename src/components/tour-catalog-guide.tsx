import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { catalogPrice, catalogPriceRange, type CatalogTour } from '@/lib/catalog-filters';
import { bases, lengths } from '@/lib/planner';
import { durationText, formatTripPrice } from '@/lib/tour-display';
import styles from './tour-catalog.module.css';

const examples = [
  ['drake-sirena-day', 'Sirena wildlife day tour', 'Lowland wildlife trails'],
  ['drake-san-pedrillo', 'San Pedrillo forest hike', 'Rainforest hiking'],
  ['drake-sirena-gitana-private', 'Private Sirena day tour', 'Dedicated private guide'],
  ['puerto-sirena-day', 'Sirena from Puerto Jiménez', 'Wildlife and boat access'],
  ['sierpe-sirena-dreams', 'Sirena from Sierpe', 'River and rainforest'],
  ['uvita-san-pedrillo-costa-ballena', 'San Pedrillo or Campanario from Uvita', 'Coastal rainforest; confirm the route'],
  ['drake-sirena-overnight', 'Sirena overnight', 'Sleeping inside the park'],
  ['drake-san-pedrillo-wild-expedition', 'San Pedrillo expedition', 'An overnight hike with refuge lodging'],
  ['two-stations-refuge', 'Sirena and San Pedrillo', 'Two ranger stations and a refuge night'],
] as const;

const towns = [
  { slug: 'drake-bay', intro: 'A base for Sirena wildlife walks, San Pedrillo hikes and overnight trips. It’s also convenient for a separate Caño Island excursion.' },
  { slug: 'puerto-jimenez', intro: 'Start on the Golfo Dulce side of the peninsula for boat trips to Sirena, including day and overnight options.' },
  { slug: 'sierpe', intro: 'Take a direct park excursion via the river and coast without relocating to Drake Bay. A shuttle to Drake Bay is a separate service.' },
  { slug: 'uvita', intro: 'Start on the southern Pacific coast and reach Corcovado by boat. Most featured park trips from Uvita focus on San Pedrillo.' },
] as const;

const travelers = [
  { title: 'Wildlife enthusiasts', intro: 'Try a Sirena wildlife walk. An overnight at the station gives you more time on lowland trails, but you can’t count on seeing any particular animal.' },
  { title: 'Adventurous hikers', intro: 'Look at San Pedrillo or a two-station expedition. Ask about distances, uneven terrain, fitness requirements and stream crossings.' },
  { title: 'Families', intro: 'Compare shorter walks, small groups and private tours. Check age limits, wet boat boarding and how far children are expected to walk.' },
  { title: 'Couples', intro: 'Consider a night at Sirena if shared bunks suit you, or stay in Drake Bay and pair a rainforest day with a separate Caño Island trip.' },
  { title: 'Nature photographers', intro: 'Choose Sirena for wildlife or San Pedrillo for forest landscapes. Ask smaller groups and private guides how much time you can spend at stops.' },
  { title: 'Budget-conscious travelers', intro: 'Compare the complete cost: your starting town, transportation, park entry and meals. A cheaper tour can cost more if you must change hotels to reach it.' },
  { title: 'Short on time', intro: 'A day excursion from the town where you’re already staying minimizes extra transfers and leaves room for the rest of your Costa Rica itinerary.' },
];

const inclusions = [
  'Round-trip boat transportation or overland transfers',
  'National park admission and an authorized guide',
  'Guided rainforest walks and wildlife viewing',
  'Lunch, refreshments, lodging or extra meals on overnight trips',
];

const faq = [
  ['What is the best Corcovado National Park tour for a first visit?', 'Start with Sirena if you want to look for wildlife on lowland trails. Choose San Pedrillo if the forest hike itself is the priority. Check the boat landing and how much walking is involved.'],
  ['Can you visit Corcovado National Park in one day?', 'Yes. Guided Corcovado day tours leave from Drake Bay, Puerto Jiménez, Sierpe and Uvita. Choose a station and departure town that fit your overall itinerary.'],
  ['Do Corcovado tours include park admission and a guide?', 'Some tours bundle admission and guiding. Check your option before booking. Park reservations are required in advance, and authorized-guide rules should be confirmed for your exact sector and route.'],
  ['Can you stay overnight inside Corcovado National Park?', 'Yes, at Sirena Ranger Station by advance reservation. Overnight tours that use a jungle refuge or accommodation in Drake Bay are different. Confirm where you’ll sleep and which meals are included.'],
  ['Are private and small-group tours available?', 'Yes. Compare options with a private guide or a stated group limit. Ask which parts are private, since a boat transfer can be shared even when the guide is dedicated to your party.'],
  ['Are there tours for families with children?', 'Some guided tours suit families. Ask about minimum ages, walking distances, boarding conditions and pace. Operator rules and access vary by itinerary.'],
  ['Is Caño Island snorkeling part of a Corcovado park tour?', 'No. Caño Island Biological Reserve is a separate protected area and needs its own excursion or an itinerary that explicitly includes both activities.'],
  ['Should I book a Corcovado tour in advance?', 'Book once your dates are firm, especially for Sirena overnights or peak-season trips. Confirm park entry, the route and the booking’s change or cancellation terms.'],
];

function More({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function PriceGuide({ tours }: { tours: readonly CatalogTour[] }) {
  const land = tours.filter(({ category }) => category !== 'nearby');
  const range = catalogPriceRange(land);
  const day = land.filter(({ category }) => category === 'day');
  const overnight = land.filter(({ category }) => category === 'overnight');
  const lodging = [
    { label: 'Sirena station from Drake Bay', entries: overnight.filter(({ nightsInPark, origin }) => nightsInPark > 0 && origin === 'drake-bay') },
    { label: 'Sirena station from Puerto Jiménez', entries: overnight.filter(({ nightsInPark, origin }) => nightsInPark > 0 && origin === 'puerto-jimenez') },
    { label: 'Refuge-based jungle treks', entries: overnight.filter(({ nightsInPark }) => nightsInPark === 0) },
  ];
  const comparisonRows = examples.flatMap(([id, title, highlight]) => {
    const tour = land.find((entry) => entry.id === id);
    return tour ? [{ tour, title, highlight }] : [];
  });
  return (
    <section className={styles.editorial} id="prices" aria-labelledby="prices-title">
      <h2 id="prices-title">Compare Corcovado National Park tours and prices</h2>
      <p>Start with the ranger station, departure town and time you’ll spend on the trails. Then compare the terrain, whether the guide is shared, and where you’ll sleep on an overnight tour.</p>
      {!!comparisonRows.length && <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Tour comparison prices">
        <table className={`${styles.table} ${styles.sampleTable}`}>
          <thead><tr><th scope="col">Experience</th><th scope="col">Duration</th><th scope="col">Main attraction</th><th scope="col">From</th></tr></thead>
          <tbody>{comparisonRows.map(({ tour, title, highlight }) => {
            const amount = catalogPrice(tour.price);
            return <tr key={tour.id}>
              <th scope="row"><Link href={`/compare?tour=${tour.id}#comparison`}>{title}</Link></th>
              <td>{durationText(tour.viator?.duration) ?? lengths[tour.length]}</td><td>{highlight}</td>
              <td>{amount === null ? 'Check listing' : formatTripPrice(amount)}</td>
            </tr>;
          })}</tbody>
        </table>
      </div>}
      <p>Prices are indicative starting prices in USD per person, not park entrance fees or live checkout quotes. Check your date, group size and selected option.</p>
      <More href="/compare">Compare individual tours side by side</More>

      <h3>How much does a Corcovado National Park tour cost?</h3>
      <p>{range ? `Featured park tours list starting prices from ${formatTripPrice(range.min)} to ${formatTripPrice(range.max)} per person. ` : ''}Transportation, guiding, meals, park entry and lodging can all affect the total.</p>
      <div className={styles.columns}>
        <div className={styles.tile}>
          <h3>Corcovado day tour prices</h3>
          <table className={styles.table}>
            <thead><tr><th scope="col">Departure town</th><th scope="col">USD per person</th></tr></thead>
            <tbody>{towns.flatMap(({ slug }) => {
              const rates = catalogPriceRange(day.filter(({ origin }) => origin === slug));
              return rates ? <tr key={slug}><th scope="row">{bases[slug]}</th><td>{rates.min === rates.max ? `From ${formatTripPrice(rates.min)}` : `${formatTripPrice(rates.min)}–${formatTripPrice(rates.max)}`}</td></tr> : [];
            })}</tbody>
          </table>
        </div>
        <div className={styles.tile}>
          <h3>Corcovado overnight tour prices</h3>
          <table className={styles.table}>
            <thead><tr><th scope="col">Where you’ll sleep</th><th scope="col">USD per person</th></tr></thead>
            <tbody>{lodging.map(({ label, entries }) => {
              const rates = catalogPriceRange(entries);
              return rates && <tr key={label}><th scope="row">{label}</th><td>{rates.min === rates.max ? `From ${formatTripPrice(rates.min)}` : `${formatTripPrice(rates.min)}–${formatTripPrice(rates.max)}`}</td></tr>;
            })}</tbody>
          </table>
        </div>
      </div>
      <h3>What is included in a Corcovado tour?</h3>
      <p>Corcovado National Park tour packages vary by operator and booking option. Guided tours may include:</p>
      <ul className={styles.inclusions}>{inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
      <p>Check what your tour includes, especially park entry, transfers and lodging. Those details matter more than the lowest advertised starting price.</p>
    </section>
  );
}

export function TourCatalogGuide({ tours }: { tours: readonly CatalogTour[] }) {
  const from = catalogPriceRange(tours.filter(({ category }) => category !== 'nearby'))?.min;
  return (
    <>
      <PriceGuide tours={tours} />
      <section className={styles.editorial} id="departure-towns" aria-labelledby="catalog-towns">
        <p className="eyebrow">Choose your starting point</p>
        <h2 id="catalog-towns">Corcovado tours by departure town</h2>
        <p>Your departure town affects boat time, which ranger stations are reachable and what the trip costs.</p>
        <div className={styles.advice}>{towns.map(({ slug, intro }) => {
          const local = tours.filter(({ origin }) => origin === slug);
          const day = catalogPriceRange(local.filter(({ category }) => category === 'day'));
          const overnight = catalogPriceRange(local.filter(({ category }) => category === 'overnight'));
          return (
            <div className={styles.tile} key={slug}>
              <h3>Corcovado tours from {bases[slug]}</h3>
              <p>{intro}</p>
              {(day || overnight) && <p><strong>{day && `Day tours from ${formatTripPrice(day.min)}`}{day && overnight && <br />}{overnight && `Overnights from ${formatTripPrice(overnight.min)}`}</strong></p>}
              <More href={`/from/${slug}`}>{`Explore ${bases[slug]} tours`}</More>
            </div>
          );
        })}</div>
        <More href="/from">Compare all Corcovado departure towns</More>
      </section>

      <section className={styles.editorial} id="choose" aria-labelledby="choose-tour">
        <h2 id="choose-tour">Which Corcovado tour is best for you?</h2>
        <p>Match the trip to how you want to spend your time, how far you want to walk and where you’re already staying.</p>
        <div className={styles.advice}>{travelers.map(({ title, intro }) => <div className={styles.tile} key={title}><h3>{title}</h3><p>{intro}</p></div>)}</div>
        <More href="/plan">Find a tour based on your travel preferences</More>
      </section>

      <section className={styles.editorial} aria-labelledby="which-station">
        <h2 id="which-station">Sirena or San Pedrillo: which tour should you choose?</h2>
        <div className={styles.columns}>
          <div className={styles.tile}><h3>Sirena: Lowland wildlife walks</h3><p>Choose Sirena for wildlife-focused walks on generally flatter trails. Visit for the day or book a shared bunk at the ranger station.</p><More href="/stations/sirena">Explore Sirena Ranger Station</More></div>
          <div className={styles.tile}><h3>San Pedrillo: Rugged rainforest hikes</h3><p>Choose San Pedrillo for varied forest terrain. There are guided day tours and selected two-day trips that sleep in refuges. Some itineraries visit both stations.</p><More href="/stations/san-pedrillo">Explore San Pedrillo Ranger Station</More></div>
        </div>
        <More href="/stations/sirena-vs-san-pedrillo">Read the full Sirena vs. San Pedrillo comparison</More>
      </section>

      <section className={styles.editorial} aria-labelledby="tour-format">
        <h2 id="tour-format">Private vs. shared Corcovado tours</h2>
        <div className={styles.columns}>
          <div className={styles.tile}><h3>Shared group tours</h3><p>Share a guide and itinerary with other travelers. Compare the stated group size, pace and time on the trails. Some listings specify a maximum of six guests.</p></div>
          <div className={styles.tile}><h3>Private guided tours</h3><p>Book a guide for your own party. Ask whether the boat is private too, how much the schedule can change, and whether the price is per person or for the group.</p><More href="/tours?type=private#filters">Browse private Corcovado tours</More></div>
        </div>
      </section>

      <section className={styles.editorial} id="faq" aria-labelledby="catalog-faq">
        <h2 id="catalog-faq">Frequently asked questions about Corcovado tours</h2>
        <div className={styles.faq}>
          <details><summary>How much does a Corcovado tour cost?</summary><p>{from === undefined ? 'Check the listings for starting prices.' : `Selected guided park tours start at ${formatTripPrice(from)} per person.`} Compare the advertised price with what it covers, and confirm the current total on Viator.</p></details>
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
        <More href="/permits-and-guides">Check park permits and guide requirements</More>
      </section>

      <section className={`planner-callout ${styles.closing}`} aria-labelledby="catalog-plan">
        <div className="callout-copy"><p className="eyebrow"><Compass size={17} aria-hidden="true" /> Plan your visit</p><h2 id="catalog-plan">Find your perfect Corcovado adventure</h2><p>Tell the trip planner where you’re staying, how much time you have and what you want to see.</p></div>
        <Link href="/plan" className="button button-lime">Find my tour <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
