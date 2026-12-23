import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Binoculars, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideChips } from '@/components/guide-ui';
import { WildlifeGallery } from '@/components/wildlife-gallery';
import { reviewedTours, type Experience } from '@/lib/catalog';
import { bases } from '@/lib/planner';
import {
  sirenaDayTours,
  sirenaOvernightTours,
  sirenaTours,
  stationDurationSpan,
  stationFromPrice,
  stationPriceLabel,
  stationPriceSpan,
  stationTripDuration,
} from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

const recommended = [
  {
    id: 'drake-sirena-day',
    title: 'Sirena wildlife day tour from Drake Bay',
    label: 'Best for first-time visitors',
    copy: 'Travel by boat from Drake Bay and explore Sirena’s wildlife-rich lowland rainforest with a guide. Look for tapirs, monkeys, tropical birds and other fascinating rainforest inhabitants while discovering the extraordinary biodiversity of Corcovado.',
  },
  {
    id: 'puerto-sirena-day',
    title: 'Sirena day tour from Puerto Jiménez',
    label: 'Best for visitors staying near Golfo Dulce',
    copy: 'Reach Sirena by boat from Puerto Jiménez and explore the surrounding rainforest without completing a long-distance jungle trek. An excellent option for travelers based on the eastern side of the Osa Peninsula.',
  },
  {
    id: 'drake-sirena-overnight',
    title: 'Sirena overnight adventure',
    label: 'Best for an immersive wildlife experience',
    copy: 'Spend a night inside Corcovado National Park, explore the rainforest over two days and wake up surrounded by the sounds of nature.',
  },
] as const;

const comparisonRows = [
  { id: 'drake-sirena-day', label: 'Sirena wildlife day tour' },
  { id: 'drake-sirena-gitana-private', label: 'Private Sirena day tour' },
  { id: 'puerto-sirena-pacheco-day', label: 'Sirena by boat' },
  { id: 'sierpe-sirena-dreams', label: 'Sirena direct day trip' },
  { id: 'drake-sirena-overnight', label: 'Sirena overnight adventure' },
  { id: 'puerto-sirena-pacheco-overnight', label: 'Sirena overnight adventure' },
  { id: 'two-stations-refuge', label: 'Sirena and San Pedrillo expedition' },
] as const;

const species = [
  { title: 'Baird’s tapir', copy: 'One of Corcovado’s most iconic animals, Baird’s tapir is a large rainforest mammal that feeds on vegetation and can be encountered near forest trails and river margins. Sirena is a popular destination for travelers hoping to see a tapir in the wild.' },
  { title: 'Squirrel monkeys', copy: 'These small, energetic monkeys move through the rainforest canopy in social groups. Watch for movement in the branches and listen for their calls.' },
  { title: 'White-faced capuchins', copy: 'Curious and intelligent, white-faced capuchins spend much of their time searching for food in the forest canopy.' },
  { title: 'Howler monkeys', copy: 'Their distinctive calls can carry through the rainforest, creating one of the most memorable sounds of a visit to Corcovado.' },
  { title: 'Spider monkeys', copy: 'With their long limbs and prehensile tails, spider monkeys are well adapted to moving through the upper forest canopy.' },
  { title: 'Scarlet macaws', copy: 'These spectacular red, yellow and blue parrots are among the most recognizable birds of the Osa Peninsula. Look for them flying above the rainforest or feeding in tropical trees.' },
  { title: 'Northern tamandua', copy: 'This climbing anteater uses its long tongue to feed on ants and termites. Its distinctive appearance makes it a fascinating wildlife encounter.' },
  { title: 'Peccaries and coatis', copy: 'These forest mammals are part of Corcovado’s diverse terrestrial wildlife. A knowledgeable guide can help identify their tracks, feeding areas and movements.' },
  { title: 'Jaguars and pumas', copy: 'Corcovado provides habitat for elusive wild cats, including jaguars and pumas. Encounters are rare, and visitors should not plan their trip around seeing these predators.' },
] as const;

