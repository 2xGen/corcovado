type ListingFacts = {
  parkEntry?: true;
  lunch?: true;
  snorkelingGear?: true;
  format?: 'Private tour' | 'Shared tour';
  maxGroup?: number;
  difficulty?: string;
  cancellation?: string;
};

// Reviewed Partner API listing details and the existing editorial itinerary
// notes, keyed by product code. Omit unknown or option-dependent claims.
const standardNonRefundable = 'Non-refundable';
const moderate = 'Moderate fitness needed';
const facts: Record<string, ListingFacts> = {
  // Viator listing /nl-NL/tours/Drake-Bay/Corcovado-Sirena-Station/d762-46340P1
  '46340P1': { lunch: true, format: 'Shared tour', maxGroup: 10, cancellation: standardNonRefundable },
  // Viator listing /de-AT/tours/Drake-Bay/FULL-DAY-CORCOVADO-San-Pedrillo-Station/d762-245350P2
  '245350P2': { parkEntry: true, lunch: true, format: 'Shared tour', maxGroup: 10, difficulty: moderate, cancellation: standardNonRefundable },
  '324609P1': { parkEntry: true, lunch: true, format: 'Shared tour', maxGroup: 6 },
  // Tripadvisor listing d28014504 and the matching Viator product 46340P2 on ToursCR.
  '46340P2': { parkEntry: true, lunch: true, format: 'Shared tour', maxGroup: 6, difficulty: moderate, cancellation: standardNonRefundable },
  '364476P5': { lunch: true },
  '86152P1': { lunch: true, format: 'Shared tour' },
  '46340P3': { lunch: true, snorkelingGear: true, format: 'Shared tour' },
  // Viator Partner API listing 302052P1: lunch and snorkeling equipment.
  '302052P1': { lunch: true, snorkelingGear: true, format: 'Shared tour' },
  '5681497P2': { lunch: true, format: 'Shared tour' },
  '384250P1': { lunch: true, format: 'Shared tour' },
  '370064P1': { parkEntry: true, lunch: true, format: 'Private tour' },
  '46340P8': { lunch: true, format: 'Shared tour' },
  '46340P7': { lunch: true, format: 'Shared tour' },
  '473756P5': { parkEntry: true, lunch: true, format: 'Shared tour' },
  '86152P18': { parkEntry: true, lunch: true, format: 'Shared tour' },
  // Tripadvisor listing d29271927 (explicitly references product 412886P2).
  '412886P2': { parkEntry: true, lunch: true, maxGroup: 12, difficulty: moderate, cancellation: standardNonRefundable },
  '5606772P6': { parkEntry: true, lunch: true },
  '245350P6': { difficulty: 'Uneven forest trails' },
  // Matching Viator product 5622971P4 on ToursCR.
  '5622971P4': { parkEntry: true, lunch: true, cancellation: standardNonRefundable },
  // Tripadvisor listing d34118752 (product 5622971P7); group-size sources disagree.
  '5622971P7': { lunch: true, snorkelingGear: true, cancellation: 'Free cancellation (24h before)' },
};

export function listingFacts(code: string): ListingFacts {
  return facts[code] ?? {};
}
