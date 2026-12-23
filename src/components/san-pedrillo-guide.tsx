import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Binoculars, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideChips } from '@/components/guide-ui';
import { reviewedTours, type Experience } from '@/lib/catalog';
import { bases } from '@/lib/planner';
import {
  sanPedrilloDrakeDayTours,
  sanPedrilloExpeditionTours,
  sanPedrilloUvitaDayTours,
  stationDurationSpan,
  stationFromPrice,
  stationTripDuration,
} from '@/lib/station-page';
import { formatTripPrice } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

const recommended = [
  {
    id: 'uvita-san-pedrillo-marino-ballena',
    title: 'San Pedrillo day tour from Uvita',
    label: 'Best for travelers staying on the Costa Ballena',
    copy: 'Travel along Costa Rica’s Pacific coastline before exploring San Pedrillo’s tropical rainforest with a local guide. An excellent option for travelers who want to experience Corcovado without staying overnight on the Osa Peninsula.',
    extra: ['Approximately 3.5 hours of guided walking'],
  },
  {
    id: 'drake-san-pedrillo-wild-expedition',
    title: 'San Pedrillo Wild Expedition',
    label: 'Best for adventurous hikers',
    copy: 'Spend two days exploring tropical rainforest, navigating varied jungle terrain and experiencing the remote landscapes surrounding San Pedrillo. Stay overnight in rustic refuge accommodation before continuing toward Los Planes the following morning.',
    extra: ['Departure: Drake Bay', 'Rustic refuge accommodation'],
  },
  {
    id: 'two-stations-refuge',
    title: 'Sirena and San Pedrillo expedition',
    label: 'Best for experiencing two sides of Corcovado',
    copy: 'Combine Sirena’s wildlife-focused lowland forest walks with the more adventurous rainforest trails around San Pedrillo. This two-day experience offers a broader introduction to Corcovado’s diverse landscapes.',
    extra: ['Departure: Drake Bay', 'Two ranger stations', 'Overnight refuge accommodation'],
  },
] as const;

const comparisonRows = [
  { id: 'uvita-san-pedrillo-marino-ballena', label: 'San Pedrillo with Marino Ballena Tours' },
  { id: 'uvita-san-pedrillo', label: 'San Pedrillo with Pacific Expeditions' },
  { id: 'uvita-san-pedrillo-ballena-aventura', label: 'San Pedrillo with Ballena Aventura' },
  { id: 'uvita-san-pedrillo-costa-ballena', label: 'San Pedrillo or Campanario' },
  { id: 'uvita-san-pedrillo-bahia-aventuras', label: 'San Pedrillo with Bahía Aventuras' },
  { id: 'drake-san-pedrillo', label: 'San Pedrillo forest hike from Drake Bay' },
  { id: 'drake-san-pedrillo-wild-expedition', label: 'San Pedrillo Wild Expedition' },
  { id: 'two-stations-refuge', label: 'Sirena and San Pedrillo expedition' },
] as const;

const species = [
  { title: 'Monkeys', copy: 'Look into the forest canopy for movement among the branches. Several monkey species inhabit the Osa Peninsula, including howler monkeys, spider monkeys, squirrel monkeys and white-faced capuchins.' },
  { title: 'Scarlet macaws', copy: 'These colorful tropical parrots are among the most recognizable birds of the Osa Peninsula. Listen for their distinctive calls and watch for them flying above the forest canopy.' },
  { title: 'Tropical birds', copy: 'The rainforest provides habitats for numerous bird species. Binoculars and a knowledgeable guide can help visitors discover animals that might otherwise go unnoticed.' },
  { title: 'Reptiles and amphibians', copy: 'The humid forest environment supports diverse reptiles and amphibians, including frogs and lizards. Look carefully at vegetation, forest streams and the forest floor with your guide.' },
  { title: 'Rainforest mammals', copy: 'Coatis, peccaries, anteaters and other mammals inhabit Corcovado’s forests. Larger and more elusive animals can be difficult to observe, even during extended rainforest expeditions.' },
  { title: 'Marine wildlife', copy: 'Boat journeys to San Pedrillo may offer opportunities to observe marine wildlife along Costa Rica’s Pacific coastline. Selected excursions from Uvita include seasonal whale-watching opportunities during the crossing.' },
] as const;

