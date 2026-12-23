import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Binoculars } from 'lucide-react';
import { images } from '@/lib/images';

const animals = {
  wildlife: { name: 'Baird’s tapir', note: 'Ask your guide to watch for tracks along muddy trails and river margins.' },
  squirrelMonkeys: { name: 'Squirrel monkeys', note: 'Look for small groups moving quickly through the branches.' },
  macaws: { name: 'Scarlet macaws', note: 'Listen for their loud calls and look up toward the canopy.' },
  capuchin: { name: 'White-faced capuchin', note: 'Look for a pale face and shoulders against a dark body.' },
  tamandua: { name: 'Northern tamandua', note: 'This climbing anteater feeds on ants and termites.' },
  silkyAnteater: { name: 'Silky anteater', note: 'Tiny, nocturnal and easy to miss high in the trees.' },
  puma: { name: 'Puma', note: 'Pumas are elusive. A sighting is rare, even on a guided walk.' },
  whales: { name: 'Humpback whales', note: 'A seasonal sighting in Pacific waters off the Osa Peninsula, not a park-trail encounter.' },
  seaTurtle: { name: 'Sea turtles', note: 'Hawksbill, green and olive ridley turtles are recorded in these southern Pacific waters.' },
  reefShark: { name: 'Reef sharks', note: 'Whitetip reef sharks rest on the reef around Caño Island.' },
  ray: { name: 'Rays', note: 'Leopard round rays are resident in the reserve’s marine area.' },
  tropicalFish: { name: 'Tropical fish', note: 'Reef fish such as yellowfin surgeonfish live around the island’s coral platforms.' },
  dolphin: { name: 'Dolphins', note: 'Pantropical spotted dolphins are often seen from the boat around Isla del Caño.' },
};

const galleries = {
  home: {
    title: 'Wildlife in Corcovado National Park',
    intro: 'Corcovado’s rainforest and coast are home to mammals, birds, reptiles, amphibians and marine life. Look from the forest floor to the canopy, and watch the water on boat trips.',
    keys: ['wildlife', 'squirrelMonkeys', 'macaws', 'capuchin', 'tamandua', 'silkyAnteater', 'puma', 'whales'],
  },
  sirena: {
    title: 'What to watch for at Sirena',
    intro: 'Scan quiet trails for tapirs and look into the canopy for monkeys and macaws. What you see depends on the day.',
    keys: ['wildlife', 'squirrelMonkeys', 'macaws'],
  },
  cano: {
    title: 'Wildlife field guide',
    intro: 'Look for reef wildlife while snorkeling, and watch the boat journey for dolphins and seasonal humpback whales. Sightings are never guaranteed.',
    keys: ['seaTurtle', 'reefShark', 'ray', 'tropicalFish', 'dolphin', 'whales'],
  },
} as const satisfies Record<string, { title: string; intro: string; keys: readonly (keyof typeof animals)[] }>;

export function WildlifeGallery({ variant }: { variant: keyof typeof galleries }) {
  const { title, intro, keys } = galleries[variant];
  return (
    <section id="wildlife" className={`section wildlife-section wildlife-${variant}${variant === 'home' ? ' wrap' : ''}`} aria-labelledby="wildlife-title">
      <div className="section-head">
        <div><p className="eyebrow"><Binoculars size={16} aria-hidden="true" /> {variant === 'home' ? 'Wildlife field guide' : 'Field guide'}</p><h2 id="wildlife-title">{title}</h2><p>{intro}</p></div>
        {variant === 'home' && <Link className="text-link section-link" href="/tours">Find wildlife-focused Corcovado tours <ArrowRight size={17} aria-hidden="true" /></Link>}
        {variant === 'sirena' && <Link className="text-link section-link" href="/#wildlife">See more wildlife <ArrowRight size={17} aria-hidden="true" /></Link>}
      </div>
      <ul className="wildlife-grid" role="list">
        {keys.map((key) => {
          const { name, note } = animals[key];
          const { src, alt } = images[key];
          return (
            <li className="wildlife-card" key={key}>
              <div className="wildlife-photo"><Image src={src} alt={alt} fill sizes="(max-width: 430px) 94vw, (max-width: 760px) 46vw, 390px" /></div>
              <div className="wildlife-copy"><h3>{name}</h3><p>{note}</p></div>
            </li>
          );
        })}
      </ul>
      {variant === 'home' && <p className="home-wildlife-note">You may also see howler and spider monkeys, coatis, peccaries and toucans. A naturalist guide can help you spot animals you might otherwise miss, but sightings are never guaranteed.</p>}
    </section>
  );
}
