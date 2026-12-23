import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideCard } from '@/components/guides';
import { GuideChips } from '@/components/guide-ui';
import { reviewedTours, type Experience } from '@/lib/catalog';
import { guides } from '@/lib/guides';
import { images } from '@/lib/images';
import { formatTripPrice } from '@/lib/tour-display';
import {
  sanPedrilloDayTours,
  sirenaDayTours,
  sirenaOvernightTours,
  stationFromPrice,
  stationPriceLabel,
  stationTripDuration,
} from '@/lib/station-page';

function GuideLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

const preferences = [
  ['Wildlife watching', 'Sirena'],
  ['First visit to Corcovado', 'Sirena'],
  ['Tropical rainforest hiking', 'San Pedrillo'],
  ['Sleeping inside the national park', 'Sirena'],
  ['Coastal walking', 'La Leona'],
  ['Challenging jungle expeditions', 'Los Patos and selected through-hikes'],
  ['Combining wildlife and hiking', 'Sirena and San Pedrillo'],
] as const;

const comparison = [
  ['Sirena', 'Wildlife watching', 'Boat or designated trek', 'Generally easier trails', 'Ranger-station accommodation'],
  ['San Pedrillo', 'Rainforest hiking', 'Boat', 'Moderate to challenging', 'Selected refuge-based itineraries'],
  ['La Leona', 'Coastal rainforest', 'On foot via Carate', 'Route dependent', 'Check specific itinerary'],
  ['Los Patos', 'Inland jungle trekking', 'Designated hiking routes', 'Challenging', 'Selected multi-day itineraries'],
  ['Los Planes', 'Northern rainforest', 'Overland routes', 'Route dependent', 'Selected expeditions'],
  ['El Tigre', 'Inland rainforest', 'Overland access', 'Route dependent', 'Check specific itinerary'],
] as const;

const recommended = [
  {
    id: 'drake-sirena-day',
    label: 'Best for first-time visitors',
    rationale: 'Travel by boat from Drake Bay and explore Sirena’s wildlife-rich lowland rainforest with a guide.',
  },
  {
    id: 'drake-san-pedrillo',
    label: 'Best for rainforest hiking',
    rationale: 'Explore tropical forest, discover diverse vegetation and experience the rugged landscapes of northern Corcovado.',
  },
  {
    id: 'puerto-sirena-day',
    label: 'Best for visitors staying on the Golfo Dulce side',
    rationale: 'Reach Sirena by boat from Puerto Jiménez and enjoy guided wildlife walks without completing a long-distance overland trek.',
  },
  {
    id: 'drake-sirena-overnight',
    label: 'Best for sleeping inside the national park',
    rationale: 'Spend two days exploring Sirena and experience the rainforest from the station’s shared overnight accommodation.',
  },
  {
    id: 'two-stations-refuge',
    label: 'Best for experiencing two ranger stations',
    rationale: 'Combine wildlife-focused walks around Sirena with more adventurous hiking around San Pedrillo.',
  },
] as const;

const towns = [
  {
    slug: 'drake-bay',
    title: 'From Drake Bay',
    copy: 'Drake Bay is a convenient starting point for boat excursions to Sirena and San Pedrillo. It offers a variety of day trips, overnight experiences and multi-station adventures.',
    link: 'Corcovado tours from Drake Bay',
  },
  {
    slug: 'puerto-jimenez',
    title: 'From Puerto Jiménez',
    copy: 'Puerto Jiménez offers boat excursions to Sirena and access to selected overland routes on the eastern and southern sides of the Osa Peninsula.',
    link: 'Corcovado tours from Puerto Jiménez',
  },
  {
    slug: 'sierpe',
    title: 'From Sierpe',
    copy: 'Selected operators offer direct excursions from Sierpe to Sirena or San Pedrillo. These trips are different from passenger boat transfers between Sierpe and Drake Bay.',
    link: 'Corcovado tours from Sierpe',
  },
  {
    slug: 'uvita',
    title: 'From Uvita',
    copy: 'Most featured Corcovado tours departing from Uvita focus on San Pedrillo, combining a Pacific boat journey with guided rainforest hiking.',
    link: 'Corcovado tours from Uvita',
  },
] as const;

