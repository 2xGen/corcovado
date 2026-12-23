import Link from 'next/link';
import { ArrowRight, Binoculars, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideChips } from '@/components/guide-ui';
import { reviewedTours, type Experience } from '@/lib/catalog';
import {
  sanPedrilloDrakeDayTours,
  sanPedrilloExpeditionTours,
  sanPedrilloUvitaDayTours,
  sirenaDayTours,
  sirenaOvernightTours,
  stationFromPrice,
  stationTripDuration,
} from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

function fromPrice(amount: number | null) {
  return amount === null ? 'Check listing' : `From ${formatTripPrice(amount)}`;
}

function tourFacts(entry: Experience, extra: readonly string[] = []) {
  const facts = listingFacts(entry.viatorCode);
  return [
    stationTripDuration(entry) && `Duration: ${stationTripDuration(entry)}`,
    ...extra,
    facts.maxGroup && `Maximum ${facts.maxGroup} guests`,
    facts.parkEntry && 'Park admission included',
    facts.lunch && 'Lunch included',
    facts.difficulty,
    entry.price && `From ${formatTripPrice(entry.price.amount)} per person`,
  ].filter((item): item is string => Boolean(item));
}

const drakeTours = [
  {
    id: 'drake-sirena-day',
    title: 'Sirena wildlife walk from Drake Bay',
    label: 'Best for wildlife watching',
    copy: 'Travel by boat to Sirena and explore the surrounding lowland rainforest with a guide. Take your time looking for wildlife, listening to the forest and discovering the biodiversity of Corcovado.',
    extra: [] as string[],
  },
  {
    id: 'drake-san-pedrillo',
    title: 'San Pedrillo forest hike from Drake Bay',
    label: 'Best for rainforest hiking',
    copy: 'Travel to San Pedrillo and explore tropical forest, varied hiking terrain and the natural landscapes of northern Corcovado.',
    extra: [] as string[],
  },
] as const;

const otherBaseTours = [
  {
    id: 'puerto-sirena-day',
    title: 'Sirena by boat from Puerto Jiménez',
    label: 'Best for travelers staying near Golfo Dulce',
    copy: 'Explore Sirena’s lowland rainforest on a guided day trip without completing the long overland hike into the park.',
    extra: [] as string[],
  },
  {
    id: 'uvita-san-pedrillo',
    title: 'San Pedrillo hike from Uvita',
    label: 'Best for travelers staying on the Costa Ballena',
    copy: 'Travel by boat along the Pacific coastline and explore San Pedrillo’s rainforest trails with a guide.',
    extra: ['Approximately 90 minutes by boat each way', 'Approximately 3–3.5 hours of guided walking'],
  },
] as const;

export function stationCompareFaqCopy(sirenaDrakeDay: number | null, sanPedrilloDrakeDay: number | null) {
  const priceAnswer = sirenaDrakeDay === null || sanPedrilloDrakeDay === null
    ? 'Prices depend on the departure town, operator and inclusions. Compare complete packages rather than starting prices alone.'
    : `Not necessarily. Featured Sirena day tours from Drake Bay start at ${formatTripPrice(sirenaDrakeDay)}, compared with ${formatTripPrice(sanPedrilloDrakeDay)} for a featured San Pedrillo day tour.`;
  return [
    ['Is Sirena or San Pedrillo better?', 'Sirena is generally preferred for wildlife watching, while San Pedrillo is particularly appealing to rainforest hikers. Neither destination is universally better.'],
    ['Which ranger station is best for seeing tapirs?', 'Sirena is particularly popular among travelers hoping to encounter Baird’s tapirs. Sightings are never guaranteed.'],
    ['Which ranger station has more challenging hiking trails?', 'San Pedrillo offers more varied local hiking terrain. However, long-distance approaches to Sirena can also be physically demanding.'],
    ['Which ranger station has waterfalls?', 'San Pedrillo includes waterfall-related trails. Whether a waterfall visit is included depends on the selected itinerary and current conditions.'],
    ['Is Sirena more expensive than San Pedrillo?', priceAnswer],
    ['Which ranger station is closer to Drake Bay?', 'San Pedrillo is geographically closer to Drake Bay. Actual boat travel times depend on the departure point, sea conditions and itinerary.'],
    ['Can you visit both ranger stations in one day?', 'Standard day tours generally focus on one ranger station. A two-day combined expedition is a more practical way to experience both.'],
    ['Can you sleep at both ranger stations?', 'Sirena offers shared ranger-station accommodation. The featured San Pedrillo overnight expeditions use rustic refuge accommodation rather than the same type of station lodging.'],
    ['Which ranger station is best for children?', 'Sirena’s generally flatter local trails may be appealing to families. However, children’s ages, boat access, walking distances and operator requirements should determine the final choice.'],
    ['Which ranger station is best from Uvita?', 'San Pedrillo is the main destination featured in guided Corcovado day trips departing from Uvita.'],
    ['Which ranger station is best from Puerto Jiménez?', 'Sirena is a practical choice, with guided boat-based day trips and overnight tours departing from Puerto Jiménez.'],
    ['Can you see monkeys at both ranger stations?', 'Yes. Corcovado’s rainforest provides habitats for several monkey species. Actual sightings depend on animal behavior and conditions.'],
    ['Can you see whales on the way to San Pedrillo?', 'Selected excursions from Uvita offer seasonal whale-watching opportunities during the boat journey. Sightings are not guaranteed.'],
    ['Do both ranger stations require permits?', 'Both are located within Corcovado National Park, where visitor access is regulated. Confirm admission and authorized guiding arrangements for your selected itinerary.'],
  ] as const;
}

