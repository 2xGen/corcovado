import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, Waves } from 'lucide-react';
import { reviewedTours } from '@/lib/catalog';
import { formatTripPrice, homeTripPrices } from '@/lib/home-prices';
import { images } from '@/lib/images';

const prices = homeTripPrices(reviewedTours);

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

export function ParkIntroduction() {
  const facts = [
    ['Location', 'Osa Peninsula, Puntarenas, Costa Rica'],
    ['Established', '1975'],
    ['Landscape', 'Tropical rainforest, rivers and Pacific coastline'],
    ['Experiences', 'Wildlife watching, guided hiking and overnight stays'],
    ['Departure towns', 'Drake Bay, Puerto Jiménez, Sierpe and Uvita'],
    ['Reservations', 'Required in advance'],
  ];
  return (
    <section className="wrap section home-intro" aria-labelledby="park-intro">
      <div className="home-prose">
        <h2 id="park-intro">Discover one of Costa Rica’s wildest national parks</h2>
        <p>On the remote Osa Peninsula in southwestern Costa Rica, Corcovado National Park protects tropical rainforest, rivers, mangroves and Pacific coastline. Established in 1975, it’s known for its remarkable biodiversity.</p>
        <p>Scarlet macaws fly above the canopy, monkeys move through the trees, and Baird’s tapirs roam the forest floor. Along the coast, dense jungle meets remote beaches.</p>
        <p>Corcovado takes more advance planning than many of Costa Rica’s parks. We help you compare ranger stations, departure towns and guided trips so you can choose a visit that fits your time and interests.</p>
      </div>
      <dl className="home-facts">
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

export function ParkPrices() {
  return (
    <section className="wrap section home-ruled home-split" aria-labelledby="park-prices">
      <div className="home-prose">
        <h2 id="park-prices">How much does it cost to visit Corcovado National Park?</h2>
        <p>Prices depend on where you start, which station you visit and how long you spend in the park. Guided excursions may bundle park admission, transportation, a naturalist guide and meals. Overnight options may also include accommodation inside or near the park.</p>
        <p>Compare group size, time in the park and what’s included before choosing a trip.</p>
        <GuideLink href="/tours">Compare Corcovado tours and prices</GuideLink>
      </div>
      {!!prices.rows.length && <div className="station-table-wrap">
        <table className="home-price-table">
          <caption>Indicative prices from selected listings. These are not official park entrance fees; check your dates and group size before booking.</caption>
          <thead><tr><th scope="col">Experience</th><th scope="col">USD per person</th></tr></thead>
          <tbody>
            {prices.rows.map(({ label, value }) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
          </tbody>
        </table>
      </div>}
    </section>
  );
}

const seasons = [
  {
    title: 'Dry season: mid-December to mid-April',
    copy: 'Generally the easiest time to visit, with less rain and better hiking conditions. Rain is still possible. Book ahead for popular dates, especially during holidays.',
  },
  {
    title: 'Green season: mid-April to mid-December',
    copy: 'Expect lush forest and fuller rivers, but also muddy trails and possible changes to access and transportation. September and October can be especially wet; confirm which sectors are open and leave room for changes.',
  },
];

const journeys = [
  { title: 'By domestic flight', copy: 'Flights from San José to Drake Bay or Puerto Jiménez can save time if your trip is short.' },
  { title: 'By car', copy: 'Drive along the Pacific coast or explore the eastern Osa Peninsula. Check road conditions for your route, especially in the rainy season.' },
  { title: 'By boat', copy: 'Sierpe has passenger boats to Drake Bay. That transfer is separate from the guided boat excursions that go to the park’s ranger stations.' },
  { title: 'With a guided tour', copy: 'Many tours organize transportation from your departure town along with park admission and a guided walk. Confirm exactly what yours includes.' },
];

const itineraries = [
  { title: 'One day', caption: 'A first visit', copy: 'Join a guided day trip to Sirena or San Pedrillo for an introduction to Corcovado and its wildlife.', href: '/tours#day', link: 'Explore Corcovado day tours' },
  { title: 'Two days', caption: 'A night in the rainforest', copy: 'Stay at Sirena Ranger Station or choose a two-day trek with refuge accommodation. Confirm where you’ll sleep before booking.', href: '/overnight/sirena', link: 'Explore Sirena overnight trips' },
  { title: 'Three to four days', caption: 'Rainforest and ocean', copy: 'Base yourself in Drake Bay or Puerto Jiménez. Combine a park visit with coastal walks or a separate snorkeling trip to Caño Island.' },
  { title: 'Five to seven days', caption: 'More of the Osa Peninsula', copy: 'Leave time for remote beaches, local communities and wildlife on land and at sea.', href: '/plan', link: 'Build your Corcovado itinerary' },
];

export function TravelPlanning() {
  return (
    <div className="base-section">
      <div className="wrap home-planning">
        <section aria-labelledby="best-time" className="home-prose">
          <h2 id="best-time">Best time to visit Corcovado National Park</h2>
          <p>Corcovado can be rewarding year-round, but rainfall affects trail conditions, boat transport and access to some parts of the park.</p>
          <div className="home-advice-grid">
            {seasons.map(({ title, copy }) => <div className="home-advice" key={title}><h3>{title}</h3><p>{copy}</p></div>)}
          </div>
        </section>
        <section aria-labelledby="getting-here" className="home-prose">
          <h2 id="getting-here">How to get to Corcovado National Park</h2>
          <p>Most visitors travel to Drake Bay, Puerto Jiménez, Sierpe or Uvita before joining their park excursion.</p>
          <div className="home-advice-grid home-advice-four">
            {journeys.map(({ title, copy }) => <div className="home-advice" key={title}><h3>{title}</h3><p>{copy}</p></div>)}
          </div>
          <GuideLink href="/from">Find the best departure town for your trip</GuideLink>
        </section>
        <section aria-labelledby="trip-lengths" className="home-prose">
          <h2 id="trip-lengths">How many days do you need in Corcovado?</h2>
          <p>A day is enough for one ranger station. Add time if you want to sleep in the rainforest or explore more of the Osa Peninsula.</p>
          <div className="home-advice-grid home-advice-four">
            {itineraries.map(({ title, caption, copy, href, link }) => (
              <div className="home-advice" key={title}>
                <p className="eyebrow">{caption}</p><h3>{title}</h3><p>{copy}</p>
                {href && link && <GuideLink href={href}>{link}</GuideLink>}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function BeyondTheRainforest() {
  const photo = images.cano;
  return (
    <section className="wrap section home-split home-island" aria-labelledby="home-cano">
      <div className="home-prose">
        <p className="eyebrow"><Waves size={16} aria-hidden="true" /> Beyond the rainforest</p>
        <h2 id="home-cano">Combine Corcovado with Caño Island</h2>
        <p>Off the Pacific coast, Caño Island Biological Reserve offers snorkeling and a chance to see tropical marine life when sea conditions allow. Spend one day in Corcovado’s rainforest and another on the water.</p>
        <p>Caño Island is a separate protected area and requires its own excursion.</p>
        <GuideLink href="/cano-island">Explore Caño Island snorkeling tours</GuideLink>
      </div>
      <div className="home-island-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 94vw, 600px" /></div>
    </section>
  );
}

const bookingChecks = [
  'Whether park admission is included',
  'Which ranger station you’ll visit',
  'Where your tour departs',
  'How far and how long you’ll walk',
  'Whether meals and transportation are included',
  'Where you’ll sleep on an overnight trip',
];

const guideAnswer = 'Costa Rica’s tourism board says an authorized guide is mandatory. SINAC’s park page explicitly requires a guide for the La Leona–Sirena and Los Patos–Sirena through-hikes. Because published guidance differs, plan on hiring a guide unless SINAC confirms otherwise for your exact sector and route.';

export function ParkPermits() {
  return (
    <section className="wrap section home-ruled home-split" aria-labelledby="home-permits">
      <div className="home-prose">
        <p className="eyebrow">Plan with confidence</p>
        <h2 id="home-permits">Corcovado National Park permits and guides</h2>
        <p>Park reservations are required in advance. Many popular routes require an authorized guide. Confirm what applies to your sector and itinerary with SINAC. Guided tours often arrange admission, transport and a guide together.</p>
        <p>If you’re staying at Sirena Ranger Station, confirm your bed as well as your park entry.</p>
        <GuideLink href="/permits-and-guides">Read our guide to permits and entrance requirements</GuideLink>
      </div>
      <div className="home-advice home-checklist"><h3>Before booking, confirm</h3><ul>{bookingChecks.map((check) => <li key={check}>{check}</li>)}</ul></div>
    </section>
  );
}

const costAnswer = prices.dayFrom !== null && prices.overnightFrom !== null
  ? `Selected day tours start at ${formatTripPrice(prices.dayFrom)} per person and overnight trips at ${formatTripPrice(prices.overnightFrom)} per person. Prices vary by operator, route, date and what’s included.`
  : 'Prices vary by operator, route, date and what’s included. Check the current prices on the tour listings.';

const questions = [
  ['Where is Corcovado National Park?', 'Corcovado is on the Osa Peninsula in Puntarenas Province, on Costa Rica’s southwestern Pacific coast.'],
  ['Is Corcovado National Park worth visiting?', 'Yes, especially if you’re interested in tropical rainforest, wildlife and remote coastal landscapes. It takes more planning than many other Costa Rican parks.'],
  ['Can you visit Corcovado National Park without a guide?', guideAnswer],
  ['What is the best ranger station in Corcovado?', 'Sirena is a popular choice for wildlife walks. San Pedrillo suits visitors who want a more rugged rainforest hike. Choose based on your interests, walking ability and departure town.'],
  ['Can you visit Corcovado in one day?', 'Yes. Guided day tours depart from Drake Bay, Puerto Jiménez, Sierpe and Uvita. Station options and transfers vary by departure town.'],
  ['Can you sleep inside Corcovado National Park?', 'Yes. Sirena Ranger Station offers shared overnight accommodation by advance reservation. Confirm your bed before you travel.'],
  ['How much does a Corcovado tour cost?', costAnswer],
  ['Is Corcovado suitable for children?', 'Some tours suit families. Ask about minimum ages, boat boarding, walking distance, heat and humidity before booking.'],
  ['What animals can you see in Corcovado?', 'The park is home to tapirs, monkeys, scarlet macaws, anteaters and peccaries. Wild cats also live here, but sightings are rare.'],
  ['What is the best month to visit Corcovado?', 'January, February and March typically fall within the drier part of the year. Late December and early April can also offer favorable conditions.'],
  ['Should I stay in Drake Bay or Puerto Jiménez?', 'Drake Bay is convenient for pairing Corcovado with Caño Island. Puerto Jiménez offers access to the eastern Osa Peninsula and selected overland routes.'],
  ['How far in advance should I book Corcovado?', 'Book once your travel dates are confirmed, particularly for overnight stays and peak-season trips. Park entry and beds are limited.'],
];

export function ParkFaq() {
  return (
    <section className="base-section" aria-labelledby="park-faq">
      <div className="wrap home-prose">
        <h2 id="park-faq">Frequently asked questions about Corcovado National Park</h2>
        <div className="home-faq">
          {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export function HomeClosing() {
  return (
    <>
      <section className="wrap section" aria-labelledby="home-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your rainforest adventure awaits</p>
            <h2 id="home-plan">Plan your perfect Corcovado adventure</h2>
            <p>Whether you’re looking for a tapir in the wild, a night at Sirena or a trip the whole family can enjoy, use your departure town, time, interests and budget to find a suitable tour.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/plan" className="button button-lime">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/tours" className="hero-link">Explore all tours <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="wrap section closing-section home-split" aria-labelledby="home-about">
        <div className="home-prose">
          <h2 id="home-about">About CorcovadoPark.org</h2>
          <p>We’re an independent travel planning site for Corcovado National Park and the Osa Peninsula. We bring together destination guides, tour comparisons and trip planning tools. We’re not affiliated with SINAC or the park administration, and we don’t operate tours or issue park permits.</p>
          <GuideLink href="/about">About CorcovadoPark.org</GuideLink>
        </div>
        <div className="home-advice home-sources">
          <h3>Official visitor information</h3>
          <a className="text-link" href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">SINAC — Corcovado National Park <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href="https://www.visitcostarica.com/where-to-go/protected-areas/corcovado-national-park">Visit Costa Rica — Corcovado National Park <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
