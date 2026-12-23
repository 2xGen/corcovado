import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Compass, MapPin, Waves } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { GuideCard } from '@/components/guides';
import { BeyondTheRainforest, HomeClosing, ParkFaq, ParkIntroduction, ParkPermits, ParkPrices, TravelPlanning } from '@/components/home-guide';
import { PlannerForm } from '@/components/planner-form';
import { WildlifeGallery } from '@/components/wildlife-gallery';
import { featured } from '@/lib/catalog';
import { guides } from '@/lib/guides';
import { images } from '@/lib/images';
import { pageMetadata } from '@/lib/site';

const title = 'Corcovado National Park, Costa Rica | Plan Your Visit';
const description = 'Plan your visit to Corcovado National Park in Costa Rica. Discover wildlife, ranger stations, guided tours, overnight adventures and the best places to start.';

export const metadata = {
  ...pageMetadata(title, description, '/'),
  title: { absolute: title },
};

const stationCards = [
  { slug: 'sirena', title: 'Sirena Ranger Station', caption: 'Best for wildlife walks', note: 'Explore lowland forest trails with a guide, look for tapirs, monkeys and scarlet macaws, or spend a night at the ranger station. Guided day trips reach Sirena by boat from several towns.' },
  { slug: 'san-pedrillo', title: 'San Pedrillo Ranger Station', caption: 'Best for rainforest hiking', note: 'Walk through dense tropical forest near Corcovado’s northern coast. The terrain can be rugged. Guided boat excursions depart from Drake Bay and Uvita.' },
];

const departureTowns = [
  { slug: 'drake-bay', title: 'Drake Bay', note: 'A base for boat trips to Corcovado, Caño Island snorkeling and coastal walks. Stay a few days if you want to explore both rainforest and ocean.' },
  { slug: 'puerto-jimenez', title: 'Puerto Jiménez', note: 'On Golfo Dulce, this is a base for boat tours and selected overland routes. Choose it if you’re also exploring the eastern Osa Peninsula by road.' },
  { slug: 'sierpe', title: 'Sierpe', note: 'Start a direct Corcovado excursion here or take a separate river and coastal shuttle to Drake Bay. Check which service you’re booking.' },
  { slug: 'uvita', title: 'Uvita', note: 'Visit Corcovado by boat from the Costa Ballena without relocating to the Osa Peninsula. Most featured park trips from Uvita focus on San Pedrillo.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={images.coast.src} alt={images.coast.alt} fill sizes="100vw" preload />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-location">Osa Peninsula · Costa Rica</p>
            <h1>Corcovado National Park, Costa Rica</h1>
            <p className="hero-summary">Discover extraordinary wildlife, tropical rainforest and remote Pacific beaches on Costa Rica’s Osa Peninsula.</p>
            <p className="hero-summary">Explore ranger stations and compare guided tours, from one-day wildlife walks to nights in the rainforest.</p>
            <div className="hero-actions">
              <a className="button button-lime" href="#planner">Find your perfect tour <ArrowDown size={18} aria-hidden="true" /></a>
              <Link className="hero-link" href="/stations">Explore Corcovado <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="hero-caption"><span /> Corcovado National Park coastline</div>
        </div>
      </section>

      <div className="wrap planning-desk">
        <PlannerForm home />
        <aside className="planning-note" aria-labelledby="before-booking">
          <div className="planning-note-photo">
            <Image src={images.wildlife.src} alt={images.wildlife.alt} fill sizes="(max-width: 760px) 28vw, (max-width: 1288px) 31vw, 370px" />
          </div>
          <div className="planning-note-body">
            <h2 id="before-booking">Before you book</h2>
            <p>Ask whether the price includes park entry and an authorized guide. On a Sirena overnight, get your ranger-station bed confirmed, too.</p>
            <Link href="/permits-and-guides">Park permits and guides <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      <ParkIntroduction />

      <section className="wrap section home-ruled" aria-labelledby="stations-home">
        <div className="section-head">
          <div><p className="eyebrow"><Compass size={16} aria-hidden="true" /> Explore the rainforest</p><h2 id="stations-home">Which Corcovado ranger station should you visit?</h2><p>Corcovado’s sectors offer different trails, landscapes and ways to get there. For many first-time visitors, the main choice is between Sirena and San Pedrillo.</p></div>
          <Link className="text-link section-link" href="/stations/sirena-vs-san-pedrillo">Compare Sirena vs. San Pedrillo <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="guide-grid">
          {stationCards.map(({ slug, title, caption, note }) => (
            <div className="hub-card" key={slug}>
              <GuideCard guide={guides.find((guide) => guide.slug === slug)!} label={title} caption={caption} />
              <p>{note}</p>
            </div>
          ))}
          <div className="home-advice">
            <h3>Other Corcovado sectors</h3>
            <p>La Leona, Los Patos, Los Planes and El Tigre offer everything from coastal walks to longer jungle hikes. Check access and choose a route that fits your time, experience and departure town.</p>
            <Link className="text-link" href="/stations">Explore all ranger stations <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="base-section" aria-labelledby="base-home">
        <div className="wrap">
          <div className="section-head">
            <div><p className="eyebrow"><MapPin size={16} aria-hidden="true" /> Plan your journey</p><h2 id="base-home">Where to stay when visiting Corcovado National Park</h2><p>Drake Bay and Puerto Jiménez are popular Osa Peninsula bases. Sierpe and Uvita give you options if you’re traveling along Costa Rica’s Pacific coast.</p></div>
            <Link href="/from" className="text-link section-link">Compare all departure towns <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="home-advice-grid home-advice-four">
            {departureTowns.map(({ slug, title, note }) => (
              <div className="home-advice" key={slug}>
                <h3>{title}</h3>
                <p>{note}</p>
                <Link className="text-link" href={`/from/${slug}`}>Corcovado tours from {title} <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="experiences-home">
        <div className="section-head">
          <div><p className="eyebrow"><Waves size={16} aria-hidden="true" /> Find your adventure</p><h2 id="experiences-home">Popular Corcovado National Park tours</h2><p>Compare a Sirena wildlife walk, a San Pedrillo hike, and a night at the ranger station.</p></div>
          <Link href="/tours" className="text-link section-link">Explore all Corcovado tours <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <AffiliateNote />
        <TourCollection entries={featured} placement="home-featured" />
      </section>

      <ParkPrices />
      <WildlifeGallery variant="home" />
      <TravelPlanning />
      <BeyondTheRainforest />
      <ParkPermits />
      <ParkFaq />
      <HomeClosing />
    </>
  );
}