export function StationCompareGuide() {
  const sirenaDay = sirenaDayTours(reviewedTours);
  const sanPedrilloDay = [...sanPedrilloDrakeDayTours(reviewedTours), ...sanPedrilloUvitaDayTours(reviewedTours)];
  const sirenaOvernight = sirenaOvernightTours(reviewedTours);
  const sanPedrilloExpeditions = sanPedrilloExpeditionTours(reviewedTours);
  const sirenaDrakeDay = sirenaDay.filter((tour) => tour.origin === 'drake-bay');
  const sanPedrilloDrakeDay = sanPedrilloDrakeDayTours(reviewedTours);
  const sirenaDrakeOvernight = sirenaOvernight.filter((tour) => tour.origin === 'drake-bay');
  const sanPedrilloDrakeExpedition = sanPedrilloExpeditions.filter((tour) => tour.origin === 'drake-bay' && !tour.stations.includes('sirena'));
  const combined = sanPedrilloExpeditions.filter((tour) => tour.stations.includes('sirena'));
  const puertoSirenaDay = sirenaDay.filter((tour) => tour.origin === 'puerto-jimenez');
  const uvitaSanPedrilloDay = sanPedrilloUvitaDayTours(reviewedTours);
  const sirenaDayFrom = stationFromPrice(sirenaDay);
  const sanPedrilloDayFrom = stationFromPrice(sanPedrilloDay);
  const sirenaOvernightFrom = stationFromPrice(sirenaOvernight);
  const sanPedrilloExpeditionFrom = stationFromPrice(sanPedrilloExpeditions.filter((tour) => !tour.stations.includes('sirena')));
  const combinedFrom = stationFromPrice(combined);
  const drakeSirenaDayFrom = stationFromPrice(sirenaDrakeDay);
  const drakeSanPedrilloDayFrom = stationFromPrice(sanPedrilloDrakeDay);
  const drakeSirenaOvernightFrom = stationFromPrice(sirenaDrakeOvernight);
  const drakeSanPedrilloExpeditionFrom = stationFromPrice(sanPedrilloDrakeExpedition);
  const puertoSirenaDayFrom = stationFromPrice(puertoSirenaDay);
  const uvitaSanPedrilloFrom = stationFromPrice(uvitaSanPedrilloDay);
  const featuredDrake = drakeTours.flatMap((item) => {
    const entry = reviewedTours.find((tour) => tour.id === item.id);
    return entry ? [{ ...item, entry }] : [];
  });
  const featuredOther = otherBaseTours.flatMap((item) => {
    const entry = reviewedTours.find((tour) => tour.id === item.id);
    return entry ? [{ ...item, entry }] : [];
  });
  const combinedTour = reviewedTours.find((tour) => tour.id === 'two-stations-refuge');
  const overnightRows = [
    { label: 'Sirena overnight', id: 'drake-sirena-overnight', focus: 'Wildlife', stations: 'Sirena', lodging: 'Sirena Ranger Station' },
    { label: 'San Pedrillo Wild Expedition', id: 'drake-san-pedrillo-wild-expedition', focus: 'Hiking', stations: 'San Pedrillo', lodging: 'Rustic refuge' },
    { label: 'Combined expedition', id: 'two-stations-refuge', focus: 'Wildlife and hiking', stations: 'Sirena and San Pedrillo', lodging: 'Rustic refuge' },
  ].flatMap((row) => {
    const entry = reviewedTours.find((tour) => tour.id === row.id);
    return entry ? [{ ...row, entry }] : [];
  });
  const faq = stationCompareFaqCopy(drakeSirenaDayFrom, drakeSanPedrilloDayFrom);
  const glance: [string, string, string][] = [
    ['Best for', 'Wildlife watching', 'Rainforest hiking'],
    ['Landscape', 'Lowland forest, rivers and coastline', 'Dense forest, rivers and waterfalls'],
    ['Local trails', 'Generally flatter', 'More varied terrain'],
    ['Wildlife', 'Particularly popular for mammal sightings', 'Diverse rainforest wildlife'],
    ['Hiking difficulty', 'Route dependent, generally gentler local trails', 'Relatively flat to challenging'],
    ['Popular departure towns', 'Drake Bay, Puerto Jiménez and Sierpe', 'Drake Bay and Uvita'],
    ['Day tours from', sirenaDayFrom === null ? 'Check listing' : formatTripPrice(sirenaDayFrom), sanPedrilloDayFrom === null ? 'Check listing' : formatTripPrice(sanPedrilloDayFrom)],
    ['Two-day experiences from', sirenaOvernightFrom === null ? 'Check listing' : formatTripPrice(sirenaOvernightFrom), sanPedrilloExpeditionFrom === null ? 'Check listing' : formatTripPrice(sanPedrilloExpeditionFrom)],
    ['Overnight accommodation', 'Shared ranger-station facilities', 'Rustic refuge on selected tours'],
    ['First-time visitors', 'Excellent wildlife-focused introduction', 'Excellent hiking-focused introduction'],
    ['Experienced hikers', 'Selected long-distance approaches', 'Extended rainforest expeditions'],
    ['Waterfall experiences', 'Not a main attraction', 'Available on selected routes'],
  ];

  return (
    <div className="guide-page">
      <section className="section" aria-labelledby="quick-answer">
        <h2 id="quick-answer">Sirena or San Pedrillo: the quick answer</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Choose Sirena</h3>
            <p>Choose Sirena if your main priority is wildlife watching, particularly if you hope to encounter Baird’s tapirs, monkeys and tropical birds. Its generally flatter local trails and overnight accommodation make it a popular choice for first-time visitors.</p>
          </article>
          <article className="home-advice">
            <h3>Choose San Pedrillo</h3>
            <p>Choose San Pedrillo if you enjoy rainforest hiking, varied terrain, rivers, waterfalls and exploring the forest itself. It is also a practical choice for travelers staying in Uvita and the surrounding Costa Ballena region.</p>
          </article>
        </div>
        <p className="station-follow">If you have two days and enjoy both wildlife watching and hiking, consider a combined Sirena and San Pedrillo expedition.</p>
      </section>

      <section className="section" aria-labelledby="compare-glance">
        <h2 id="compare-glance">Sirena vs San Pedrillo at a glance</h2>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena and San Pedrillo at a glance">
          <table className="station-table station-compare-table">
            <thead><tr><th scope="col">Feature</th><th scope="col">Sirena</th><th scope="col">San Pedrillo</th></tr></thead>
            <tbody>
              {glance.map(([feature, sirena, sanPedrillo]) => (
                <tr key={feature}><th scope="row">{feature}</th><td>{sirena}</td><td>{sanPedrillo}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="station-follow">Prices are indicative starting prices per person in US dollars. Wildlife encounters, trail access and tour availability vary.</p>
        <div className="inline-links">
          <GuideLink href="/stations/sirena">Explore Sirena Ranger Station</GuideLink>
          <GuideLink href="/stations/san-pedrillo">Explore San Pedrillo Ranger Station</GuideLink>
        </div>
      </section>

      <section className="section" id="route-options" aria-labelledby="drake-compare">
        <h2 id="drake-compare">Compare Sirena and San Pedrillo day tours from Drake Bay</h2>
        <p className="section-detail">If you’re staying in Drake Bay, comparing tours from the same departure town is one of the easiest ways to decide which ranger station to visit.</p>
        <AffiliateNote />
        <div className="station-tour-notes">
          {featuredDrake.map(({ id, title, label, copy, extra, entry }) => (
            <article className="home-advice" key={id}>
              <h3>{title}</h3>
              <p><strong>{label}</strong></p>
              <p>{copy}</p>
              {entry.supplier && <p><strong>Operated by {entry.supplier}</strong></p>}
              <ul>{tourFacts(entry, extra).map((fact) => <li key={fact}>{fact}</li>)}</ul>
            </article>
          ))}
        </div>
        <TourCollection
          entries={featuredDrake.map(({ entry }) => entry)}
          placement="compare-drake-day"
          recommendations={Object.fromEntries(featuredDrake.map(({ id, label, copy }) => [id, { label, rationale: copy }]))}
        />
        <p className="small-note">We may earn a commission when you book through Viator at no additional cost to you. Tours are operated by independent providers. Prices and availability vary by travel date.</p>
      </section>

      <section className="section" aria-labelledby="wildlife-compare">
        <p className="eyebrow"><Binoculars size={16} aria-hidden="true" /> Wildlife comparison</p>
        <h2 id="wildlife-compare">Which is better for wildlife: Sirena or San Pedrillo?</h2>
        <p className="section-detail">Both ranger stations provide opportunities to discover Corcovado’s remarkable biodiversity.</p>
        <p className="section-detail">However, Sirena is generally the preferred choice for travelers whose main objective is wildlife watching.</p>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Wildlife at Sirena</h3>
            <p>Sirena’s lowland rainforest and river environments provide habitats for a wide variety of tropical animals.</p>
            <p>Visitors may encounter:</p>
            <GuideChips items={['Baird’s tapirs', 'Squirrel monkeys', 'White-faced capuchins', 'Howler monkeys', 'Spider monkeys', 'Scarlet macaws', 'Coatis', 'Peccaries', 'Anteaters']} />
            <p>The generally flatter local trails make it easier to pause, scan the canopy and spend time observing animals.</p>
            <p>Sirena is particularly appealing to travelers hoping to encounter Baird’s tapirs.</p>
          </article>
          <article className="home-advice">
            <h3>Wildlife at San Pedrillo</h3>
            <p>San Pedrillo also supports diverse rainforest wildlife, including monkeys, tropical birds, reptiles, amphibians and forest mammals.</p>
            <p>Its dense vegetation and varied terrain create a different wildlife-watching experience.</p>
            <p>The attraction of San Pedrillo extends beyond animal encounters. Even on a quieter wildlife day, the forest, rivers and hiking trails provide rewarding natural experiences.</p>
          </article>
        </div>
        <div className="guide-note">
          <p><strong>What about jaguars and pumas?</strong></p>
          <p>Corcovado National Park provides habitat for both jaguars and pumas.</p>
          <p>However, these animals are extremely elusive, and sightings are rare at either ranger station.</p>
          <p>Neither destination guarantees encounters with particular animals.</p>
        </div>
        <div className="guide-note"><p><strong>Our recommendation:</strong> Choose Sirena if wildlife watching is the main reason for your visit. Choose San Pedrillo if you would enjoy the rainforest adventure regardless of how many animals you encounter.</p></div>
      </section>

      <section className="section" aria-labelledby="hiking-compare">
        <p className="eyebrow">Hiking comparison</p>
        <h2 id="hiking-compare">Which ranger station is better for hiking?</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Hiking at Sirena</h3>
            <p>Many of Sirena’s local trails pass through relatively flat lowland rainforest and areas near rivers and the Pacific coastline.</p>
            <p>Guided walks often involve frequent stops to observe wildlife, identify plants and learn about the forest ecosystem.</p>
            <p>This makes Sirena particularly appealing to travelers who prefer a wildlife-focused pace.</p>
            <p>However, mud, uneven surfaces, tropical heat and wet boat landings can still make a visit physically demanding.</p>
            <p>Long-distance hiking approaches from other Corcovado sectors are considerably more challenging than the local station trails.</p>
          </article>
          <article className="home-advice">
            <h3>Hiking at San Pedrillo</h3>
            <p>San Pedrillo offers a greater variety of local hiking terrain.</p>
            <p>The sector includes trails such as:</p>
            <div className="guide-panel">
              <p><strong>Río Pargo Abajo:</strong> Predominantly flat terrain.</p>
              <p><strong>Río Pargo Arriba:</strong> More irregular terrain with moderate slopes.</p>
              <p><strong>La Catarata:</strong> Waterfall-related trails with uneven sections.</p>
            </div>
            <p>Selected extended expeditions continue through remote rainforest toward Los Planes.</p>
            <p>Depending on the itinerary, visitors may encounter muddy trails, stream crossings, exposed roots and more demanding walking conditions.</p>
          </article>
        </div>
        <div className="guide-note"><p><strong>Our recommendation:</strong> Choose San Pedrillo if hiking and exploring rainforest landscapes are central to your travel experience. Choose Sirena if you prefer guided walks focused on observing wildlife.</p></div>
        <GuideLink href="/stations/san-pedrillo#hiking-trails">Discover San Pedrillo’s hiking trails</GuideLink>
      </section>

      <section className="section" aria-labelledby="scenery-compare">
        <h2 id="scenery-compare">Which ranger station has better scenery?</h2>
        <p className="section-detail">Sirena and San Pedrillo showcase different landscapes within Corcovado National Park.</p>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Sirena landscapes</h3>
            <GuideChips items={['Lowland tropical rainforest', 'River margins', 'Pacific coastline', 'Forest clearings', 'Wildlife-rich habitats']} />
          </article>
          <article className="home-advice">
            <h3>San Pedrillo landscapes</h3>
            <GuideChips items={['Dense tropical rainforest', 'Forest streams', 'Waterfall trails', 'Varied jungle terrain', 'Remote coastal landscapes']} />
          </article>
        </div>
        <div className="guide-note">
          <p>San Pedrillo is particularly appealing to travelers who enjoy forest photography, hiking beside rivers and discovering different types of rainforest scenery.</p>
          <p>Sirena is especially attractive to wildlife photographers who want to spend time observing animals in their natural habitats.</p>
          <p>Waterfall visits are not included in every San Pedrillo itinerary.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="access-compare">
        <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Plan your journey</p>
        <h2 id="access-compare">Sirena vs San Pedrillo: which is easier to reach?</h2>
        <p className="section-detail">Your departure town can be just as important as your choice of ranger station.</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Recommended starting points by accommodation">
          <table className="station-table">
            <thead><tr><th scope="col">Where you’re staying</th><th scope="col">Recommended starting point</th></tr></thead>
            <tbody>
              <tr><th scope="row">Drake Bay</th><td>Either Sirena or San Pedrillo</td></tr>
              <tr><th scope="row">Puerto Jiménez</th><td>Sirena</td></tr>
              <tr><th scope="row">Uvita</th><td>San Pedrillo</td></tr>
              <tr><th scope="row">Dominical</th><td>San Pedrillo via Uvita</td></tr>
              <tr><th scope="row">Ojochal</th><td>San Pedrillo via Uvita</td></tr>
              <tr><th scope="row">Sierpe</th><td>Compare direct excursions to your preferred station</td></tr>
              <tr><th scope="row">Elsewhere in Costa Rica</th><td>Choose your Osa Peninsula or Costa Ballena base first</td></tr>
            </tbody>
          </table>
        </div>
        <div className="home-advice-grid" style={{ marginTop: 18 }}>
          <article className="home-advice">
            <h3>From Drake Bay</h3>
            <p>Drake Bay offers convenient access to both Sirena and San Pedrillo through guided boat excursions.</p>
            <p>It is a particularly useful base if you have not yet decided which ranger station to visit or want to combine both destinations.</p>
            <GuideLink href="/from/drake-bay">Compare Corcovado tours from Drake Bay</GuideLink>
          </article>
          <article className="home-advice">
            <h3>From Puerto Jiménez</h3>
            <p>Puerto Jiménez is a practical starting point for boat-based Sirena tours.</p>
            <p>Travelers staying around Golfo Dulce can visit Sirena without relocating to Drake Bay or completing a long-distance jungle trek.</p>
            <GuideLink href="/from/puerto-jimenez">Compare Corcovado tours from Puerto Jiménez</GuideLink>
          </article>
          <article className="home-advice">
            <h3>From Uvita</h3>
            <p>San Pedrillo is the main destination featured in our Corcovado day tours departing from Uvita.</p>
            <p>These excursions are particularly convenient for travelers staying along the Costa Ballena who do not want to change accommodation.</p>
            <GuideLink href="/from/uvita">Compare Corcovado tours from Uvita</GuideLink>
          </article>
          <article className="home-advice">
            <h3>From Sierpe</h3>
            <p>Selected operators offer direct Corcovado excursions from Sierpe.</p>
            <p>Check whether the tour visits Sirena or San Pedrillo directly, rather than requiring a separate passenger boat transfer to Drake Bay.</p>
            <GuideLink href="/from/sierpe">Compare Corcovado tours from Sierpe</GuideLink>
          </article>
        </div>
        <div className="guide-note"><p><strong>Our recommendation:</strong> If your accommodation is already booked, start by comparing tours from your existing base. A more convenient departure may be more valuable than choosing a particular ranger station.</p></div>
      </section>

      <section className="section" aria-labelledby="other-base-compare">
        <h2 id="other-base-compare">Compare day tours from Puerto Jiménez and Uvita</h2>
        <AffiliateNote />
        <div className="station-tour-notes">
          {featuredOther.map(({ id, title, label, copy, extra, entry }) => (
            <article className="home-advice" key={id}>
              <h3>{title}</h3>
              <p><strong>{label}</strong></p>
              <p>{copy}</p>
              {entry.supplier && <p><strong>Operated by {entry.supplier}</strong></p>}
              <ul>{tourFacts(entry, extra).map((fact) => <li key={fact}>{fact}</li>)}</ul>
            </article>
          ))}
        </div>
        <TourCollection
          entries={featuredOther.map(({ entry }) => entry)}
          placement="compare-other-bases"
          recommendations={Object.fromEntries(featuredOther.map(({ id, label, copy }) => [id, { label, rationale: copy }]))}
        />
      </section>

      <section className="section" aria-labelledby="price-compare">
        <h2 id="price-compare">Sirena vs San Pedrillo: which is cheaper?</h2>
        <p className="section-detail">The price difference between the two ranger stations is relatively small when comparing day tours from the same departure town.</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena and San Pedrillo starting prices">
          <table className="station-table">
            <thead><tr><th scope="col">Experience</th><th scope="col">Sirena</th><th scope="col">San Pedrillo</th></tr></thead>
            <tbody>
              <tr><th scope="row">Day tour from Drake Bay</th><td>{fromPrice(drakeSirenaDayFrom)}</td><td>{fromPrice(drakeSanPedrilloDayFrom)}</td></tr>
              <tr><th scope="row">Two-day experience from Drake Bay</th><td>{fromPrice(drakeSirenaOvernightFrom)}</td><td>{fromPrice(drakeSanPedrilloExpeditionFrom)}</td></tr>
              <tr><th scope="row">Day tour from Puerto Jiménez</th><td>{fromPrice(puertoSirenaDayFrom)}</td><td>—</td></tr>
              <tr><th scope="row">Day tour from Uvita</th><td>—</td><td>{fromPrice(uvitaSanPedrilloFrom)}</td></tr>
            </tbody>
          </table>
        </div>
        {combinedFrom !== null && <p className="station-follow">A combined two-day Sirena and San Pedrillo expedition is available from {formatTripPrice(combinedFrom)} per person.</p>}
        <p className="station-follow">Prices depend on the operator, departure point, group size, travel dates and included services.</p>
        <h3 className="station-subhead">What should you compare besides price?</h3>
        <GuideChips items={['National park admission', 'Boat transportation', 'Guiding services', 'Group size', 'Actual time on the trails', 'Meals and refreshments', 'Overnight accommodation', 'Cancellation conditions']} />
        <div className="guide-note"><p>A cheaper tour is not necessarily better value if it offers less time inside the park or excludes important services.</p></div>
        <GuideLink href="/compare">Compare Corcovado tours side by side</GuideLink>
      </section>

      <section className="section" aria-labelledby="overnight-compare">
        <p className="eyebrow">Extend your adventure</p>
        <h2 id="overnight-compare">Sirena vs San Pedrillo overnight tours</h2>
        <p className="section-detail">Both destinations can be included in two-day rainforest adventures, but the overnight experience is different.</p>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Sleeping at Sirena Ranger Station</h3>
            <p>Sirena offers shared accommodation inside Corcovado National Park.</p>
            <p>An overnight visit is particularly appealing to wildlife enthusiasts who want additional guided exploration without returning to their departure town after the first day.</p>
            <p><strong>Best for:</strong></p>
            <GuideChips items={['Wildlife enthusiasts', 'Nature photographers', 'Travelers seeking additional time inside the park', 'Visitors who want to sleep at a ranger station']} />
            {sirenaOvernightFrom !== null && <p><strong>Featured overnight tours from {formatTripPrice(sirenaOvernightFrom)} per person.</strong></p>}
            <GuideLink href="/overnight/sirena">Explore Sirena overnight tours</GuideLink>
          </article>
          <article className="home-advice">
            <h3>San Pedrillo overnight expeditions</h3>
            <p>Selected San Pedrillo expeditions include extended hiking and a night in rustic refuge accommodation.</p>
            <p>These itineraries are generally more focused on hiking through different rainforest landscapes than staying at a ranger station.</p>
            <p><strong>Best for:</strong></p>
            <GuideChips items={['Experienced hikers', 'Active travelers', 'Rainforest enthusiasts', 'Visitors seeking a more physically demanding adventure']} />
            {sanPedrilloExpeditionFrom !== null && <p><strong>Featured two-day expeditions from {formatTripPrice(sanPedrilloExpeditionFrom)} per person.</strong></p>}
            <GuideLink href="/stations/san-pedrillo">Explore San Pedrillo expeditions</GuideLink>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="both-stations">
        <h2 id="both-stations">Can you visit both Sirena and San Pedrillo?</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>Yes. Selected two-day expeditions combine both ranger stations, offering an opportunity to experience different landscapes within Corcovado National Park.</p>
            <p>A featured combined itinerary begins with wildlife-focused exploration around Sirena before continuing by boat to San Pedrillo.</p>
            <p>After spending the night in rustic refuge accommodation, the expedition continues through the rainforest toward Los Planes before returning to Drake Bay.</p>
            <p>The featured combined expedition uses refuge accommodation rather than a bed at Sirena Ranger Station.</p>
          </div>
          <article className="home-advice">
            <h3>This option is particularly attractive if you:</h3>
            <GuideChips items={['Have two days available.', 'Enjoy both wildlife watching and rainforest hiking.', 'Are comfortable with varied and uneven terrain.', 'Want to experience more than one part of Corcovado.', 'Prefer an extended nature adventure over two separate day trips.']} />
          </article>
        </div>
        {combinedTour && (
          <article className="home-advice" style={{ marginTop: 14 }}>
            <h3>Sirena and San Pedrillo two-day expedition</h3>
            {combinedTour.supplier && <p><strong>Operated by {combinedTour.supplier}</strong></p>}
            <GuideChips items={[
              'Departure: Drake Bay',
              'Duration: Two days / one night',
              'Two ranger stations',
              'Wildlife-focused walks',
              'Extended rainforest hiking',
              'Rustic refuge accommodation',
              ...(combinedTour.price ? [`From ${formatTripPrice(combinedTour.price.amount)} per person`] : []),
            ]} />
            <AffiliateNote />
            <TourCollection entries={[combinedTour]} placement="compare-combined" />
          </article>
        )}
      </section>

      {!!overnightRows.length && (
        <section className="section" aria-labelledby="overnight-table">
          <h2 id="overnight-table">Compare overnight Corcovado adventures</h2>
          <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Overnight adventure comparison">
            <table className="station-table station-compare-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {overnightRows.map(({ label }) => <th scope="col" key={label}>{label}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Duration</th>{overnightRows.map(({ label }) => <td key={label}>2 days</td>)}</tr>
                <tr><th scope="row">Departure</th>{overnightRows.map(({ label, entry }) => <td key={label}>{entry.origin === 'drake-bay' ? 'Drake Bay' : entry.origin}</td>)}</tr>
                <tr><th scope="row">Main focus</th>{overnightRows.map(({ label, focus }) => <td key={label}>{focus}</td>)}</tr>
                <tr><th scope="row">Stations visited</th>{overnightRows.map(({ label, stations }) => <td key={label}>{stations}</td>)}</tr>
                <tr><th scope="row">Accommodation</th>{overnightRows.map(({ label, lodging }) => <td key={label}>{lodging}</td>)}</tr>
                <tr><th scope="row">From</th>{overnightRows.map(({ label, entry }) => <td key={label}>{entry.price ? formatTripPrice(entry.price.amount) : 'Check listing'}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <div className="home-advice-grid sirena-choice">
            <article className="home-advice"><h3>Choose Sirena overnight</h3><p>If sleeping inside the national park at the ranger station is important to you.</p></article>
            <article className="home-advice"><h3>Choose the San Pedrillo expedition</h3><p>If you prefer extended rainforest hiking.</p></article>
            <article className="home-advice"><h3>Choose the combined expedition</h3><p>If you want to experience both destinations during the same adventure.</p></article>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="travel-style">
        <p className="eyebrow">Find your perfect match</p>
        <h2 id="travel-style">Which ranger station is best for your travel style?</h2>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>First-time visitors to Corcovado</h3><p><strong>Recommended: Sirena</strong></p><p>Sirena provides an excellent introduction to Corcovado’s wildlife and lowland rainforest.</p><p>A guided day trip is a practical choice if you have limited time and want a classic wildlife-focused experience.</p></article>
          <article className="home-advice"><h3>Wildlife photographers</h3><p><strong>Recommended: Sirena</strong></p><p>The opportunity to explore wildlife-rich habitats at a patient pace makes Sirena particularly appealing to photographers.</p><p>Consider a smaller group, private tour or overnight visit if wildlife photography is a priority.</p></article>
          <article className="home-advice"><h3>Experienced hikers</h3><p><strong>Recommended: San Pedrillo</strong></p><p>Varied terrain, river trails and extended rainforest expeditions make San Pedrillo particularly attractive to active travelers.</p></article>
          <article className="home-advice"><h3>Families with children</h3><p><strong>Recommended: Compare shorter Sirena and San Pedrillo day tours</strong></p><p>Sirena’s generally flatter local trails may appeal to families, but boat landings, heat, walking distances and operator age restrictions should also influence the decision.</p><p>Choose the itinerary that suits the youngest member of your group.</p></article>
          <article className="home-advice"><h3>Couples seeking adventure</h3><p><strong>Recommended: Combined Sirena and San Pedrillo expedition</strong></p><p>A two-day expedition offers a diverse experience combining wildlife, rainforest hiking and rustic overnight accommodation.</p></article>
          <article className="home-advice"><h3>Travelers staying in Uvita</h3><p><strong>Recommended: San Pedrillo</strong></p><p>A direct day trip allows you to experience Corcovado without relocating to the Osa Peninsula.</p></article>
          <article className="home-advice"><h3>Travelers staying in Puerto Jiménez</h3><p><strong>Recommended: Sirena</strong></p><p>Boat excursions provide a convenient alternative to long-distance hiking approaches.</p></article>
          <article className="home-advice"><h3>Travelers on a limited budget</h3><p><strong>Recommended: Compare day tours from your existing base</strong></p><p>The featured Sirena day tours from Drake Bay have a lower starting price, but changing accommodation or arranging additional transportation can outweigh that difference.</p></article>
          <article className="home-advice"><h3>Travelers with two days available</h3><p><strong>Recommended: Sirena overnight or the combined expedition</strong></p><p>Choose Sirena overnight for additional wildlife-focused exploration, or combine both ranger stations for a broader rainforest adventure.</p></article>
        </div>
        <p className="station-follow"><GuideLink href="/plan">Find a tour based on your travel preferences</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="rainy-season">
        <h2 id="rainy-season">Sirena vs San Pedrillo during the rainy season</h2>
        <div className="guide-panel">
          <p>Rainfall affects both ranger stations, particularly trail conditions, river levels and boat access.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>San Pedrillo in wet conditions</h3><p>San Pedrillo’s more varied terrain and river-related trails can become more demanding during wet conditions.</p></article>
          <article className="home-advice"><h3>Sirena in wet conditions</h3><p>Sirena’s local trails may be relatively flat, but muddy surfaces, tropical rainfall and wet boat landings still need to be considered.</p></article>
        </div>
        <div className="guide-note">
          <p>During the wetter months, choose a tour based on current conditions, your fitness level and the operator’s alternative-route and cancellation policies.</p>
          <p>Check official park access arrangements before booking, particularly during periods of heavy rainfall.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="one-day">
        <h2 id="one-day">Which ranger station should you choose if you only have one day?</h2>
        <div className="guide-panel">
          <p>If you only have one day in Corcovado and are staying in Drake Bay, Sirena is our recommendation for a first-time wildlife-focused visit.</p>
          <p>However, San Pedrillo may be the better choice if you prefer hiking, waterfalls and rainforest landscapes.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Staying in Drake Bay?</h3><p>Compare both destinations.</p></article>
          <article className="home-advice"><h3>Staying in Puerto Jiménez?</h3><p>Start with Sirena.</p></article>
          <article className="home-advice"><h3>Staying in Uvita?</h3><p>Start with San Pedrillo.</p></article>
          <article className="home-advice"><h3>Staying in Sierpe?</h3><p>Compare direct excursions.</p></article>
        </div>
        <div className="guide-note"><p>The best Corcovado tour is the one that matches your interests while making the most of your available time.</p></div>
      </section>

      <section className="section" aria-labelledby="compare-faq">
        <h2 id="compare-faq">Frequently asked questions: Sirena vs San Pedrillo</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
        <p className="station-follow"><GuideLink href="/permits-and-guides">Read our Corcovado permits and guides information</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="compare-verdict">
        <h2 id="compare-verdict">Our verdict: Sirena or San Pedrillo?</h2>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Start with Sirena</h3><p>If wildlife watching is your priority and you are visiting Corcovado for the first time, start with Sirena.</p></article>
          <article className="home-advice"><h3>Choose San Pedrillo</h3><p>If you prefer rainforest hiking, varied terrain, rivers and waterfall landscapes, choose San Pedrillo.</p></article>
          <article className="home-advice"><h3>Consider a combined expedition</h3><p>If you have two days available and want to experience both sides of Corcovado, consider a combined expedition.</p></article>
        </div>
        <div className="guide-note"><p>There is no single best ranger station for everyone. Your ideal Corcovado adventure depends on where you’re staying, what you enjoy and how you want to experience the rainforest.</p></div>
        <div className="inline-links">
          <GuideLink href="/stations/sirena">Explore Sirena Ranger Station</GuideLink>
          <GuideLink href="/stations/san-pedrillo">Explore San Pedrillo Ranger Station</GuideLink>
          <GuideLink href="/tours">Compare all Corcovado tours</GuideLink>
        </div>
      </section>

      <section className="section" aria-labelledby="compare-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your rainforest adventure starts here</p>
            <h2 id="compare-plan">Still not sure which Corcovado tour to choose?</h2>
            <p>Tell us where you’re staying, how much time you have, your budget and what you most want to experience.</p>
            <p>Discover suitable ranger stations and compare real guided tours that match your travel preferences.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/plan" className="button button-lime">Find my perfect Corcovado tour <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="compare-about">
        <h2 id="compare-about">About this guide</h2>
        <p className="section-detail">CorcovadoPark.org is an independent travel planning platform. We compare experiences from independent tour operators and may earn a commission through affiliate bookings. We do not operate tours, issue park permits or represent the national park administration.</p>
      </section>
    </div>
  );
}

export function stationCompareFaq() {
  const sirenaDrakeDay = sirenaDayTours(reviewedTours).filter((tour) => tour.origin === 'drake-bay');
  return stationCompareFaqCopy(stationFromPrice(sirenaDrakeDay), stationFromPrice(sanPedrilloDrakeDayTours(reviewedTours)));
}
