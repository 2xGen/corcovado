function stock(slug: string, alt: string, credit?: string) {
  return credit ? { src: `/images/${slug}.webp`, alt, credit } : { src: `/images/${slug}.webp`, alt };
}

export const images = {
  coast: stock('corcovado-coast', 'Turquoise waves below a rainforest-covered headland on the Corcovado coast'),
  forest: stock('corcovado-rainforest', 'Aerial view of dense rainforest meeting a sandy beach in Corcovado'),
  sierpe: stock('sierpe-river', 'The Sierpe River reflecting tropical trees and palms along its banks in Costa Rica', 'Bernard Gagnon, CC0, via Wikimedia Commons'),
  uvita: stock('uvita-whale-tail', 'Aerial view of Punta Uvita and the Whale Tail sandbar on Costa Rica’s Costa Ballena coast', 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0, via Wikimedia Commons. Cropped and converted to WebP.'),
  sirena: stock('sirena-station', 'A grass path leading to the green-roofed Sirena ranger station'),
  sanPedrillo: stock('san-pedrillo-station', 'Green-roofed San Pedrillo ranger station buildings at the edge of the forest'),
  cano: stock('cano-island', 'Palm fronds overlooking a sandy cove and bright blue water'),
  wildlife: stock('bairds-tapir', 'Baird’s tapir'),
  whales: stock('humpback-whales', 'Humpback whales at the surface'),
  seaTurtle: stock('hawksbill-turtle', 'Hawksbill sea turtle resting on a coral reef', 'Diego Delso, CC BY-SA 4.0, via Wikimedia Commons. Cropped and converted to WebP.'),
  reefShark: stock('whitetip-reef-shark', 'Whitetip reef shark resting under a reef ledge', 'David Burdick, NOAA Coral Kingdom Collection, public domain, via Wikimedia Commons. Converted to WebP.'),
  ray: stock('leopard-round-ray', 'Leopard round ray on a sandy seabed', 'Laszlo Ilyes, CC BY 2.0, via Wikimedia Commons. Cropped and converted to WebP.'),
  tropicalFish: stock('yellowfin-surgeonfish', 'Yellowfin surgeonfish swimming over a reef', 'Rickard Zerpe, CC BY 2.0, via Wikimedia Commons. Cropped and converted to WebP.'),
  dolphin: stock('spotted-dolphin', 'Pantropical spotted dolphins surfacing off the Osa Peninsula, Costa Rica', 'T. R. Shankar Raman, CC BY-SA 4.0, via Wikimedia Commons. Cropped and converted to WebP.'),
  tamandua: stock('northern-tamandua', 'Northern tamandua'),
  macaw: stock('scarlet-macaw', 'A scarlet macaw among green leaves'),
  macaws: stock('scarlet-macaws', 'Scarlet macaws perched in a leafy tree'),
  puma: stock('puma', 'Puma'),
  silkyAnteater: stock('silky-anteater', 'Silky anteater'),
  squirrelMonkeys: stock('squirrel-monkeys', 'Squirrel monkeys'),
  capuchin: stock('white-faced-capuchin', 'White-faced capuchin'),
};

export type ImageKey = keyof typeof images;
