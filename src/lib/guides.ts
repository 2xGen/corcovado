import type { ImageKey } from './images';

export type Guide = {
  slug: string;
  path: string;
  category: string;
  title: string;
  summary: string;
  image: ImageKey;
  tours?: {
    title: string;
    intro: string;
    singleGrid?: boolean;
    groups?: { title: string; intro: string; experienceIds: string[] }[];
  };
  facts: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  sources: { label: string; url: string }[];
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: 'drake-bay',
    path: '/from/drake-bay',
    category: 'Departures',
    title: 'Corcovado tours from Drake Bay',
    summary:
      'Compare day trips to Sirena or San Pedrillo, overnights in a station bunk or forest refuge, and separate Caño Island snorkeling trips from Drake Bay.',
    image: 'coast',
    tours: {
      title: 'Tours departing from Drake Bay',
      intro: 'For a wildlife-focused day, start with Sirena. For a longer forest walk, compare San Pedrillo. If you have two days, check whether you’ll sleep in a Sirena bunk or at a different refuge.',
    },
    facts: [
      { label: 'Day-trip stations', value: 'Sirena and San Pedrillo' },
      { label: 'First checkpoint', value: 'Exact meeting beach and check-in time' },
      { label: 'Physical fit', value: 'Ask about wet boarding and the trail plan' },
    ],
    sections: [
      {
        title: 'Choose what you want to do on foot',
        body: 'Sirena suits a patient search along lowland trails, with time to stop and scan. San Pedrillo suits a trip where the forest walk itself is the draw. Ask for the planned trails and time ashore instead of assuming every trip to the same station follows the same route.',
      },
      {
        title: 'Plan from your room to the boat',
        body: 'Give the operator your lodge name and ask whether you should meet at a beach in town or arrange a separate pickup. Get a pin, a check-in time and a return point. If boarding or landing is through the surf, ask how bags and passengers are helped in and out.',
      },
      {
        title: 'Leave room between boats',
        body: 'If you’re coming from Sierpe, treat the passenger boat to Drake Bay and the park tour as separate journeys unless the operator confirms otherwise. A night in Drake first lets you start from the confirmed meeting point; a direct park trip from Sierpe may fit better if you’re not staying in Drake.',
      },
    ],
    sources: [
      {
        label: 'Corcovado Tours — Drake Bay itineraries',
        url: 'https://corcovadotours.com/en/tours-from/drake-bay/',
      },
      {
        label: 'Pacheco Tours — Drake Bay park trips',
        url: 'https://www.pachecotours.com/corco.html',
      },
    ],
    related: ['sirena-vs-san-pedrillo', 'sierpe', 'overnight', 'cano-island'],
  },
  {
    slug: 'puerto-jimenez',
    path: '/from/puerto-jimenez',
    category: 'Departures',
    title: 'Corcovado tours from Puerto Jiménez',
    summary:
      'Take a boat to Sirena for the day or to sleep at the station, or travel by road to Carate for a coastal day hike at La Leona.',
    image: 'forest',
    tours: {
      title: 'Tours departing from Puerto Jiménez',
      intro: 'Compare the Sirena boats on time ashore and where you board. The La Leona day hike uses a different entrance and does not go through to Sirena.',
    },
    facts: [
      { label: 'By boat', value: 'Sirena day and overnight trips' },
      { label: 'By road and on foot', value: 'Carate approach to La Leona' },
      { label: 'Check in writing', value: 'Return point and included transfers' },
    ],
    sections: [
      {
        title: 'Sirena by boat: skip the long approach hike',
        body: 'A boat itinerary can get you to Sirena without walking in from La Leona. You still need to get ashore and walk the station trails. Ask about the landing, walking pace, shaded breaks and the amount of time in the park compared with time on the boat.',
      },
      {
        title: 'Map the Carate and La Leona approach',
        body: 'Carate is the road end for the coastal approach to La Leona. A La Leona day hike is not a through-hike to Sirena. Ask where the vehicle drops you, where the guided walk turns around, and how the route handles heat, sand and any tide-sensitive sections.',
      },
      {
        title: 'Confirm the whole round trip',
        body: 'For a boat tour, confirm the waterfront meeting point rather than assuming hotel pickup. For a walking itinerary, confirm who arranges the Carate transfer and where it leaves you afterward. On a trek that returns by a different route, verify the finish before you leave a vehicle or book your next transfer.',
      },
    ],
    sources: [
      {
        label: 'Osa Wild — Puerto Jiménez to Sirena day trip',
        url: 'https://www.osawild.travel/product/corcovado-one-day-tour-sirena-from-puerto-jimenez',
      },
      {
        label: 'Corcovado Tours — Puerto Jiménez routes',
        url: 'https://corcovadotours.com/en/tours-from/puerto-jimenez/',
      },
      {
        label: 'SINAC — getting to Corcovado National Park',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/comollegar.aspx',
      },
    ],
    related: ['sirena', 'overnight', 'permits', 'drake-bay'],
  },
  {
    slug: 'sierpe',
    path: '/from/sierpe',
    category: 'Departures',
    title: 'Corcovado tours from Sierpe',
    summary:
      'Board in Sierpe for a direct Corcovado day trip, or compare a longer package that pairs a park visit with Drake Bay lodging and Caño Island.',
    image: 'sierpe',
    tours: {
      title: 'Tours departing from Sierpe',
      intro: 'These itineraries start in Sierpe. Look for the station on your booking: the Sirena day trips and the route that lists San Pedrillo are separate options. The multi-day package sleeps in Drake Bay, not at a park station.',
    },
    facts: [
      { label: 'Route to verify', value: 'Direct park itinerary or separate Drake Bay shuttle' },
      { label: 'Park destination', value: 'Confirm Sirena or San Pedrillo by name' },
      { label: 'At the dock', value: 'Confirm check-in, parking and return window' },
    ],
    sections: [
      {
        title: 'Know what you’re boarding',
        body: 'A Sierpe–Drake Bay passenger boat gets you to Drake Bay; that ticket is not a Corcovado tour. A through-booked park itinerary can still call at Drake Bay. Ask if you stay on the same boat, and if you change boats, who is responsible for making the connection.',
      },
      {
        title: 'Put the station on the confirmation',
        body: 'Don’t settle for “Corcovado” as the destination. A Sirena itinerary and a San Pedrillo itinerary mean different walks. If the station is the reason you picked the trip, ask when it can be substituted and what your options are if it changes.',
      },
      {
        title: 'Work backward from the return',
        body: 'Ask where you’ll be dropped off and what return window the operator plans for, including the river leg. Get the departure dock pin and ask whether you can leave a car nearby. If you’re catching onward transport, leave a buffer or stay in Sierpe instead of relying on the earliest quoted return.',
      },
    ],
    sources: [
      {
        label: 'Pacheco Tours — Sierpe to Sirena day itinerary',
        url: 'https://www.pachecotours.com/sirenadaysierpe.html',
      },
      {
        label: 'Corcovado Tours — Sierpe trip options',
        url: 'https://corcovadotours.com/en/tours-from/sierpe/',
      },
    ],
    related: ['sirena-vs-san-pedrillo', 'drake-bay', 'overnight', 'uvita'],
  },
  {
    slug: 'uvita',
    path: '/from/uvita',
    category: 'Departures',
    title: 'Corcovado and Caño Island tours from Uvita',
    summary:
      'Board on the Costa Ballena for a guided hike at San Pedrillo or a snorkeling day at Caño Island, a separate marine reserve.',
    image: 'uvita',
    tours: {
      title: 'Tours departing from Uvita',
      intro: 'Compare two San Pedrillo hikes and one Caño Island snorkeling trip. Caño Island is a separate marine reserve, not part of Corcovado National Park.',
      singleGrid: true,
    },
    facts: [
      { label: 'Corcovado by boat', value: 'Uvita to San Pedrillo' },
      { label: 'Marine reserve by boat', value: 'Uvita to Caño Island' },
      { label: 'Pickup is not the launch', value: 'Ask where you actually board' },
    ],
    sections: [
      {
        title: 'Look for the launch point',
        body: 'Bahía Aventuras describes a Punta Uvita departure for its San Pedrillo trip. On any Uvita listing, ask for both the meeting point and the actual launch point. A hotel pickup in Uvita followed by a drive to Sierpe would be a different travel day from boarding on the Costa Ballena.',
      },
      {
        title: 'Choose a forest hike or a reef day',
        body: 'At San Pedrillo, compare which trails you’ll walk, time ashore and wet landing conditions. For Caño Island, ask about snorkeling conditions, equipment, entry and how you’ll get back on the boat. A Caño Island booking does not include entry to Corcovado.',
      },
      {
        title: 'Ask when the departure is confirmed',
        body: 'An operator may accept a small booking while waiting for enough travelers to run the boat. Ask when you’ll know it’s going ahead, what happens if the group doesn’t fill or conditions change, and when you can reasonably expect to be back.',
      },
    ],
    sources: [
      {
        label: 'Bahía Aventuras — Punta Uvita to Corcovado itinerary',
        url: 'https://www.bahiaaventuras.com/tours/hiking-corcovado-national-park/',
      },
      {
        label: 'SINAC — Isla del Caño Biological Reserve',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/Paginas/IsladelCa%C3%B1o.aspx',
      },
    ],
    related: ['san-pedrillo', 'cano-island', 'sierpe', 'sirena-vs-san-pedrillo'],
  },
  {
    slug: 'sirena',
    path: '/stations/sirena',
    category: 'Stations',
    title: 'Sirena ranger station',
    summary:
      'Sirena is Corcovado’s central station, with lowland trails near rivers and the coast. It rewards a quiet pace and a guide who can explain what you’re seeing, even when the forest is still.',
    image: 'sirena',
    facts: [
      { label: 'Setting', value: 'Lowland forest, rivers and coast' },
      { label: 'Boat trip origins', value: 'Drake Bay, Puerto Jiménez and Sierpe' },
      { label: 'Longer visit', value: 'Station lodging and park entry are separate' },
    ],
    sections: [
      {
        title: 'Give yourself time to look',
        body: 'The local trails pass through forest and toward river margins. Instead of asking how many trails you can cover, tell your guide whether you’d rather stop for birds, watch the canopy or keep moving. Tapirs are part of the wildlife here, but no itinerary can promise one.',
      },
      {
        title: 'A gentle trail can still have a tricky start',
        body: 'Some of Sirena’s local trails are relatively flat, but a boat trip can involve stepping into shallow water and walking over sand. Ask about the landing, mud, distance and breaks as separate questions. Routes that walk in from La Leona or Los Patos are long approaches, not variations of a short station walk.',
      },
      {
        title: 'Compare the time you can actually spend ashore',
        body: 'On a day trip, ask how much guided walking time remains after landing, check-in and meals. For a longer visit, ask what walks the overnight itinerary adds and whether the bed is at Sirena itself. An extra day on a package isn’t always an extra day on these trails.',
      },
    ],
    sources: [
      {
        label: 'SINAC — Sirena sector and trail descriptions',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/SectorSirena.aspx',
      },
      {
        label: 'Two Weeks in Costa Rica — Sirena field guide',
        url: 'https://www.twoweeksincostarica.com/sirena-ranger-station/',
      },
    ],
    related: ['sirena-vs-san-pedrillo', 'overnight', 'drake-bay', 'puerto-jimenez'],
  },
  {
    slug: 'san-pedrillo',
    path: '/stations/san-pedrillo',
    category: 'Stations',
    title: 'San Pedrillo ranger station',
    summary:
      'Compare San Pedrillo day trips from Uvita with two-day treks from Drake Bay that include a night in a forest refuge.',
    image: 'sanPedrillo',
    tours: {
      title: 'San Pedrillo tours',
      intro: 'These six tours include four day trips from Uvita and two refuge treks from Drake Bay. If the card says “confirm,” check which station you’ll visit before booking.',
    },
    facts: [
      { label: 'Setting', value: 'Coastal forest, Río Pargo and waterfall trails' },
      { label: 'Day trips shown', value: 'Four options from Uvita' },
      { label: 'Two-day treks', value: 'From Drake Bay, with a refuge night' },
    ],
    sections: [
      {
        title: 'Choose a departure based on where you’re staying',
        body: 'For a day trip from Uvita, compare where you check in, where you board near Marino Ballena and how much trail time remains after the boat ride. The overnight treks leave early from Drake Bay, so plan to stay there the night before.',
      },
      {
        title: 'Pick a day hike or a two-day refuge trek',
        body: 'Top Trails offers one trek that starts at Sirena and continues to San Pedrillo, and another that focuses on San Pedrillo. Both list a rustic refuge, not a bunk at Sirena ranger station. Ask about distances on your date, river crossings, bedding and the return from Los Planes.',
      },
      {
        title: 'Ask which trail you’ll actually walk',
        body: 'SINAC describes Río Pargo Abajo as mostly flat and Río Pargo Arriba as more irregular, with moderate slopes. La Catarata has uneven sections. Ask which trails are planned, how far you’ll walk in total, and what the guide substitutes if the group or conditions call for a shorter route.',
      },
      {
        title: 'Confirm station changes, waterfalls and whale watching separately',
        body: 'Costa Ballena Explore may switch to Campanario if San Pedrillo is unavailable. A waterfall stop or permission to swim can also change with conditions. Whale watching on the Ballena Aventura crossing is seasonal, and a sighting is never guaranteed.',
      },
    ],
    sources: [
      {
        label: 'SINAC — San Pedrillo sector and trails',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/SectorSanPedrillo.aspx',
      },
      {
        label: 'Top Trails — San Pedrillo Wild Expedition',
        url: 'https://toptrailscorcovado.com/experiences/sanpedrillo-overnight',
      },
      {
        label: 'Top Trails — Sirena and San Pedrillo overnight',
        url: 'https://toptrailscorcovado.com/experiences/sirena-sanpedrillo-overnight',
      },
      {
        label: 'Ballena Aventura — San Pedrillo from Uvita',
        url: 'https://www.ballenaaventura.com/en/tours/Hike-at-San-Pedrillo-Station--Corcovado-National-Park/',
      },
    ],
    related: ['sirena-vs-san-pedrillo', 'drake-bay', 'uvita', 'permits'],
  },
  {
    slug: 'sirena-vs-san-pedrillo',
    path: '/stations/sirena-vs-san-pedrillo',
    category: 'Stations',
    title: 'Sirena vs. San Pedrillo: which station fits your trip?',
    summary:
      'Start with Sirena for patient wildlife watching or San Pedrillo for a more terrain-led forest hike. Where you’re staying and how you handle boats may settle the choice.',
    image: 'wildlife',
    tours: {
      title: 'Compare Sirena and San Pedrillo tours',
      intro: 'Start with the two Drake Bay day trips to compare the stations from the same departure town. Then look at other departures or overnight options if those better fit your plans.',
      groups: [
        {
          title: 'Day trips from Drake Bay',
          intro: 'Same departure town, different trails: compare a Sirena wildlife walk with a San Pedrillo forest hike.',
          experienceIds: ['drake-sirena-day', 'drake-san-pedrillo'],
        },
        {
          title: 'Day trips from Puerto Jiménez and Uvita',
          intro: 'Already staying on the Golfo Dulce or Costa Ballena? Compare a Sirena boat from Puerto Jiménez with a San Pedrillo hike from Uvita.',
          experienceIds: ['puerto-sirena-day', 'uvita-san-pedrillo'],
        },
        {
          title: 'Overnight trips from Drake Bay',
          intro: 'Compare a bunk at Sirena, a refuge trek via San Pedrillo, and a two-station itinerary that also sleeps at a refuge.',
          experienceIds: ['drake-sirena-overnight', 'drake-san-pedrillo-wild-expedition', 'two-stations-refuge'],
        },
      ],
    },
    facts: [
      { label: 'Sirena', value: 'Lowland trails and time to scan for wildlife' },
      { label: 'San Pedrillo', value: 'River and forest trails with variable footing' },
      { label: 'Best tie-breaker', value: 'Door-to-boat effort and usable time ashore' },
    ],
    sections: [
      {
        title: 'Choose what you’d enjoy even without a sighting',
        body: 'Choose Sirena if you’d happily pause often and scan river margins or the canopy. Choose San Pedrillo if the trail, forest and river scenery are enough to make your day. Neither station comes with guaranteed wildlife, and a waterfall isn’t part of every San Pedrillo walk.',
      },
      {
        title: 'Let your base narrow the choice',
        body: 'From Drake Bay, compare actual departures to both stations. From Puerto Jiménez, start with the Sirena boat if you want to avoid a long hike in. From Sierpe, ask whether the tour goes to your chosen station without a separate Drake Bay shuttle. From Uvita, start with direct San Pedrillo examples before considering a change of base.',
      },
      {
        title: 'Check both kinds of physical effort',
        body: 'Ask separately about time on the water, surf at landing, total walking distance and the steepest or slickest part of the selected trail. A flatter station loop doesn’t make boarding easier, and a shorter boat journey doesn’t guarantee a gentler hike.',
      },
      {
        title: 'Compare two written itineraries',
        body: 'For each option, note the exact departure point, time ashore, trail plan and what happens if the station changes. If you’re on the fence, choose the trip with the easier return or the route your whole party can handle comfortably.',
      },
    ],
    sources: [
      {
        label: 'SINAC — Sirena sector',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/SectorSirena.aspx',
      },
      {
        label: 'SINAC — San Pedrillo sector',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/SectorSanPedrillo.aspx',
      },
      {
        label: 'Corcovado Tours — example Drake Bay routes to compare',
        url: 'https://corcovadotours.com/en/tours-from/drake-bay/',
      },
    ],
    related: ['sirena', 'san-pedrillo', 'drake-bay', 'sierpe'],
  },
  {
    slug: 'overnight',
    path: '/overnight/sirena',
    category: 'Overnight',
    title: 'Sirena overnight: sleeping inside Corcovado',
    summary:
      'A night at Sirena buys time in the forest, not hotel comforts. Confirm that your itinerary names the station as your lodging and shows what the extra time lets you do.',
    image: 'sirena',
    facts: [
      { label: 'Night inside the park', value: 'Verify a bed at Sirena station' },
      { label: 'Facilities', value: 'Shared sleeping and bathroom facilities' },
      { label: 'Book together', value: 'Station bed, park entry, guide and transport' },
    ],
    sections: [
      {
        title: 'Ask where you sleep, by name',
        body: 'A two-day Corcovado package can visit Sirena but sleep at a refuge or a lodge elsewhere. Ask for the name and location of each night’s lodging. If you want to sleep inside the park at Sirena, make sure your confirmation explicitly names the station.',
      },
      {
        title: 'Decide if the extra time is worth the shared room',
        body: 'Ask which guided walks take place before day boats arrive or after they leave. An overnight makes sense if you value those quieter windows and can sleep in shared quarters. A day trip plus a lodge may suit you better if private space and a full night’s rest matter more.',
      },
      {
        title: 'Reconcile the bed, permit and trip booking',
        body: 'Sirena lodging and national park entry are separate arrangements. Ask the operator to identify who secures both, which meals and transfers are included, and what happens if only one part is confirmed. Compare what your party will pay in total, including any separately billed items.',
      },
      {
        title: 'Pack for the bunk and the boat',
        body: 'Put a dry change, headlamp and earplugs where you can reach them. Ask what bedding is provided, where you can refill water, and what bag size the transfer can take. Leave the bulk of your luggage at your base if your lodging can store it.',
      },
    ],
    sources: [
      {
        label: 'ADI Corcovado — Sirena accommodation and services',
        url: 'https://adicorcovado.org/en/corcovado/sirena/',
      },
      {
        label: 'ADI Corcovado — lodging reservations',
        url: 'https://adicorcovado.org/en/booking',
      },
      {
        label: 'Top Trails — example two-station itinerary that can use refuge lodging',
        url: 'https://www.toptrailscorcovado.com/experiences/sirena-sanpedrillo-overnight',
      },
    ],
    related: ['sirena', 'permits', 'drake-bay', 'puerto-jimenez'],
  },
  {
    slug: 'cano-island',
    path: '/cano-island',
    category: 'Marine reserve',
    title: 'Caño Island snorkeling and diving trips',
    summary:
      'Isla del Caño is a separate biological reserve off the Osa Peninsula, not a Corcovado station. Plan it as a day on the water with its own reservation and conditions.',
    image: 'cano',
    facts: [
      { label: 'Protected area', value: 'Isla del Caño Biological Reserve' },
      { label: 'Main activities', value: 'Snorkeling and diving in designated areas' },
      { label: 'Entry', value: 'Separate from Corcovado National Park' },
    ],
    sections: [
      {
        title: 'Plan a reef day, not a park hike',
        body: 'The reefs are the reason to go. Ask which water activity you’re booking and how much time is set aside for it. Don’t assume a beach landing, a walk on the island or lunch ashore; ask where the operator expects to stop and what’s permitted for your date.',
      },
      {
        title: 'Check the return to the boat',
        body: 'For snorkeling, ask how you’ll enter the water and climb back aboard, what flotation is provided, and what the guide does if visibility or conditions are poor. For diving, confirm certification and equipment requirements with the dive operator separately.',
      },
      {
        title: 'Separate the reservations in a package',
        body: 'If a Drake Bay package pairs Caño Island with Corcovado, ask who arranges reserve entry, who arranges park entry, and what happens if only one day goes ahead. If both are priorities, give yourself a buffer day rather than counting on a tight connection afterward.',
      },
    ],
    sources: [
      {
        label: 'SINAC — Isla del Caño Biological Reserve',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/Paginas/IsladelCa%C3%B1o.aspx',
      },
    ],
    related: ['drake-bay', 'sierpe', 'permits'],
  },
  {
    slug: 'permits',
    path: '/permits-and-guides',
    category: 'Park logistics',
    title: 'Corcovado National Park permits and guides',
    summary:
      'A place on a tour, entry to the park and a Sirena bed are different confirmations. Know which one you’re paying for, who arranges the others and which sector your booking covers.',
    image: 'forest',
    facts: [
      { label: 'Park entry authority', value: 'SINAC / Osa Conservation Area (ACOSA)' },
      { label: 'Guide planning', value: 'Plan for an authorized guide; verify by route' },
      { label: 'Sirena lodging', value: 'Separate from park admission' },
    ],
    sections: [
      {
        title: 'Use the official reservation channel for your sector',
        body: 'Look up Corcovado in the SINAC reservation directory and follow the instructions for your sector and dates, rather than assuming a generic online ticket covers your route. If an operator handles entry, ask it to confirm the station and entry date in writing.',
      },
      {
        title: 'Can you visit without a guide?',
        body: 'Plan with an authorized guide unless ACOSA confirms that your exact sector, trail and date allow otherwise. Public guidance isn’t uniform across all routes, so don’t carry a rule you read for a short station visit over to a through-hike.',
      },
      {
        title: 'Ask what your tour confirmation covers',
        body: 'Check whether park entry, the guide, transport and any meals are included or billed separately. For Sirena overnight, get station lodging confirmed as well. If a permit or a bed isn’t secured, find out what can be changed or refunded before committing to onward travel.',
      },
      {
        title: 'Verify again if the itinerary changes',
        body: 'If an operator changes your station, entry date or direction of travel, ask it to reconfirm the entry and guiding arrangements for the replacement. For any restriction or closure affecting your dates, verify with SINAC or ACOSA rather than relying on a notice from another season.',
      },
    ],
    sources: [
      {
        label: 'SINAC — protected-area reservation directory',
        url: 'https://www.sinac.go.cr/ES/resvlinea/Paginas/default.aspx',
      },
      {
        label: 'SINAC — Corcovado National Park guidance',
        url: 'https://www.sinac.go.cr/ES/ac/acosa/pnc/Paginas/default.aspx',
      },
      {
        label: 'Visit Costa Rica — Corcovado visitor guidance',
        url: 'https://www.visitcostarica.com/where-to-go/protected-areas/corcovado-national-park',
      },
      {
        label: 'ADI Corcovado — Sirena lodging reservations',
        url: 'https://adicorcovado.org/en/booking',
      },
    ],
    related: ['overnight', 'sirena', 'san-pedrillo', 'cano-island'],
  },
];