const travelers = [
  {
    title: 'First-time visitors',
    copy: 'Sirena is a great starting point for travelers looking for a classic Corcovado wildlife experience. A guided day trip provides an introduction to the park without requiring overnight accommodation or a long-distance jungle trek.',
  },
  {
    title: 'Wildlife enthusiasts',
    copy: 'Consider Sirena, particularly if your main goal is to encounter tropical mammals and birds. An overnight visit offers additional time in the forest, although wildlife sightings are never guaranteed.',
  },
  {
    title: 'Experienced hikers',
    copy: 'San Pedrillo, Los Patos and selected multi-day hiking routes may be more appealing if you enjoy physically demanding outdoor adventures. Check walking distances, terrain and expected trail conditions before booking.',
  },
  {
    title: 'Families with children',
    copy: 'Consider a wildlife-focused experience with manageable walking distances and a small group or private guide. The best choice depends on children’s ages, boat boarding conditions and operator requirements.',
  },
  {
    title: 'Nature photographers',
    copy: 'Sirena is particularly appealing for wildlife photography, while San Pedrillo offers diverse rainforest landscapes and vegetation. Consider smaller groups or private experiences if flexibility is important to you.',
  },
  {
    title: 'Travelers seeking comfort',
    copy: 'A guided day trip allows you to explore Corcovado and return to your own accommodation afterward. Overnight facilities at Sirena are shared and basic, making them more suitable for travelers who prioritize time in nature over accommodation comfort.',
  },
] as const;

export const stationFaq = [
  ['What is the best ranger station in Corcovado National Park?', 'Sirena is a popular choice for wildlife enthusiasts and first-time visitors. San Pedrillo is particularly appealing to travelers interested in rainforest hiking. The best station depends on your interests and travel plans.'],
  ['What are the main visitor sectors in Corcovado National Park?', 'Corcovado’s visitor sectors include Sirena, San Pedrillo, La Leona, Los Patos, Los Planes and El Tigre. Access and available visitor experiences vary by sector.'],
  ['Which Corcovado ranger station is best for wildlife?', 'Sirena is particularly popular for wildlife-focused excursions because of its diverse lowland rainforest habitats. Visitors may encounter tapirs, monkeys, scarlet macaws and other tropical wildlife.'],
  ['Which Corcovado ranger station is best for hiking?', 'San Pedrillo offers varied rainforest trails, while Los Patos and selected through-hikes appeal to travelers seeking more demanding jungle expeditions.'],
  ['Is Sirena better than San Pedrillo?', 'Neither is universally better. Sirena is generally preferred for wildlife-focused visits, while San Pedrillo appeals to travelers who prioritize rainforest hiking and varied terrain.'],
  ['Can you visit Sirena and San Pedrillo in one trip?', 'Yes. Selected multi-day tours combine both areas, offering a broader rainforest experience over two days.'],
  ['Can you reach Sirena Ranger Station by boat?', 'Yes. Guided boat excursions to Sirena are available from Drake Bay and Puerto Jiménez, with selected direct departures from Sierpe.'],
  ['Can you drive to Sirena Ranger Station?', 'No. Sirena is located inside the national park and is generally reached by boat or designated hiking routes rather than by car.'],
  ['Can you visit Corcovado through La Leona?', 'La Leona is approached through the Carate area and provides access to coastal rainforest routes. Current access and guide requirements should be confirmed before traveling.'],
  ['Which ranger station offers overnight accommodation?', 'Sirena offers shared ranger-station accommodation inside Corcovado National Park. Other multi-day itineraries may use separate refuges or lodges.'],
  ['Which ranger station is closest to Drake Bay?', 'San Pedrillo is geographically closer to Drake Bay than Sirena. Actual travel times depend on the departure point, sea conditions and tour itinerary.'],
  ['Which ranger station can you visit from Uvita?', 'Most featured guided Corcovado excursions from Uvita visit San Pedrillo. Confirm the exact destination when booking because some operators may offer alternative routes.'],
  ['Do I need separate permits for different ranger stations?', 'Park reservations must correspond to your intended visit and route. If you plan to visit multiple sectors, confirm that your arrangements cover the complete itinerary.'],
  ['Is Caño Island part of Corcovado National Park?', 'No. Caño Island Biological Reserve is a separate protected marine area. It is a popular addition to a Corcovado adventure for travelers staying in Drake Bay or along the Pacific coast.'],
] as const;

function RecommendedFacts({ entry }: { entry: Experience }) {
  const duration = stationTripDuration(entry);
  const price = stationPriceLabel(entry.price?.amount ?? null);
  return (
    <p className="station-tour-facts">
      {duration && <>Duration: {duration}</>}
      {duration && price && ' · '}
      {price}
    </p>
  );
}