export function sanPedrilloFaq(uvitaFrom: number | null, expeditionFrom: number | null) {
  const uvitaPrice = uvitaFrom === null ? 'Prices vary according to operator, travel date and inclusions.' : `Featured day tours from Uvita start at ${formatTripPrice(uvitaFrom)} per person.`;
  const expeditionPrice = expeditionFrom === null ? 'Prices vary according to itinerary and inclusions.' : `Two-day rainforest expeditions from Drake Bay start at ${formatTripPrice(expeditionFrom)} per person.`;
  return [
    ['Where is San Pedrillo Ranger Station?', 'San Pedrillo is located in the northern part of Corcovado National Park on Costa Rica’s Osa Peninsula, near the Pacific coastline.'],
    ['Is San Pedrillo worth visiting?', 'Yes. San Pedrillo is particularly rewarding for travelers interested in rainforest hiking, tropical vegetation, rivers, waterfalls and adventurous nature experiences.'],
    ['What is San Pedrillo known for?', 'San Pedrillo is known for its tropical rainforest trails, varied hiking terrain, coastal landscapes and waterfall routes.'],
    ['Is San Pedrillo better than Sirena?', 'San Pedrillo is particularly appealing to rainforest hikers, while Sirena is popular among travelers who prioritize wildlife watching. The best destination depends on your interests.'],
    ['Can you visit San Pedrillo from Uvita?', 'Yes. Several operators offer guided day trips from Uvita that combine a Pacific boat journey with rainforest hiking at San Pedrillo.'],
    ['Can you visit San Pedrillo from Drake Bay?', 'Yes. Drake Bay provides access to San Pedrillo and is a departure point for selected rainforest hikes and multi-day expeditions.'],
    ['How much does a San Pedrillo tour cost?', `${uvitaPrice} ${expeditionPrice}`],
    ['How long is the boat ride from Uvita to San Pedrillo?', 'Pacific Expeditions describes a boat journey of approximately 90 minutes each way. Actual travel times depend on the operator, departure point and sea conditions.'],
    ['How difficult are the San Pedrillo hiking trails?', 'Difficulty varies by route. Río Pargo Abajo is predominantly flat, while Río Pargo Arriba and La Catarata feature more irregular terrain. Extended expeditions are generally more demanding.'],
    ['Is there a waterfall at San Pedrillo?', 'Yes. The San Pedrillo sector includes waterfall-related trails. Whether a waterfall visit is included depends on the selected tour and current conditions.'],
    ['Can you swim at San Pedrillo waterfall?', 'Swimming depends on current regulations, water conditions and your guide’s instructions. It should not be assumed to be included in every visit.'],
    ['Can you stay overnight at San Pedrillo?', 'Selected two-day expeditions include overnight accommodation in a rustic refuge. These experiences are different from sleeping at Sirena Ranger Station.'],
    ['Can you visit Sirena and San Pedrillo on the same tour?', 'Yes. Selected two-day expeditions combine both ranger stations, offering wildlife-focused walks at Sirena and more varied hiking around San Pedrillo.'],
    ['Can you see wildlife at San Pedrillo?', 'Yes. San Pedrillo provides habitats for tropical birds, monkeys, reptiles, amphibians and other rainforest animals. Wildlife sightings are never guaranteed.'],
    ['Can you see whales on a San Pedrillo tour?', 'Selected boat excursions from Uvita may include seasonal whale-watching opportunities. Sightings depend on the season, sea conditions and animal behavior.'],
    ['Is Campanario the same as San Pedrillo?', 'No. Campanario is a separate destination. Some operators may offer it as an alternative when San Pedrillo access is unavailable.'],
    ['Do I need a guide to visit San Pedrillo?', 'Guided excursions are the usual way to visit San Pedrillo. Consult current SINAC requirements for your intended route and sector before planning your visit.'],
  ] as const;
}

function tourFacts(entry: Experience, extra: readonly string[] = []) {
  const facts = listingFacts(entry.viatorCode);
  return [
    stationTripDuration(entry) && `Duration: ${stationTripDuration(entry)}`,
    ...extra,
    facts.difficulty,
    facts.maxGroup && `Maximum ${facts.maxGroup} guests`,
    facts.parkEntry && 'Park admission included',
    facts.lunch && 'Lunch included',
    entry.price && `From ${formatTripPrice(entry.price.amount)} per person`,
  ].filter((item): item is string => Boolean(item));
}

function PriceLine({ label, amount }: { label: string; amount: number | null }) {
  return amount === null ? null : <p className="station-price"><strong>{label}: From {formatTripPrice(amount)} per person</strong></p>;
}