export function sirenaFaq(dayFrom: number | null, overnightFrom: number | null) {
  const dayPrice = dayFrom === null ? 'Prices vary according to departure location, operator and inclusions.' : `Selected guided day tours start at approximately ${formatTripPrice(dayFrom)} per person from Drake Bay. Prices vary according to departure location, operator and inclusions.`;
  const overnightPrice = overnightFrom === null
    ? 'This is the advertised tour package price, not the standalone ranger-station accommodation fee.'
    : `Featured guided overnight packages start at approximately ${formatTripPrice(overnightFrom)} per person. This is the advertised tour package price, not the standalone ranger-station accommodation fee.`;
  return [
    ['Where is Sirena Ranger Station?', 'Sirena Ranger Station is located inside Corcovado National Park on the Osa Peninsula in southwestern Costa Rica, near the Pacific coastline.'],
    ['Is Sirena Ranger Station worth visiting?', 'Yes. Sirena is particularly rewarding for travelers interested in tropical wildlife, lowland rainforest and immersive nature experiences.'],
    ['What is Sirena Ranger Station famous for?', 'Sirena is known for its wildlife-focused guided walks, diverse rainforest habitats and the opportunity to stay overnight inside Corcovado National Park.'],
    ['Can you visit Sirena Ranger Station in one day?', 'Yes. Guided day tours depart from Drake Bay, Puerto Jiménez and Sierpe. Most featured day trips last between seven and ten hours, including transportation.'],
    ['How much does a Sirena day tour cost?', dayPrice],
    ['How much does it cost to sleep at Sirena Ranger Station?', overnightPrice],
    ['Can you visit Sirena without a guide?', 'Guided arrangements are required for popular Sirena visitor routes. Consult current SINAC regulations before planning an independent visit.'],
    ['Can you drive to Sirena Ranger Station?', 'No. Sirena is located inside Corcovado National Park and is reached by boat or designated hiking routes.'],
    ['Is Sirena Ranger Station better than San Pedrillo?', 'Sirena is particularly appealing to wildlife enthusiasts, while San Pedrillo is popular among travelers who enjoy rainforest hiking. The better choice depends on your interests.'],
    ['Are you guaranteed to see tapirs at Sirena?', 'No. Sirena is a popular destination for travelers hoping to see Baird’s tapirs, but wildlife encounters depend on natural animal behavior and cannot be guaranteed.'],
    ['Are there jaguars at Sirena?', 'Corcovado National Park provides habitat for jaguars, but they are extremely elusive and sightings are rare.'],
    ['How difficult are the trails around Sirena?', 'Many local trails are relatively flat, although mud, uneven surfaces, heat and humidity can make walking more demanding. Long-distance approaches to Sirena are substantially more challenging.'],
    ['Is there electricity at Sirena Ranger Station?', 'Sirena is a remote ranger station with basic facilities. Confirm current electricity availability, charging arrangements and other amenities with your overnight tour provider.'],
    ['Can you visit Sirena from Drake Bay?', 'Yes. Drake Bay is a popular departure town for both Sirena day trips and overnight tours.'],
    ['Can you visit Sirena from Puerto Jiménez?', 'Yes. Guided boat excursions depart from Puerto Jiménez for Sirena, including day trips and overnight experiences.'],
    ['How far in advance should I book Sirena?', 'Book as soon as your travel dates are confirmed, particularly for overnight stays and peak-season visits, because park admission and accommodation availability are limited.'],
  ] as const;
}

function tourFacts(entry: Experience) {
  const facts = listingFacts(entry.viatorCode);
  return [
    stationTripDuration(entry) && `Duration: ${stationTripDuration(entry)}`,
    facts.format && (facts.maxGroup ? `${facts.format}, maximum ${facts.maxGroup} guests` : facts.format),
    facts.parkEntry && 'Park entry included',
    facts.lunch && 'Lunch included',
    entry.nightsInPark > 0 && 'Shared ranger-station accommodation',
    entry.price && `From ${formatTripPrice(entry.price.amount)} per person`,
  ].filter((item): item is string => Boolean(item));
}

function PriceLine({ label, amount }: { label: string; amount: number | null }) {
  return amount === null ? null : <p className="station-price"><strong>{label}: From {formatTripPrice(amount)} per person</strong></p>;
}