export function StationsGuide() {
  const sirenaDayFrom = stationFromPrice(sirenaDayTours(reviewedTours));
  const sirenaOvernightFrom = stationFromPrice(sirenaOvernightTours(reviewedTours));
  const sanPedrilloDayFrom = stationFromPrice(sanPedrilloDayTours(reviewedTours));
  const recommendedTours = recommended.flatMap((item) => {
    const entry = reviewedTours.find((tour) => tour.id === item.id);
    return entry ? [{ ...item, entry }] : [];
  });
  const sirena = guides.find((guide) => guide.slug === 'sirena')!;
  const sanPedrillo = guides.find((guide) => guide.slug === 'san-pedrillo')!;

  return (
    <div className="guide-page">
      <section className="section" aria-labelledby="choose-station">
        <h2 id="choose-station">Which Corcovado ranger station should you visit?</h2>
        <p className="section-detail">Not every visit to Corcovado offers the same experience. The ranger station you choose determines which landscapes you explore, how you enter the park and the type of adventure you can expect.</p>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Recommended sectors by travel preference">
          <table className="station-table">
            <thead><tr><th scope="col">Your travel preference</th><th scope="col">Recommended sector</th></tr></thead>
            <tbody>
              {preferences.map(([preference, sector]) => (
                <tr key={preference}><th scope="row">{preference}</th><td>{sector}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="guide-note"><p>For most first-time visitors, Sirena and San Pedrillo are the two main options worth comparing.</p></div>
      </section>

      <section className="section home-split station-map" aria-labelledby="station-map">
        <div className="home-prose">
          <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> Explore the Osa Peninsula</p>
          <h2 id="station-map">Corcovado National Park map and entrance points</h2>
          <div className="guide-panel">
            <p>Corcovado National Park is located on the western side of Costa Rica’s Osa Peninsula.</p>
            <p>Its ranger stations and visitor sectors are spread across remote rainforest, coastal areas and inland landscapes. Some are commonly reached by boat, while others are accessed through designated hiking routes.</p>
            <p>Unlike national parks with a single main entrance, Corcovado has several access points. Your departure town plays an important role in determining which sectors you can conveniently visit.</p>
            <p>Drake Bay provides boat access to Sirena and San Pedrillo, while Puerto Jiménez offers boat excursions to Sirena and access to selected overland routes.</p>
            <p>Travelers staying in Sierpe or Uvita can also join guided boat excursions to selected ranger stations.</p>
            <GuideLink href="/from">Explore Corcovado departure towns</GuideLink>
          </div>
        </div>
        <figure className="station-map-photo">
          <Image src={images.forest.src} alt={images.forest.alt} fill sizes="(max-width: 760px) 94vw, 540px" />
          <figcaption>Rainforest and coastline on the Osa Peninsula. This is an illustrative landscape photo, not a park map.</figcaption>
        </figure>
      </section>

      <section className="section" id="sirena" aria-labelledby="explore-stations">
        <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Discover your adventure</p>
        <h2 id="explore-stations">Explore Corcovado National Park’s ranger stations</h2>
        <article className="station-feature">
          <div className="hub-card">
            <GuideCard guide={sirena} label="Sirena Ranger Station" caption="Best for wildlife watching and overnight adventures" />
          </div>
          <div className="home-prose">
            <h3 id="sirena-station">Sirena Ranger Station</h3>
            <p><strong>Best for wildlife watching and overnight adventures</strong></p>
            <p>Located deep within Corcovado National Park, Sirena is a popular destination for travelers hoping to experience the extraordinary biodiversity of the Osa Peninsula.</p>
            <p>Its lowland rainforest provides habitats for Baird’s tapirs, monkeys, scarlet macaws, peccaries and many other tropical animals.</p>
            <p>Guided walks typically focus on observing wildlife and exploring the forest’s diverse ecosystems.</p>
            <p>Sirena also offers shared overnight accommodation, allowing visitors to spend additional time inside the national park.</p>
            <p><strong>Highlights</strong></p>
            <GuideChips items={['Wildlife-focused rainforest walks', 'Generally flatter trails', 'Opportunities to encounter tapirs and monkeys', 'Guided day tours', 'Overnight ranger-station accommodation', 'Boat access from Drake Bay and Puerto Jiménez']} />
            <p><strong>Ideal for:</strong> First-time visitors, wildlife enthusiasts, nature photographers and overnight adventurers.</p>
            {sirenaDayFrom !== null && <p className="station-price"><strong>Featured day tours from {formatTripPrice(sirenaDayFrom)} per person</strong></p>}
            {sirenaOvernightFrom !== null && <p className="station-price"><strong>Featured overnight tours from {formatTripPrice(sirenaOvernightFrom)} per person</strong></p>}
            <div className="inline-links">
              <GuideLink href="/stations/sirena">Explore Sirena Ranger Station</GuideLink>
              <GuideLink href="/overnight/sirena">Discover Sirena overnight tours</GuideLink>
            </div>
          </div>
        </article>
      </section>

      <section className="section" id="san-pedrillo" aria-labelledby="san-pedrillo-station">
        <article className="station-feature">
          <div className="hub-card">
            <GuideCard guide={sanPedrillo} label="San Pedrillo Ranger Station" caption="Best for rainforest hiking and tropical landscapes" />
          </div>
          <div className="home-prose">
            <h2 id="san-pedrillo-station">San Pedrillo Ranger Station</h2>
            <p><strong>Best for rainforest hiking and tropical landscapes</strong></p>
            <p>Situated in the northern part of Corcovado National Park, San Pedrillo offers an immersive rainforest experience surrounded by dense vegetation and rugged coastal landscapes.</p>
            <p>Its trails appeal to travelers who enjoy hiking, discovering tropical plants and exploring the forest beyond its wildlife encounters.</p>
            <p>Depending on the selected itinerary, walks may involve uneven terrain, muddy trails and stream crossings.</p>
            <p><strong>Highlights</strong></p>
            <GuideChips items={['Immersive tropical rainforest hikes', 'Varied forest terrain', 'Remote coastal landscapes', 'Guided nature walks', 'Boat access from Drake Bay and Uvita', 'Selected multi-day hiking experiences']} />
            <p><strong>Ideal for:</strong> Active travelers, rainforest enthusiasts, adventurous hikers and nature lovers.</p>
            {sanPedrilloDayFrom !== null && <p className="station-price"><strong>Featured day tours from {formatTripPrice(sanPedrilloDayFrom)} per person</strong></p>}
            <GuideLink href="/stations/san-pedrillo">Explore San Pedrillo Ranger Station</GuideLink>
          </div>
        </article>
      </section>

      <section className="section" aria-labelledby="other-stations">
        <h2 id="other-stations">Other Corcovado ranger stations and sectors</h2>
        <div className="home-advice-grid station-sectors">
          <article className="home-advice" id="la-leona">
            <h3>La Leona Ranger Station</h3>
            <p><strong>Best for coastal rainforest walks</strong></p>
            <p>La Leona is located near the southern coastal entrance of Corcovado National Park and is approached through the Carate area.</p>
            <p>The surrounding landscape combines tropical rainforest with remote Pacific beaches, offering a different perspective of the Osa Peninsula.</p>
            <p>La Leona is also associated with longer guided hiking routes toward Sirena, although a day visit to La Leona is different from completing the full trek.</p>
            <GuideChips items={['Coastal rainforest landscapes', 'Access via Carate', 'Guided walking opportunities', 'Potential starting point for designated multi-day treks']} />
            <p><strong>Ideal for:</strong> Coastal hikers and travelers exploring the southern Osa Peninsula.</p>
            <p>Check current trail access and guiding requirements before planning your visit.</p>
          </article>
          <article className="home-advice" id="los-patos">
            <h3>Los Patos Ranger Station</h3>
            <p><strong>Best for experienced jungle hikers</strong></p>
            <p>Los Patos provides an inland approach to Corcovado through remote tropical rainforest.</p>
            <p>Selected guided expeditions use this sector as part of longer hiking routes toward Sirena.</p>
            <p>These experiences are generally more demanding than boat-based wildlife excursions and require appropriate preparation.</p>
            <GuideChips items={['Remote inland rainforest', 'Challenging jungle hiking', 'Selected guided through-hikes', 'Immersive wilderness experiences']} />
            <p><strong>Ideal for:</strong> Experienced hikers and adventurous travelers seeking a physically demanding rainforest expedition.</p>
            <p>Access and route availability should be confirmed before making travel arrangements.</p>
          </article>
          <article className="home-advice" id="los-planes">
            <h3>Los Planes sector</h3>
            <p><strong>Best for exploring northern rainforest routes</strong></p>
            <p>Los Planes is associated with forest access and selected hiking itineraries in the northern part of Corcovado.</p>
            <p>Some multi-day experiences combine the San Pedrillo area with hiking routes toward Los Planes.</p>
            <p>These itineraries offer opportunities to explore different rainforest landscapes over a longer period.</p>
            <p><strong>Ideal for:</strong> Active travelers interested in extended rainforest hiking.</p>
          </article>
          <article className="home-advice" id="el-tigre">
            <h3>El Tigre sector</h3>
            <p><strong>Best for alternative rainforest hiking experiences</strong></p>
            <p>The El Tigre area offers another perspective of the Osa Peninsula’s inland rainforest.</p>
            <p>It may appeal to travelers interested in guided hiking away from the more commonly visited boat-access sectors.</p>
            <p>Confirm current visitor access, available trails and guiding arrangements before including El Tigre in your itinerary.</p>
          </article>
        </div>
      </section>

      <section className="section" id="compare-stations" aria-labelledby="compare-stations-title">
        <h2 id="compare-stations-title">Compare Corcovado National Park ranger stations</h2>
        <div className="station-table-wrap" tabIndex={0} role="region" aria-label="Ranger station comparison">
          <table className="station-table station-compare-table">
            <thead>
              <tr>
                <th scope="col">Sector</th>
                <th scope="col">Main experience</th>
                <th scope="col">Typical approach</th>
                <th scope="col">Hiking difficulty</th>
                <th scope="col">Overnight options</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([sector, experience, approach, difficulty, overnight]) => (
                <tr key={sector}>
                  <th scope="row">{sector}</th>
                  <td>{experience}</td>
                  <td>{approach}</td>
                  <td>{difficulty}</td>
                  <td>{overnight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="guide-note"><p>Walking difficulty varies according to the selected trail, weather, physical ability and tour itinerary.</p></div>
      </section>

      <section className="section" aria-labelledby="sirena-vs-san-pedrillo">
        <h2 id="sirena-vs-san-pedrillo">Sirena vs. San Pedrillo: which is better?</h2>
        <p className="section-detail">Sirena and San Pedrillo are two of the most popular destinations for guided Corcovado tours. Both offer opportunities to experience tropical rainforest, but the nature of the adventure differs.</p>
        <div className="home-advice-grid">
          <div className="home-advice">
            <h3>Choose Sirena if you want to:</h3>
            <GuideChips items={['Prioritize wildlife encounters.', 'Look for Baird’s tapirs, monkeys and tropical birds.', 'Explore generally flatter rainforest trails.', 'Experience Corcovado for the first time.', 'Spend a night inside the national park.']} />
          </div>
          <div className="home-advice">
            <h3>Choose San Pedrillo if you want to:</h3>
            <GuideChips items={['Focus on rainforest hiking.', 'Explore more varied and rugged terrain.', 'Discover dense tropical vegetation.', 'Experience remote coastal landscapes.', 'Enjoy a more physically active adventure.']} />
          </div>
        </div>
        <div className="guide-note">
          <p><strong>Can you visit both ranger stations?</strong></p>
          <p>Yes. Selected two-day expeditions combine Sirena and San Pedrillo, allowing visitors to experience two different areas of Corcovado.</p>
          <p>Some of these tours include a night in rustic refuge accommodation rather than at Sirena Ranger Station.</p>
        </div>
        <p className="station-follow"><GuideLink href="/stations/sirena-vs-san-pedrillo">Read our complete Sirena vs. San Pedrillo comparison</GuideLink></p>
      </section>

      {!!recommendedTours.length && (
        <section className="section" aria-labelledby="station-tours">
          <h2 id="station-tours">Recommended tours to Corcovado’s ranger stations</h2>
          <p className="section-detail">Discover guided experiences that showcase different parts of the national park.</p>
          <AffiliateNote />
          <div className="station-tour-notes">
            {recommendedTours.map(({ id, label, rationale, entry }) => (
              <div className="home-advice" key={id}>
                <h3>{entry.title}</h3>
                <p><strong>{label}</strong></p>
                <p>{rationale}</p>
                <RecommendedFacts entry={entry} />
              </div>
            ))}
          </div>
          <TourCollection
            entries={recommendedTours.map(({ entry }) => entry)}
            placement="stations-recommended"
            recommendations={Object.fromEntries(recommendedTours.map(({ id, label, rationale }) => [id, { label, rationale }]))}
          />
          <p className="station-follow"><GuideLink href="/tours">Explore all Corcovado National Park tours</GuideLink></p>
          <p className="small-note">Prices are indicative starting prices. We may earn a commission when you book through Viator at no additional cost to you.</p>
        </section>
      )}

      <section className="section" aria-labelledby="station-towns">
        <h2 id="station-towns">Which ranger stations can you visit from your departure town?</h2>
        <p className="section-detail">Choosing the right base makes visiting Corcovado considerably easier.</p>
        <div className="home-advice-grid home-advice-four">
          {towns.map(({ slug, title, copy, link }) => (
            <div className="home-advice" key={slug}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <GuideLink href={`/from/${slug}`}>{link}</GuideLink>
            </div>
          ))}
        </div>
        <p className="station-follow"><GuideLink href="/from">Compare all departure towns</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="station-style">
        <h2 id="station-style">Which Corcovado ranger station is best for your travel style?</h2>
        <div className="home-advice-grid">
          {travelers.map(({ title, copy }) => (
            <div className="home-advice" key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <p className="station-follow"><GuideLink href="/plan">Find a Corcovado experience that suits you</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="station-sleep">
        <h2 id="station-sleep">Can you sleep at a Corcovado ranger station?</h2>
        <div className="guide-panel">
          <p>Sirena Ranger Station offers overnight accommodation inside Corcovado National Park.</p>
          <p>Visitors stay in shared facilities and can explore the surrounding rainforest over multiple days with their guide.</p>
          <p>Staying overnight is particularly appealing to wildlife enthusiasts and travelers looking for a more immersive nature experience.</p>
        </div>
        <div className="home-advice-grid">
          <article className="home-advice"><h3>Other multi-day expeditions</h3><p>Other multi-day Corcovado expeditions may include accommodation at refuges or lodges rather than inside the national park.</p></article>
          <article className="home-advice"><h3>Check the itinerary</h3><p>Always check the exact accommodation included in your itinerary.</p></article>
        </div>
        <p className="station-follow"><GuideLink href="/overnight/sirena">Discover Sirena overnight accommodation and tours</GuideLink></p>
      </section>

      <section className="section" aria-labelledby="station-permits">
        <h2 id="station-permits">Ranger station access, permits and guides</h2>
        <div className="guide-split">
          <div className="guide-panel">
            <p>Visiting Corcovado requires advance planning because access is managed through designated sectors and routes.</p>
            <p>Park admission, guide requirements, transportation and accommodation arrangements depend on your selected itinerary.</p>
            <p>Some routes may be affected by seasonal rainfall, river conditions, maintenance or temporary access restrictions.</p>
            <div className="inline-links">
              <GuideLink href="/permits-and-guides">Read our Corcovado permits and guides information</GuideLink>
              <a className="text-link" href="https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx">SINAC — Corcovado National Park <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <article className="home-advice">
            <h3>Before visiting, confirm:</h3>
            <GuideChips items={['Which ranger station or sector you will enter.', 'Whether park admission is included in your tour.', 'Current guiding requirements for your route.', 'Your departure point and transportation arrangements.', 'Trail conditions and physical requirements.', 'Overnight accommodation, if applicable.']} />
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="station-faq">
        <h2 id="station-faq">Frequently asked questions about Corcovado ranger stations</h2>
        <div className="home-faq">
          {stationFaq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}{question.startsWith('Is Caño Island') && <> <Link href="/cano-island">Explore Caño Island</Link></>}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="station-plan">
        <div className="planner-callout home-callout">
          <div className="callout-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> Your rainforest adventure awaits</p>
            <h2 id="station-plan">Find your perfect Corcovado ranger station</h2>
            <p>Whether you’re dreaming of encountering a tapir in the wild, hiking through dense tropical rainforest or spending a night inside Corcovado, there’s an adventure that matches your travel style.</p>
            <p>Tell us where you’re staying, how much time you have and what matters most to you.</p>
            <p>Discover suitable ranger stations, compare guided tours and create your own Corcovado adventure.</p>
          </div>
          <div className="home-callout-actions">
            <Link href="/plan" className="button button-lime">Start planning your trip <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/tours" className="hero-link">Explore all Corcovado tours <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="station-about">
        <h2 id="station-about">About this guide</h2>
        <p className="section-detail">CorcovadoPark.org is an independent travel planning platform dedicated to helping visitors explore Corcovado National Park and Costa Rica’s Osa Peninsula. We do not operate tours, issue park permits or represent the national park administration.</p>
      </section>
    </div>
  );
}