function PriceTable({ rows, caption }: { rows: { label: string; entry: Experience }[]; caption: string }) {
  if (!rows.length) return null;
  return (
    <div className="station-table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="station-table">
        <thead><tr><th scope="col">Operator</th><th scope="col">Starting price per person</th></tr></thead>
        <tbody>
          {rows.map(({ label, entry }) => (
            <tr key={entry.id}>
              <th scope="row">{label}</th>
              <td>{entry.price ? formatTripPrice(entry.price.amount) : 'Check listing'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SanPedrilloGuide() {
  const uvitaDay = sanPedrilloUvitaDayTours(reviewedTours);
  const drakeDay = sanPedrilloDrakeDayTours(reviewedTours);
  const expeditions = sanPedrilloExpeditionTours(reviewedTours);
  const wildExpedition = expeditions.filter((tour) => !tour.stations.includes('sirena'));
  const combined = expeditions.filter((tour) => tour.stations.includes('sirena'));
  const uvitaFrom = stationFromPrice(uvitaDay);
  const drakeDayFrom = stationFromPrice(drakeDay);
  const expeditionFrom = stationFromPrice(expeditions);
  const dayTours = [...uvitaDay, ...drakeDay];
  const recommendedTours = recommended.flatMap((item) => {
    const entry = reviewedTours.find((tour) => tour.id === item.id);
    return entry ? [{ ...item, entry }] : [];
  });
  const comparison = comparisonRows.flatMap(({ id, label }) => {
    const entry = reviewedTours.find((tour) => tour.id === id);
    return entry ? [{ label, entry }] : [];
  });
  const uvitaPrices = uvitaDay.flatMap((entry) => {
    const label = comparisonRows.find((row) => row.id === entry.id)?.label ?? entry.supplier ?? entry.title;
    return [{ label, entry }];
  }).sort((a, b) => (a.entry.price?.amount ?? Number.POSITIVE_INFINITY) - (b.entry.price?.amount ?? Number.POSITIVE_INFINITY));
  const expeditionPrices = expeditions.flatMap((entry) => {
    const label = comparisonRows.find((row) => row.id === entry.id)?.label ?? entry.title;
    return [{ label, entry }];
  });
  const groups = [
    { title: 'San Pedrillo day tours from Uvita', intro: 'Experience Corcovado on a guided rainforest excursion without needing to stay overnight on the Osa Peninsula. Choose between different operators, boat journeys, group sizes and hiking itineraries.', entries: uvitaDay },
    { title: 'San Pedrillo rainforest hikes from Drake Bay', intro: 'Drake Bay is a convenient base for a guided San Pedrillo day hike as well as longer rainforest adventures.', entries: drakeDay },
    { title: 'San Pedrillo rainforest expeditions from Drake Bay', intro: 'Spend additional time exploring the rainforest with a two-day hiking adventure. Discover varied terrain, rustic refuge accommodation and extended routes through northern Corcovado.', entries: wildExpedition },
    { title: 'Combined Sirena and San Pedrillo tours', intro: 'Experience both Sirena’s wildlife-focused forest walks and San Pedrillo’s more adventurous hiking landscapes in one extended itinerary.', entries: combined },
  ].filter((group) => group.entries.length > 0);
  const faq = sanPedrilloFaq(uvitaFrom, expeditionFrom);
  const glance = [
    ['Location', 'Northern Corcovado National Park, Osa Peninsula, Costa Rica'],
    ['Best for', 'Rainforest hiking and nature exploration'],
    ['Landscape', 'Tropical forest, rivers, waterfalls and Pacific coastline'],
    ['Access', 'Guided boat excursions and designated hiking routes'],
    ['Departure towns', 'Drake Bay and Uvita'],
    ['Extended adventures', 'Two-day refuge-based rainforest expeditions'],
    ['Hiking difficulty', 'Varies from relatively flat trails to more demanding jungle terrain'],
  ];

  return (
    <div className="guide-page">
      <section className="section" aria-labelledby="san-pedrillo-glance">
        <p className="eyebrow">San Pedrillo at a glance</p>
        <dl className="home-facts sirena-glance" id="san-pedrillo-glance">
          {glance.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      {!!recommendedTours.length && (
        <section className="section" aria-labelledby="san-pedrillo-recommendations">
          <p className="eyebrow">Our recommendations</p>
          <h2 id="san-pedrillo-recommendations">Recommended San Pedrillo tours</h2>
          <p className="section-detail">From guided day trips to immersive two-day expeditions, discover different ways to explore San Pedrillo Ranger Station.</p>
          <AffiliateNote />
          <div className="station-tour-notes">
            {recommendedTours.map(({ id, title, label, copy, extra, entry }) => (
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
            entries={recommendedTours.map(({ entry }) => entry)}
            placement="san-pedrillo-recommended"
            recommendations={Object.fromEntries(recommendedTours.map(({ id, label, copy }) => [id, { label, rationale: copy }]))}
          />
          <p className="station-follow"><a className="text-link" href="#route-options">Compare all San Pedrillo tours <ArrowRight size={17} aria-hidden="true" /></a></p>
          <p className="small-note">We may earn a commission when you book through Viator at no additional cost to you. Experiences are operated by independent local providers.</p>
        </section>
      )}

      <section className="section" aria-labelledby="what-is-san-pedrillo">
        <h2 id="what-is-san-pedrillo">What is San Pedrillo Ranger Station?</h2>
        <div className="guide-panel">
          <p>San Pedrillo Ranger Station, also known as Estación San Pedrillo, is a visitor sector in the northern part of Corcovado National Park on Costa Rica’s Osa Peninsula.</p>
          <p>Surrounded by tropical rainforest and located near the Pacific coastline, San Pedrillo provides access to forest trails, rivers and waterfall routes.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Explore the rainforest itself</h3><p>While Sirena Ranger Station is particularly popular for wildlife-focused walks, San Pedrillo appeals to travelers who want to explore the rainforest itself.</p></article>
          <article className="home-advice"><h3>Varied terrain and remote landscapes</h3><p>Its varied terrain, dense vegetation and remote landscapes make it an attractive destination for hikers, nature enthusiasts and adventurous travelers.</p></article>
          <article className="home-advice"><h3>Day tours and longer expeditions</h3><p>San Pedrillo can be visited on a guided day tour or as part of a longer rainforest expedition.</p></article>
        </div>
      </section>

      <section className="section" aria-labelledby="why-san-pedrillo">
        <h2 id="why-san-pedrillo">Why visit San Pedrillo Ranger Station?</h2>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Immerse yourself in tropical rainforest</h3><p>San Pedrillo offers an opportunity to explore dense tropical vegetation, towering trees, forest streams and the intricate ecosystems of the Osa Peninsula.</p><p>Rather than focusing exclusively on animal sightings, the experience encourages visitors to discover the rainforest as a whole.</p></article>
          <article className="home-advice"><h3>Explore rivers and waterfall trails</h3><p>The San Pedrillo sector includes trails associated with the Río Pargo and waterfall routes.</p><p>Depending on the selected itinerary and current conditions, visitors may explore forest streams and waterfall landscapes during their guided walk.</p></article>
          <article className="home-advice"><h3>Discover tropical wildlife</h3><p>Although Sirena is particularly popular for wildlife-focused excursions, San Pedrillo also provides habitats for monkeys, tropical birds, reptiles, amphibians and other rainforest animals.</p><p>A knowledgeable guide can help identify wildlife and explain the relationships between plants, animals and the surrounding ecosystem.</p></article>
          <article className="home-advice"><h3>Experience a more adventurous side of Corcovado</h3><p>San Pedrillo’s varied terrain makes it particularly appealing to travelers who enjoy hiking.</p><p>Some routes are relatively manageable, while others involve uneven ground, slopes and stream crossings.</p></article>
          <article className="home-advice"><h3>Visit Corcovado directly from Uvita</h3><p>San Pedrillo is a practical option for travelers staying in Uvita, Dominical, Ojochal and the surrounding Costa Ballena region.</p><p>Guided boat excursions make it possible to experience Corcovado on a day trip without relocating to Drake Bay or Puerto Jiménez.</p></article>
        </div>
      </section>

      <section className="section" id="hiking-trails" aria-labelledby="san-pedrillo-trails">
        <p className="eyebrow">Explore the rainforest</p>
        <h2 id="san-pedrillo-trails">San Pedrillo hiking trails</h2>
        <div className="guide-panel">
          <p>San Pedrillo offers different walking routes through tropical rainforest, river environments and coastal landscapes.</p>
          <p>The trails included in your visit depend on your guide, selected tour, park regulations and current conditions.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Río Pargo Abajo Trail</h3>
            <p>Río Pargo Abajo is described by SINAC as a predominantly flat trail.</p>
            <p>It offers an opportunity to explore the forest at a more relaxed pace while observing vegetation, birds and other wildlife.</p>
            <p><strong>Best for:</strong> Travelers who prefer a less demanding rainforest walk.</p>
          </article>
          <article className="home-advice">
            <h3>Río Pargo Arriba Trail</h3>
            <p>Río Pargo Arriba features more irregular terrain and moderate slopes.</p>
            <p>It may appeal to visitors who enjoy a more physically engaging walk through tropical forest.</p>
            <p><strong>Best for:</strong> Active travelers interested in varied rainforest terrain.</p>
          </article>
          <article className="home-advice">
            <h3>La Catarata Trail</h3>
            <p>La Catarata is associated with San Pedrillo’s waterfall route and includes uneven sections.</p>
            <p>The trail offers a different perspective of the rainforest, combining tropical vegetation with the area’s river and waterfall landscapes.</p>
            <p><strong>Best for:</strong> Travelers interested in rainforest scenery and waterfall experiences.</p>
            <p>Waterfall access depends on current conditions and the selected itinerary.</p>
          </article>
          <article className="home-advice">
            <h3>Extended rainforest routes</h3>
            <p>Selected multi-day expeditions continue beyond the shorter station trails toward other areas, including Los Planes.</p>
            <p>These routes are more demanding and are best suited to travelers who are comfortable with extended hiking in tropical conditions.</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-difficulty">
        <h2 id="san-pedrillo-difficulty">How difficult is hiking at San Pedrillo?</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>San Pedrillo offers a mixture of walking conditions rather than a single level of hiking difficulty.</p>
            <p>Some local trails are relatively flat, while others involve slopes, uneven terrain and potentially muddy surfaces.</p>
            <p>Day tours from Uvita typically include several hours of guided walking, while two-day expeditions involve more extensive hiking.</p>
            <p>Your guide and tour operator can help determine whether the selected route matches your fitness level and hiking experience.</p>
          </div>
          <article className="home-advice">
            <h3>Visitors should be prepared for:</h3>
            <GuideChips items={['Tropical heat and humidity', 'Uneven forest trails', 'Exposed tree roots', 'Mud and slippery surfaces', 'Potential stream crossings', 'Wet boat landings', 'Several hours of outdoor activity']} />
          </article>
        </div>
      </section>

      <section className="section" id="san-pedrillo-waterfall" aria-labelledby="san-pedrillo-waterfall-title">
        <h2 id="san-pedrillo-waterfall-title">San Pedrillo waterfall</h2>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>Waterfall landscapes</h3>
            <p>The waterfall landscapes around San Pedrillo are among the attractions that distinguish this sector from the more wildlife-focused experience at Sirena.</p>
            <p>Exploring the forest toward a waterfall offers an opportunity to discover streams, tropical vegetation and the changing terrain of the northern Corcovado rainforest.</p>
            <p>Some guided itineraries include a waterfall visit, while others focus on different trails.</p>
          </article>
          <article className="home-advice">
            <h3>Can you swim at San Pedrillo waterfall?</h3>
            <p>Swimming should not be assumed to be part of every waterfall visit.</p>
            <p>Access and permission to enter the water depend on current park regulations, water levels, weather conditions and your guide’s instructions.</p>
            <p>If visiting a waterfall is a priority, choose an itinerary that specifically includes the relevant trail.</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-wildlife">
        <p className="eyebrow"><Binoculars size={16} aria-hidden="true" /> Wildlife field guide</p>
        <h2 id="san-pedrillo-wildlife">Wildlife at San Pedrillo Ranger Station</h2>
        <p className="section-detail">San Pedrillo’s tropical rainforest provides habitats for a wide variety of animals.</p>
        <p className="section-detail">While wildlife encounters are unpredictable, visitors can enjoy discovering the biodiversity of Corcovado throughout their guided hike.</p>
        <div className="sirena-species">
          {species.map(({ title, copy }) => <article className="home-advice" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <p className="station-follow">Wildlife sightings are never guaranteed, whether on land or at sea.</p>
        <GuideLink href="/tours">Explore Corcovado wildlife tours</GuideLink>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-access">
        <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Plan your journey</p>
        <h2 id="san-pedrillo-access">How to get to San Pedrillo Ranger Station</h2>
        <p className="section-detail">San Pedrillo is located in northern Corcovado National Park and is commonly visited by boat as part of a guided excursion.</p>
        <p className="section-detail">The most convenient departure town depends on where you are staying and how much time you want to spend exploring the rainforest.</p>
        <div className="home-advice-grid">
          <article className="home-advice">
            <h3>San Pedrillo from Uvita</h3>
            <p>Uvita is a popular departure point for guided day trips to San Pedrillo.</p>
            <p>These excursions typically begin near Marino Ballena National Park before continuing along the Pacific coastline toward Corcovado.</p>
            <p>Depending on the operator, a day trip may include:</p>
            <GuideChips items={['Return boat transportation', 'Guided rainforest hiking', 'National park admission', 'Lunch and refreshments', 'Seasonal marine wildlife observation']} />
            <p>Selected operators advertise approximately three to three and a half hours of guided rainforest walking.</p>
            <PriceLine label="Featured day tours" amount={uvitaFrom} />
            <GuideLink href="/from/uvita">Explore Corcovado tours from Uvita</GuideLink>
          </article>
          <article className="home-advice">
            <h3>San Pedrillo from Drake Bay</h3>
            <p>Drake Bay provides access to northern Corcovado and is a convenient base for travelers who want to explore the national park over multiple days.</p>
            <p>Selected expeditions combine San Pedrillo with extended hiking routes, refuge accommodation or a visit to Sirena Ranger Station.</p>
            <p>A guided day hike from Drake Bay is also available for travelers who want to explore San Pedrillo without an overnight refuge stay.</p>
            <p>Staying in Drake Bay the night before an early departure is particularly practical for multi-day adventures.</p>
            <PriceLine label="Featured day tours" amount={drakeDayFrom} />
            <PriceLine label="Featured two-day expeditions" amount={expeditionFrom} />
            <GuideLink href="/from/drake-bay">Explore Corcovado tours from Drake Bay</GuideLink>
          </article>
        </div>
        <div className="home-advice-grid sirena-choice">
          <article className="home-advice">
            <h3>Can you visit San Pedrillo from Puerto Jiménez?</h3>
            <p>Puerto Jiménez is primarily associated with boat excursions to Sirena and access to other sectors of Corcovado.</p>
            <p>If San Pedrillo is your main destination, Drake Bay and Uvita are generally more practical starting points.</p>
          </article>
          <article className="home-advice">
            <h3>Can you drive to San Pedrillo Ranger Station?</h3>
            <p>San Pedrillo is not a conventional drive-up national park destination.</p>
            <p>Most featured excursions reach the station by boat, while selected extended hiking itineraries use designated forest routes.</p>
          </article>
        </div>
        <p className="station-follow"><GuideLink href="/from">Compare all Corcovado departure towns</GuideLink></p>
      </section>

      {!!comparison.length && (
        <section className="section" aria-labelledby="san-pedrillo-compare">
          <h2 id="san-pedrillo-compare">Compare San Pedrillo tours</h2>
          <p className="section-detail">Find the experience that matches your available time, departure town and preferred hiking style.</p>
          <div className="station-table-wrap" tabIndex={0} role="region" aria-label="San Pedrillo tour comparison">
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
          <p className="station-follow">The San Pedrillo or Campanario experience may visit an alternative destination if access to San Pedrillo is unavailable.</p>
          <p className="station-follow">Prices are indicative starting prices per person in US dollars. Actual prices depend on your travel dates, group size and selected booking option.</p>
          <GuideLink href="/compare">Compare individual tours side by side</GuideLink>
        </section>
      )}

      <section className="section" id="route-options" aria-labelledby="san-pedrillo-tours-title">
        <p className="eyebrow">Find your rainforest adventure</p>
        <h2 id="san-pedrillo-tours-title">All San Pedrillo tours</h2>
        <p className="section-detail">Compare guided day trips, rainforest hikes and extended expeditions visiting San Pedrillo.</p>
        <AffiliateNote />
        {groups.map(({ title, intro, entries }, index) => (
          <div className="result-group" key={title}>
            <h3>{title}</h3>
            <p>{intro}</p>
            <TourCollection entries={entries} titleTag="h4" placement={`san-pedrillo-all-${index + 1}`} />
          </div>
        ))}
        <p className="station-follow"><GuideLink href="/tours">Explore all Corcovado National Park tours</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-overnight">
        <h2 id="san-pedrillo-overnight">San Pedrillo overnight tours and jungle expeditions</h2>
        <div className="guide-panel">
          <p>A two-day San Pedrillo expedition offers a more immersive rainforest experience than a standard guided day trip.</p>
          <p>These adventures are particularly appealing to travelers who enjoy hiking, exploring remote landscapes and spending extended time in nature.</p>
        </div>
        <div className="home-advice-grid">
          {wildExpedition[0] && (
            <article className="home-advice">
              <h3>San Pedrillo Wild Expedition</h3>
              <p>This two-day experience focuses on the rainforest around San Pedrillo.</p>
              <p>The itinerary includes extended hiking, varied forest terrain and overnight accommodation in a rustic refuge before continuing toward Los Planes.</p>
              <p><strong>Departure:</strong> Drake Bay</p>
              <p><strong>Duration:</strong> Two days / one night</p>
              {wildExpedition[0].price && <p><strong>From {formatTripPrice(wildExpedition[0].price.amount)} per person</strong></p>}
            </article>
          )}
          {combined[0] && (
            <article className="home-advice">
              <h3>Sirena and San Pedrillo expedition</h3>
              <p>Combine two contrasting areas of Corcovado in a single adventure.</p>
              <p>Begin with wildlife-focused exploration around Sirena before continuing to San Pedrillo for a different rainforest hiking experience.</p>
              <p>Spend the night in refuge accommodation and continue exploring the following day.</p>
              <p><strong>Departure:</strong> Drake Bay</p>
              <p><strong>Duration:</strong> Two days / one night</p>
              {combined[0].price && <p><strong>From {formatTripPrice(combined[0].price.amount)} per person</strong></p>}
            </article>
          )}
          <article className="home-advice">
            <h3>Where do you sleep on a San Pedrillo overnight tour?</h3>
            <p>The featured San Pedrillo expeditions use rustic refuge accommodation.</p>
            <p>This is different from staying in the shared accommodation at Sirena Ranger Station.</p>
            <p>The exact refuge, facilities, bedding and meals depend on the selected itinerary.</p>
            <p>If your main goal is sleeping at Sirena inside Corcovado National Park, choose a dedicated Sirena overnight experience instead.</p>
            <GuideLink href="/overnight/sirena">Discover Sirena overnight tours</GuideLink>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-day-vs-expedition">
        <h2 id="san-pedrillo-day-vs-expedition">San Pedrillo day trip vs. two-day expedition</h2>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Day trip and expedition comparison">
          <table className="station-table">
            <thead><tr><th scope="col">Feature</th><th scope="col">Day trip</th><th scope="col">Two-day expedition</th></tr></thead>
            <tbody>
              <tr><th scope="row">Duration</th><td>{stationDurationSpan(dayTours) ?? 'Check itinerary'}</td><td>Two days / one night</td></tr>
              <tr><th scope="row">Main experience</th><td>Guided rainforest walk</td><td>Extended jungle hiking</td></tr>
              <tr><th scope="row">Accommodation</th><td>Return to your own lodging</td><td>Rustic refuge</td></tr>
              <tr><th scope="row">Physical requirements</th><td>Route dependent</td><td>Generally more demanding</td></tr>
              <tr><th scope="row">Best for</th><td>Travelers with limited time</td><td>Adventurous hikers</td></tr>
              <tr><th scope="row">Departure options</th><td>Uvita and Drake Bay</td><td>Drake Bay</td></tr>
            </tbody>
          </table>
        </div>
        <div className="home-advice-grid sirena-choice">
          <div className="home-advice">
            <h3>Choose a day trip if:</h3>
            <GuideChips items={['You are staying in Uvita or the surrounding region.', 'You want to experience Corcovado without changing accommodation.', 'You prefer a shorter rainforest adventure.', 'You have limited time in southern Costa Rica.']} />
          </div>
          <div className="home-advice">
            <h3>Choose a two-day expedition if:</h3>
            <GuideChips items={['Rainforest hiking is a major reason for your visit.', 'You enjoy physically active outdoor adventures.', 'You want to explore beyond the shorter station trails.', 'You are comfortable with rustic accommodation.', 'You want to experience multiple areas of Corcovado.']} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-cost">
        <h2 id="san-pedrillo-cost">How much does a San Pedrillo tour cost?</h2>
        <p className="section-detail">The cost of visiting San Pedrillo depends on your departure town, transportation, itinerary and included services.</p>
        <h3>San Pedrillo day tour prices from Uvita</h3>
        <PriceTable rows={uvitaPrices} caption="San Pedrillo day tour prices from Uvita" />
        <p className="station-follow">Costa Ballena Explore may substitute Campanario when San Pedrillo access is unavailable.</p>
        {!!drakeDay.length && (
          <>
            <h3 className="station-subhead">San Pedrillo day tour prices from Drake Bay</h3>
            <PriceTable rows={drakeDay.map((entry) => ({ label: entry.supplier ?? entry.title, entry }))} caption="San Pedrillo day tour prices from Drake Bay" />
          </>
        )}
        <h3 className="station-subhead">San Pedrillo overnight tour prices</h3>
        <PriceTable rows={expeditionPrices} caption="San Pedrillo overnight tour prices" />
        <h3 className="station-subhead">What is included in a San Pedrillo tour?</h3>
        <p className="section-detail">Depending on the selected experience, tour packages may include:</p>
        <GuideChips items={['Return boat transportation', 'National park admission', 'Authorized guiding services', 'Guided rainforest hikes', 'Lunch and refreshments', 'Overnight refuge accommodation', 'Additional meals', 'Return transportation after extended hiking routes']} />
        <p className="station-follow">Compare the complete package rather than choosing solely by the advertised starting price.</p>
        <GuideLink href="/compare">Compare tours and inclusions</GuideLink>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-vs-sirena">
        <h2 id="san-pedrillo-vs-sirena">San Pedrillo vs. Sirena Ranger Station</h2>
        <p className="section-detail">Both San Pedrillo and Sirena offer extraordinary opportunities to experience Corcovado National Park, but they appeal to different travel styles.</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="San Pedrillo and Sirena comparison">
          <table className="station-table">
            <thead><tr><th scope="col">Feature</th><th scope="col">San Pedrillo</th><th scope="col">Sirena</th></tr></thead>
            <tbody>
              <tr><th scope="row">Main attraction</th><td>Rainforest hiking</td><td>Wildlife watching</td></tr>
              <tr><th scope="row">Landscape</th><td>Dense forest, rivers and waterfalls</td><td>Lowland forest and river margins</td></tr>
              <tr><th scope="row">Walking conditions</th><td>Varied terrain</td><td>Generally flatter local trails</td></tr>
              <tr><th scope="row">Popular departure towns</th><td>Drake Bay and Uvita</td><td>Drake Bay and Puerto Jiménez</td></tr>
              <tr><th scope="row">Extended experiences</th><td>Refuge-based expeditions</td><td>Station accommodation</td></tr>
              <tr><th scope="row">Best for</th><td>Active nature lovers</td><td>Wildlife enthusiasts</td></tr>
            </tbody>
          </table>
        </div>
        <div className="home-advice-grid sirena-choice">
          <div className="home-advice">
            <h3>Choose San Pedrillo if you want to:</h3>
            <GuideChips items={['Explore dense tropical rainforest.', 'Discover river and waterfall landscapes.', 'Enjoy varied hiking terrain.', 'Visit Corcovado from Uvita.', 'Experience a more adventurous jungle expedition.']} />
          </div>
          <div className="home-advice">
            <h3>Choose Sirena if you want to:</h3>
            <GuideChips items={['Prioritize wildlife watching.', 'Look for Baird’s tapirs and monkeys.', 'Explore generally flatter forest trails.', 'Spend a night at a ranger station inside Corcovado.']} />
          </div>
        </div>
        <p className="station-follow">Travelers with additional time can choose a combined expedition to experience both destinations.</p>
        <div className="inline-links">
          <GuideLink href="/stations/sirena-vs-san-pedrillo">Read our complete Sirena vs. San Pedrillo comparison</GuideLink>
          <GuideLink href="/stations/sirena">Explore Sirena Ranger Station</GuideLink>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-season">
        <h2 id="san-pedrillo-season">Best time to visit San Pedrillo Ranger Station</h2>
        <p className="section-detail">San Pedrillo’s rainforest changes throughout the year, with rainfall influencing trail conditions, river levels and waterfall access.</p>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>December to April</h3><p>The generally drier months are popular for rainforest hiking and boat excursions.</p><p>Visitors may experience more favorable walking conditions, although tropical rainfall remains possible.</p></article>
          <article className="home-advice"><h3>May to August</h3><p>The green season brings lush vegetation and a different atmosphere to the rainforest.</p><p>Prepare for muddy trails, humidity and occasional changes to hiking itineraries.</p></article>
          <article className="home-advice"><h3>September to November</h3><p>These months can bring substantial rainfall to the Osa Peninsula.</p><p>River crossings, waterfall access, boat journeys and park operations may be affected by weather conditions.</p><p>Check current access arrangements before finalizing your travel plans.</p></article>
          <article className="home-advice"><h3>Whale-watching opportunities</h3><p>Selected San Pedrillo excursions from Uvita offer opportunities to observe humpback whales during seasonal migrations.</p><p>Marine wildlife observation depends on the season, sea conditions and natural animal behavior.</p><p>A whale sighting is never guaranteed.</p></article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-families">
        <h2 id="san-pedrillo-families">Is San Pedrillo suitable for families?</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>San Pedrillo can be a rewarding destination for families who enjoy nature and outdoor activities.</p>
            <p>However, its varied terrain means that the selected itinerary should match the children’s ages, fitness and walking ability.</p>
            <p>A shorter guided rainforest walk may be more practical for families than an extended two-day jungle expedition.</p>
            <p>Families who primarily want to observe wildlife may also wish to compare San Pedrillo with Sirena.</p>
            <GuideLink href="/plan">Find a Corcovado tour for your family</GuideLink>
          </div>
          <article className="home-advice">
            <h3>Consider:</h3>
            <GuideChips items={['Minimum-age requirements', 'Boat journey duration', 'Wet beach landings', 'Trail difficulty', 'Walking distances', 'Tropical heat and humidity', 'Available breaks and facilities']} />
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-pack">
        <h2 id="san-pedrillo-pack">What to bring to San Pedrillo</h2>
        <p className="section-detail">Prepare for tropical rainforest conditions and potentially wet boat landings.</p>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Clothing and footwear</h3><GuideChips items={['Hiking shoes with good grip', 'Lightweight, breathable clothing', 'Rain jacket or waterproof layer', 'Spare socks', 'Suitable footwear for wet boat landings', 'Hat or cap']} /></article>
          <article className="home-advice"><h3>Hiking essentials</h3><GuideChips items={['Drinking water', 'Small backpack', 'Insect repellent', 'Sunscreen', 'Personal medication']} /></article>
          <article className="home-advice"><h3>Wildlife and photography</h3><GuideChips items={['Binoculars', 'Camera', 'Waterproof bag for electronics', 'Spare batteries or power bank']} /></article>
        </div>
        <p className="station-follow">For two-day expeditions, follow your operator’s packing instructions regarding overnight equipment, luggage weight, meals and bedding.</p>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-permits">
        <h2 id="san-pedrillo-permits">San Pedrillo permits, guides and reservations</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>San Pedrillo is located within Corcovado National Park, where visitor access is managed through designated sectors and routes.</p>
            <p>Guided tours can simplify your visit by organizing transportation, guiding services and park admission.</p>
            <p>Some operators may offer an alternative destination if San Pedrillo permits are unavailable or park access changes.</p>
            <p>If visiting San Pedrillo specifically is important to you, confirm the destination before booking.</p>
            <div className="inline-links">
              <GuideLink href="/permits-and-guides">Read our Corcovado permits and guides information</GuideLink>
              <a className="text-link" href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/SectorSanPedrillo.aspx" target="_blank" rel="noopener noreferrer">SINAC — San Pedrillo sector and trails <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <article className="home-advice">
            <h3>Before completing your booking, review:</h3>
            <GuideChips items={['The confirmed ranger station or visitor sector', 'National park admission arrangements', 'Guiding services', 'Planned hiking routes', 'Transportation and meeting location', 'Meals and refreshments', 'Overnight refuge accommodation, if applicable', 'Cancellation and alternative-route policies']} />
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-faq">
        <h2 id="san-pedrillo-faq">Frequently asked questions about San Pedrillo Ranger Station</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Explore beyond the ordinary</p>
            <h2 id="san-pedrillo-plan">Discover your San Pedrillo adventure</h2>
            <p>Follow winding rainforest trails, listen to the sounds of tropical wildlife and discover the remote landscapes of northern Corcovado.</p>
            <p>Whether you choose a guided day trip from Uvita or a two-day jungle expedition from Drake Bay, San Pedrillo offers an extraordinary opportunity to experience Costa Rica’s natural environment.</p>
            <p>Find the right adventure for your travel style, departure town and hiking experience.</p>
          </div>
          <div className="home-callout-actions">
            <a href="#route-options" className="button button-lime">Explore San Pedrillo tours <ArrowRight size={17} aria-hidden="true" /></a>
            <Link href="/plan" className="hero-link">Plan your Corcovado adventure <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="san-pedrillo-about">
        <h2 id="san-pedrillo-about">About this guide</h2>
        <p className="section-detail">CorcovadoPark.org is an independent travel planning platform. We compare experiences from independent tour operators and may earn a commission through affiliate bookings. We do not operate tours, issue park permits or represent the national park administration.</p>
      </section>
    </div>
  );
}

export function sanPedrilloPageFaq() {
  return sanPedrilloFaq(
    stationFromPrice(sanPedrilloUvitaDayTours(reviewedTours)),
    stationFromPrice(sanPedrilloExpeditionTours(reviewedTours)),
  );
}