export function SirenaGuide() {
  const sirena = sirenaTours(reviewedTours);
  const dayTours = sirenaDayTours(reviewedTours);
  const overnightTours = sirenaOvernightTours(reviewedTours);
  const dayFrom = stationFromPrice(dayTours);
  const overnightFrom = stationFromPrice(overnightTours);
  const drakeDay = dayTours.filter((tour) => tour.origin === 'drake-bay');
  const puertoDay = dayTours.filter((tour) => tour.origin === 'puerto-jimenez');
  const sierpeDay = dayTours.filter((tour) => tour.origin === 'sierpe');
  const drakeOvernight = overnightTours.filter((tour) => tour.origin === 'drake-bay');
  const puertoOvernight = overnightTours.filter((tour) => tour.origin === 'puerto-jimenez');
  const privateDrake = drakeDay.filter((tour) => listingFacts(tour.viatorCode).format === 'Private tour');
  const recommendedTours = recommended.flatMap((item) => {
    const entry = reviewedTours.find((tour) => tour.id === item.id);
    return entry ? [{ ...item, entry }] : [];
  });
  const comparison = comparisonRows.flatMap(({ id, label }) => {
    const entry = reviewedTours.find((tour) => tour.id === id);
    return entry ? [{ label, entry }] : [];
  });
  const groups = [
    { title: 'Sirena day tours from Drake Bay', intro: 'Discover Sirena on a guided day trip with boat transportation from Drake Bay.', entries: drakeDay },
    { title: 'Sirena day tours from Puerto Jiménez', intro: 'Explore the rainforest on a boat-based excursion departing from the Golfo Dulce side of the Osa Peninsula.', entries: puertoDay },
    { title: 'Sirena day tours from Sierpe', intro: 'Visit Sirena directly from Sierpe without needing to stay overnight in Drake Bay.', entries: sierpeDay },
    { title: 'Sirena overnight tours', intro: 'Spend a night inside Corcovado National Park and enjoy additional time exploring the rainforest.', entries: overnightTours },
    { title: 'Multi-station and multi-day adventures', intro: 'Combine Sirena with San Pedrillo, extended rainforest hikes or separate experiences elsewhere on the Osa Peninsula.', entries: sirena.filter((tour) => tour.stations.includes('san-pedrillo') || tour.length === 'multi') },
  ].filter((group) => group.entries.length > 0);
  const faq = sirenaFaq(stationFromPrice(drakeDay), overnightFrom);
  const glance = [
    ['Location', 'Corcovado National Park, Osa Peninsula, Costa Rica'],
    ['Best for', 'Wildlife watching and nature photography'],
    ['Landscape', 'Lowland tropical rainforest, rivers and Pacific coastline'],
    ['Access', 'Guided boat excursions and designated hiking routes'],
    ['Accommodation', 'Shared ranger-station facilities'],
    ...(dayFrom !== null ? [['Day tours', `From ${formatTripPrice(dayFrom)} per person`]] : []),
    ...(overnightFrom !== null ? [['Overnight tours', `From ${formatTripPrice(overnightFrom)} per person`]] : []),
    ['Reservations', 'Advance arrangements required'],
  ];

  return (
    <div className="guide-page">
      <section className="section" aria-labelledby="sirena-glance">
        <p className="eyebrow">Sirena at a glance</p>
        <dl className="home-facts sirena-glance" id="sirena-glance">
          {glance.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      {!!recommendedTours.length && (
        <section className="section" aria-labelledby="sirena-recommendations">
          <p className="eyebrow">Our recommendations</p>
          <h2 id="sirena-recommendations">Recommended Sirena Ranger Station tours</h2>
          <p className="section-detail">Whether you’re visiting Corcovado for the first time or planning an extended rainforest adventure, these experiences offer different ways to discover Sirena.</p>
          <AffiliateNote />
          <div className="station-tour-notes">
            {recommendedTours.map(({ id, title, label, copy, entry }) => (
              <article className="home-advice" key={id}>
                <h3>{title}</h3>
                <p><strong>{label}</strong></p>
                <p>{copy}</p>
                {entry.supplier && <p><strong>Operated by {entry.supplier}</strong></p>}
                <ul>{tourFacts(entry).map((fact) => <li key={fact}>{fact}</li>)}</ul>
              </article>
            ))}
          </div>
          <TourCollection
            entries={recommendedTours.map(({ entry }) => entry)}
            placement="sirena-recommended"
            recommendations={Object.fromEntries(recommendedTours.map(({ id, label, copy }) => [id, { label, rationale: copy }]))}
          />
          <p className="station-follow"><a className="text-link" href="#sirena-tours">Compare all Sirena tours <ArrowRight size={17} aria-hidden="true" /></a></p>
          <p className="small-note">We may earn a commission when you book through Viator at no additional cost to you. Tours are operated by independent providers. Prices and availability vary by travel date.</p>
        </section>
      )}

      <section className="section" aria-labelledby="what-is-sirena">
        <h2 id="what-is-sirena">What is Sirena Ranger Station?</h2>
        <div className="guide-panel">
          <p>Sirena Ranger Station, also known as Estación Sirena, is one of the principal visitor destinations within Corcovado National Park on Costa Rica’s Osa Peninsula.</p>
          <p>Surrounded by tropical rainforest and located near the Pacific coast, the station serves as a base for guided wildlife walks, rainforest exploration and overnight visits.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>A wildlife-focused pace</h3><p>Unlike the more rugged hiking experiences available in other parts of Corcovado, Sirena is particularly appealing to travelers who want to take their time observing wildlife.</p></article>
          <article className="home-advice"><h3>Lowland forest, rivers and coast</h3><p>Its surrounding lowland forest, rivers and coastal environments provide habitats for an extraordinary variety of tropical animals.</p></article>
          <article className="home-advice"><h3>Day trips and overnight stays</h3><p>Visitors can explore Sirena on a guided day trip, stay overnight at the station or include it as part of a longer rainforest expedition.</p><p>For many travelers, visiting Sirena is the highlight of their Corcovado adventure.</p></article>
        </div>
      </section>

      <section className="section" aria-labelledby="why-sirena">
        <h2 id="why-sirena">Why visit Sirena Ranger Station?</h2>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Extraordinary wildlife</h3><p>Sirena is particularly popular among travelers hoping to encounter Baird’s tapirs, monkeys, scarlet macaws and other tropical wildlife in their natural habitats.</p><p>Its network of forest trails allows visitors to explore different environments at a pace suited to wildlife observation.</p></article>
          <article className="home-advice"><h3>Immersive rainforest experiences</h3><p>The experience is about more than spotting animals. Discover towering tropical trees, dense vegetation, river margins and the sounds of an active rainforest ecosystem.</p></article>
          <article className="home-advice"><h3>Overnight accommodation inside Corcovado</h3><p>Sirena offers the opportunity to spend a night inside the national park rather than returning to a nearby town after your excursion.</p><p>Staying overnight allows you to experience the forest beyond the schedule of a standard day trip.</p></article>
          <article className="home-advice"><h3>Accessible wildlife-focused trails</h3><p>Many of Sirena’s local trails are relatively flat compared with the more demanding through-hikes elsewhere in Corcovado.</p><p>Boat-based day tours provide an alternative to completing a long-distance trek into the park, although visitors should still be comfortable with walking, tropical heat and potentially wet boat landings.</p></article>
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-wildlife">
        <p className="eyebrow"><Binoculars size={16} aria-hidden="true" /> Wildlife field guide</p>
        <h2 id="sirena-wildlife">Wildlife at Sirena Ranger Station</h2>
        <p className="section-detail">Sirena’s diverse rainforest habitats make it a rewarding destination for wildlife enthusiasts and nature photographers.</p>
        <div className="sirena-species">
          {species.map(({ title, copy }) => <article className="home-advice" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <p className="station-follow">Wildlife sightings are never guaranteed. The season, weather, animal behavior and your guide’s observations all influence what you may encounter.</p>
        <GuideLink href="/tours">Find wildlife-focused Corcovado tours</GuideLink>
      </section>
      <WildlifeGallery variant="sirena" />

      <section className="section" aria-labelledby="sirena-trails">
        <h2 id="sirena-trails">Sirena Ranger Station hiking trails</h2>
        <div className="guide-panel">
          <p>Sirena’s local trail network allows visitors to explore different parts of the surrounding lowland rainforest.</p>
          <p>Guided walks may pass through dense forest, areas of regenerating vegetation and habitats near rivers and the Pacific coastline.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>What are the trails like?</h3>
            <p>Many local trails around Sirena are relatively flat, making them suitable for wildlife-focused walks rather than demanding mountain hikes.</p>
            <p>However, conditions can include:</p>
            <GuideChips items={['Muddy or slippery surfaces', 'Uneven ground and exposed tree roots', 'Tropical heat and high humidity', 'Wet conditions following rainfall', 'Extended periods of walking and standing']} />
            <p>Your guide will determine the appropriate route according to park regulations, current conditions and the selected itinerary.</p>
          </article>
          <article className="home-advice">
            <h3>How difficult is hiking at Sirena?</h3>
            <p>A boat-based Sirena day tour is generally less physically demanding than a long-distance trek from La Leona or Los Patos.</p>
            <p>Nevertheless, visitors should be prepared for several hours outdoors in a tropical rainforest environment.</p>
            <p>The difficulty of reaching Sirena should also be considered separately from the difficulty of walking around the station. Some boat excursions involve beach landings and stepping into shallow water.</p>
          </article>
          <article className="home-advice">
            <h3>Long-distance hikes to Sirena</h3>
            <p>Designated hiking routes from other sectors, including La Leona and Los Patos, offer a more challenging way to reach Sirena when access is permitted.</p>
            <p>These are substantial jungle expeditions rather than extensions of a standard station walk.</p>
            <p>They require appropriate fitness, preparation and guiding arrangements.</p>
          </article>
        </div>
        <p className="station-follow"><GuideLink href="/stations">Explore all Corcovado ranger stations</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="sirena-access">
        <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Plan your journey</p>
        <h2 id="sirena-access">How to get to Sirena Ranger Station</h2>
        <p className="section-detail">Sirena is located inside Corcovado National Park and cannot be reached directly by car.</p>
        <p className="section-detail">Most visitors arrive by boat as part of a guided excursion. More adventurous travelers may reach the station through designated long-distance hiking routes.</p>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Sirena Ranger Station from Drake Bay</h3>
            <p>Drake Bay is a popular starting point for guided Sirena excursions.</p>
            <p>Day tours generally combine a Pacific boat journey, guided wildlife walks and a return transfer to Drake Bay.</p>
            <p>Overnight experiences follow a similar approach but include accommodation at Sirena Ranger Station.</p>
            <PriceLine label="Featured day tours" amount={stationFromPrice(drakeDay)} />
            <PriceLine label="Featured overnight tours" amount={stationFromPrice(drakeOvernight)} />
            <GuideLink href="/from/drake-bay">Explore Sirena tours from Drake Bay</GuideLink>
          </article>
          <article className="home-advice">
            <h3>Sirena Ranger Station from Puerto Jiménez</h3>
            <p>Puerto Jiménez offers boat access to Sirena from the eastern side of the Osa Peninsula.</p>
            <p>This is a convenient option for travelers staying around Golfo Dulce who want to experience Sirena without completing a long-distance overland hike.</p>
            <p>Both day trips and overnight experiences are available.</p>
            <PriceLine label="Featured day tours" amount={stationFromPrice(puertoDay)} />
            <PriceLine label="Featured overnight tours" amount={stationFromPrice(puertoOvernight)} />
            <GuideLink href="/from/puerto-jimenez">Explore Sirena tours from Puerto Jiménez</GuideLink>
          </article>
          <article className="home-advice">
            <h3>Sirena Ranger Station from Sierpe</h3>
            <p>Selected operators offer direct Sirena excursions from Sierpe.</p>
            <p>These experiences may combine river and mangrove scenery with a Pacific boat journey and guided rainforest exploration.</p>
            <p>A direct Sirena tour is different from the regular passenger boat transfer between Sierpe and Drake Bay.</p>
            <PriceLine label="Featured day tours" amount={stationFromPrice(sierpeDay)} />
            <GuideLink href="/from/sierpe">Explore Corcovado tours from Sierpe</GuideLink>
          </article>
          <article className="home-advice">
            <h3>Hiking to Sirena from La Leona or Los Patos</h3>
            <p>Experienced hikers may consider designated overland routes to Sirena through other Corcovado sectors.</p>
            <p>These routes require more preparation than boat-based excursions and may be affected by seasonal conditions or access restrictions.</p>
            <p>Confirm current route availability and guiding requirements before planning a through-hike.</p>
          </article>
        </div>
        <h3 className="station-subhead">Can you visit Sirena from Uvita?</h3>
        <p className="section-detail">Most Corcovado excursions featured on our website that depart from Uvita visit San Pedrillo rather than Sirena.</p>
        <p className="section-detail">If Sirena is your main priority, consider departing from Drake Bay, Puerto Jiménez or Sierpe instead.</p>
        <GuideLink href="/from">Compare Corcovado departure towns</GuideLink>
      </section>

      {!!comparison.length && (
        <section className="section" aria-labelledby="sirena-compare">
          <h2 id="sirena-compare">Compare Sirena Ranger Station tours</h2>
          <p className="section-detail">Choose the experience that matches your available time, departure town and preferred travel style.</p>
          <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena tour comparison">
            <table className="station-table station-compare-table">
              <thead><tr><th scope="col">Experience</th><th scope="col">Departure</th><th scope="col">Duration</th><th scope="col">From</th></tr></thead>
              <tbody>
                {comparison.map(({ label, entry }) => (
                  <tr key={entry.id}>
                    <th scope="row">{label}</th>
                    <td>{bases[entry.origin]}</td>
                    <td>{stationTripDuration(entry) ?? 'Check itinerary'}</td>
                    <td>{entry.price ? formatTripPrice(entry.price.amount) : 'Check listing'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="station-follow">Prices are indicative starting prices per person in US dollars. Actual prices depend on your travel dates, group size, selected operator and booking option.</p>
          <GuideLink href="/compare">Compare individual tours side by side</GuideLink>
        </section>
      )}

      <section className="section" id="sirena-tours" aria-labelledby="sirena-tours-title">
        <h2 id="sirena-tours-title">All Sirena Ranger Station tours</h2>
        <p className="section-detail">Explore guided wildlife walks, private excursions, overnight stays and multi-day adventures visiting Sirena Ranger Station.</p>
        <AffiliateNote />
        {groups.map(({ title, intro, entries }, index) => (
          <div className="result-group" key={title}>
            <h3>{title}</h3>
            <p>{intro}</p>
            <TourCollection entries={entries} titleTag="h4" placement={`sirena-all-${index + 1}`} />
          </div>
        ))}
        <p className="station-follow"><GuideLink href="/tours">Explore all Corcovado National Park tours</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="sirena-sleep">
        <p className="eyebrow">Sleep inside the rainforest</p>
        <h2 id="sirena-sleep">Sirena Ranger Station overnight accommodation</h2>
        <div className="guide-panel">
          <p>Spending a night at Sirena is one of the most immersive ways to experience Corcovado National Park.</p>
          <p>Rather than returning to your accommodation in Drake Bay or Puerto Jiménez in the afternoon, you stay inside the national park and continue exploring with your guide the following day.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>What is the accommodation like?</h3>
            <p>Sirena’s accommodation is designed for visitors exploring the rainforest rather than travelers seeking luxury facilities.</p>
            <p>Expect shared sleeping arrangements and communal facilities in a remote national park setting.</p>
            <p>The main attraction is the location itself: sleeping surrounded by tropical rainforest and waking up ready for another day of exploration.</p>
          </article>
          <article className="home-advice">
            <h3>What does an overnight tour include?</h3>
            <p>Depending on the selected operator, a Sirena overnight package may include:</p>
            <GuideChips items={['Return boat transportation', 'Guided rainforest walks', 'National park admission', 'Shared accommodation at Sirena', 'Meals during your stay']} />
            <p>Review the complete package before booking, particularly whether the ranger-station bed and park admission are included.</p>
            <p>Some two-day Corcovado expeditions use refuge accommodation outside Sirena rather than staying at the station itself.</p>
          </article>
        </div>
        {overnightFrom !== null && <p className="station-follow"><strong>Featured Sirena overnight tours from {formatTripPrice(overnightFrom)} per person.</strong></p>}
        <p className="station-follow"><GuideLink href="/overnight/sirena">Discover Sirena overnight accommodation and tours</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="sirena-day-vs-night">
        <h2 id="sirena-day-vs-night">Sirena day trip vs. overnight stay</h2>
        <p className="section-detail">Is it worth spending a night inside Corcovado, or is a day trip enough?</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Day trip and overnight comparison">
          <table className="station-table">
            <thead><tr><th scope="col">Feature</th><th scope="col">Sirena day trip</th><th scope="col">Sirena overnight</th></tr></thead>
            <tbody>
              <tr><th scope="row">Typical duration</th><td>{stationDurationSpan(dayTours) ?? 'Check itinerary'}</td><td>Two days / one night</td></tr>
              <tr><th scope="row">Starting price</th><td>{dayFrom !== null ? formatTripPrice(dayFrom) : 'Check listing'}</td><td>{overnightFrom !== null ? formatTripPrice(overnightFrom) : 'Check listing'}</td></tr>
              <tr><th scope="row">Wildlife observation</th><td>One day of exploration</td><td>Additional guided exploration</td></tr>
              <tr><th scope="row">Accommodation</th><td>Return to your own lodging</td><td>Shared station facilities</td></tr>
              <tr><th scope="row">Travel style</th><td>Convenient introduction</td><td>Immersive nature adventure</td></tr>
              <tr><th scope="row">Best for</th><td>First-time visitors and limited itineraries</td><td>Wildlife enthusiasts and adventurous travelers</td></tr>
            </tbody>
          </table>
        </div>
        <div className="home-advice-grid sirena-choice">
          <div className="home-advice">
            <h3>Choose a day trip if:</h3>
            <GuideChips items={['You have limited time on the Osa Peninsula.', 'You prefer sleeping in your own hotel or lodge.', 'You want to experience Sirena on a smaller budget.', 'You plan to combine Corcovado with other activities.']} />
          </div>
          <div className="home-advice">
            <h3>Choose an overnight stay if:</h3>
            <GuideChips items={['Wildlife watching is a major reason for your Costa Rica vacation.', 'You want additional time inside the national park.', 'You enjoy immersive nature experiences.', 'You are comfortable with basic shared accommodation.']} />
          </div>
        </div>
        <p className="station-follow">A day trip can provide an excellent introduction to Sirena. An overnight visit is particularly appealing if Corcovado is one of the main highlights of your Costa Rica itinerary.</p>
        <GuideLink href="/overnight/sirena">Compare Sirena overnight experiences</GuideLink>
      </section>

      <section className="section" aria-labelledby="sirena-cost">
        <h2 id="sirena-cost">How much does it cost to visit Sirena Ranger Station?</h2>
        <p className="section-detail">The cost of visiting Sirena depends on your departure location, transportation, group size and the length of your stay.</p>
        <h3>Sirena day tour prices</h3>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena day tour prices">
          <table className="station-table">
            <thead><tr><th scope="col">Departure town</th><th scope="col">Indicative price per person</th></tr></thead>
            <tbody>
              {([['Drake Bay', drakeDay], ['Puerto Jiménez', puertoDay], ['Sierpe', sierpeDay]] as const).flatMap(([town, tours]) => {
                const span = stationPriceSpan(tours);
                return span ? [<tr key={town}><th scope="row">{town}</th><td>{span}</td></tr>] : [];
              })}
            </tbody>
          </table>
        </div>
        <h3 className="station-subhead">Sirena overnight tour prices</h3>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena overnight tour prices">
          <table className="station-table">
            <thead><tr><th scope="col">Departure town</th><th scope="col">Indicative price per person</th></tr></thead>
            <tbody>
              {stationPriceSpan(drakeOvernight) && <tr><th scope="row">Drake Bay</th><td>{stationPriceSpan(drakeOvernight)}</td></tr>}
              {stationFromPrice(puertoOvernight) !== null && <tr><th scope="row">Puerto Jiménez</th><td>{stationPriceLabel(stationFromPrice(puertoOvernight))}</td></tr>}
            </tbody>
          </table>
        </div>
        {!!privateDrake.length && stationFromPrice(privateDrake) !== null && (
          <>
            <h3 className="station-subhead">Private Sirena tours</h3>
            <p className="section-detail">Selected private Sirena experiences from Drake Bay are advertised from approximately {formatTripPrice(stationFromPrice(privateDrake)!)} per person.</p>
            <p className="section-detail">The final cost may depend on the number of travelers and whether transportation is private or shared.</p>
          </>
        )}
        <h3 className="station-subhead">Are entrance fees included?</h3>
        <p className="section-detail">Many guided Sirena tours include national park admission, but this is not universal across all operators and booking options.</p>
        <p className="section-detail">Compare the complete package, including transportation, guiding services, meals and accommodation, rather than choosing solely by the advertised starting price.</p>
        <GuideLink href="/permits-and-guides">Learn about Corcovado entrance fees and permits</GuideLink>
      </section>

      <section className="section" aria-labelledby="sirena-season">
        <h2 id="sirena-season">Best time to visit Sirena Ranger Station</h2>
        <p className="section-detail">Sirena can be a rewarding destination in different seasons, although rainfall, trail conditions and sea conditions influence the visitor experience.</p>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>December to April</h3><p>The generally drier months are popular for visiting Corcovado.</p><p>Travelers can often expect more favorable walking conditions, although tropical rainfall remains possible.</p><p>Advance reservations are particularly important during busy travel periods.</p></article>
          <article className="home-advice"><h3>May to August</h3><p>The green season brings lush vegetation and a different atmosphere to the rainforest.</p><p>Visitors should prepare for rainfall, humidity and potentially muddy trails.</p></article>
          <article className="home-advice"><h3>September to November</h3><p>These months can bring substantial rainfall to the Osa Peninsula.</p><p>Weather-related changes, seasonal restrictions and temporary closures may affect access to Sirena.</p><p>Travelers should confirm current park operations before finalizing their itinerary.</p></article>
          <article className="home-advice"><h3>Best time for wildlife watching</h3><p>Wildlife can be encountered throughout the year when the park is accessible.</p><p>Rather than choosing a season based on guaranteed animal sightings, consider the weather, available tours and how much time you want to spend exploring the forest.</p></article>
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-vs-san-pedrillo">
        <h2 id="sirena-vs-san-pedrillo">Sirena vs. San Pedrillo Ranger Station</h2>
        <p className="section-detail">Both Sirena and San Pedrillo offer memorable Corcovado experiences, but they appeal to different travel styles.</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Sirena and San Pedrillo comparison">
          <table className="station-table">
            <thead><tr><th scope="col">Feature</th><th scope="col">Sirena</th><th scope="col">San Pedrillo</th></tr></thead>
            <tbody>
              <tr><th scope="row">Main attraction</th><td>Wildlife watching</td><td>Rainforest hiking</td></tr>
              <tr><th scope="row">Landscape</th><td>Lowland forest and river margins</td><td>Dense rainforest and rugged terrain</td></tr>
              <tr><th scope="row">Typical walking experience</th><td>Generally flatter trails</td><td>More varied hiking terrain</td></tr>
              <tr><th scope="row">Overnight experience</th><td>Station accommodation</td><td>Selected refuge-based expeditions</td></tr>
              <tr><th scope="row">Ideal for</th><td>Wildlife enthusiasts and first-time visitors</td><td>Active hikers and rainforest lovers</td></tr>
            </tbody>
          </table>
        </div>
        <div className="home-advice-grid sirena-choice">
          <article className="home-advice"><h3>Choose Sirena if</h3><p>Your main goal is observing tropical wildlife and exploring Corcovado at a wildlife-focused pace.</p></article>
          <article className="home-advice"><h3>Choose San Pedrillo if</h3><p>You particularly enjoy hiking and want to experience more varied rainforest terrain.</p></article>
        </div>
        <div className="guide-note"><p>Travelers who want to experience both areas can consider a two-day expedition combining Sirena and San Pedrillo.</p></div>
        <p className="station-follow"><GuideLink href="/stations/sirena-vs-san-pedrillo">Read the complete Sirena vs. San Pedrillo comparison</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="sirena-families">
        <h2 id="sirena-families">Is Sirena Ranger Station suitable for families?</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>Sirena can be a rewarding experience for families with children who enjoy wildlife and outdoor adventures.</p>
            <p>A guided day trip may be more practical than a long-distance jungle trek or overnight expedition, depending on the children’s ages and abilities.</p>
            <p>A private guided tour may offer additional flexibility, subject to park rules and the operator’s arrangements.</p>
            <GuideLink href="/plan">Find a Corcovado tour for your family</GuideLink>
          </div>
          <article className="home-advice">
            <h3>When choosing a family experience, consider:</h3>
            <GuideChips items={['Minimum-age requirements', 'Boat journey and landing conditions', 'Walking distances', 'Tropical heat and humidity', 'Group size and available breaks', 'Access to facilities during the excursion']} />
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-pack">
        <h2 id="sirena-pack">What to bring to Sirena Ranger Station</h2>
        <p className="section-detail">Prepare for a remote tropical rainforest environment, whether you’re visiting for one day or staying overnight.</p>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Clothing and footwear</h3><GuideChips items={['Lightweight, breathable clothing', 'Comfortable walking shoes with good grip', 'Suitable footwear for wet boat landings', 'Rain jacket or lightweight waterproof layer', 'Hat or cap', 'Spare socks']} /></article>
          <article className="home-advice"><h3>Wildlife watching</h3><GuideChips items={['Binoculars', 'Camera', 'Waterproof protection for electronics', 'Spare batteries or a power bank']} /></article>
          <article className="home-advice"><h3>Personal essentials</h3><GuideChips items={['Drinking water', 'Sunscreen', 'Insect repellent', 'Personal medication', 'Small daypack', 'Required identification and booking information']} /></article>
        </div>
        <p className="station-follow">For overnight stays, follow your operator’s packing instructions and current park regulations regarding luggage, food and permitted items.</p>
      </section>

      <section className="section" aria-labelledby="sirena-permits">
        <h2 id="sirena-permits">Sirena Ranger Station reservations, permits and guides</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>Sirena is located within a protected national park, and visitor access is managed through advance arrangements.</p>
            <p>Most travelers visit Sirena through a guided tour that helps organize park admission, transportation and guiding services.</p>
            <p>Overnight visits also require confirmed accommodation at the ranger station.</p>
            <p>Book early if you are traveling during busy holiday periods or have limited flexibility in your itinerary.</p>
            <div className="inline-links">
              <GuideLink href="/permits-and-guides">Read our Corcovado permits and guides information</GuideLink>
              <a className="text-link" href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">SINAC — Corcovado National Park <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <article className="home-advice">
            <h3>Before booking, make sure your arrangements cover:</h3>
            <GuideChips items={['Your intended visit dates', 'Park admission', 'Authorized guiding services', 'Transportation to and from Sirena', 'The selected itinerary', 'Ranger-station accommodation for overnight stays']} />
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-faq">
        <h2 id="sirena-faq">Frequently asked questions about Sirena Ranger Station</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your Corcovado adventure starts here</p>
            <h2 id="sirena-plan">Experience the wild heart of Corcovado</h2>
            <p>Imagine walking through tropical rainforest, listening to howler monkeys in the canopy and discovering wildlife in one of Costa Rica’s most remarkable natural environments.</p>
            <p>Whether you choose a guided day trip, a private wildlife excursion or an overnight adventure, Sirena offers an extraordinary way to experience the Osa Peninsula.</p>
            <p>Find the right tour for your departure town, travel style and budget.</p>
          </div>
          <div className="home-callout-actions">
            <a href="#sirena-tours" className="button button-lime">Explore Sirena tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link href="/plan" className="hero-link">Plan your Corcovado adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sirena-about">
        <h2 id="sirena-about">About this guide</h2>
        <p className="section-detail">CorcovadoPark.org is an independent travel planning platform. We compare experiences from independent tour operators and may earn a commission through affiliate bookings. We do not operate tours, issue park permits or represent the national park administration.</p>
      </section>
    </div>
  );
}

export function sirenaPageFaq() {
  return sirenaFaq(stationFromPrice(sirenaDayTours(reviewedTours).filter((tour) => tour.origin === 'drake-bay')), stationFromPrice(sirenaOvernightTours(reviewedTours)));
}
