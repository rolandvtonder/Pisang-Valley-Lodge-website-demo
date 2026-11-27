/**
 * All copy and business facts live here. Edit this file to change rates,
 * contact details, rooms, activities or FAQs; every page reads from it.
 */
import type {PhotoKey} from './photos';

export const site = {
  name: 'Piesang Valley Lodge',
  shortName: 'PVL',
  tagline: 'A whale of a view',
  url: 'https://www.pvl.co.za',
  description:
    'Owner-run lodge with six log-cabin en-suite rooms, a pool and 15 acres of indigenous garden in Piesang Valley, Plettenberg Bay on the Garden Route. 1.4 km from the beach. Book direct.',
  phone: '+27 72 519 0244',
  phoneHref: 'tel:+27725190244',
  landline: '+27 44 533 6283',
  landlineHref: 'tel:+27445336283',
  whatsappHref: 'https://wa.me/27725190244',
  email: 'info@pvl.co.za',
  address: {
    street: 'Piesang Valley Road',
    postBox: 'PO Box 1677',
    locality: 'Plettenberg Bay',
    region: 'Western Cape',
    postalCode: '6600',
    country: 'ZA',
    countryName: 'South Africa',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piesang+Valley+Lodge+Plettenberg+Bay',
  mapsEmbed: 'https://maps.google.com/maps?q=Piesang%20Valley%20Lodge%2C%20Plettenberg%20Bay&z=13&output=embed',
  social: {
    facebook: 'https://www.facebook.com/Piesangvalleylodge/',
    googleReviews: 'https://www.google.com/maps/search/?api=1&query=Piesang+Valley+Lodge+Plettenberg+Bay',
  },
  rating: {value: 4.6, count: 129, source: 'Google'},
};

/**
 * NightsBridge booking engine. It accepts ?startdate=YYYY-MM-DD&enddate=YYYY-MM-DD
 * (checked against the live engine), so the date bar opens it with the
 * guest's dates already filled in.
 */
export const booking = {
  engineUrl: 'https://book.nightsbridge.com/11206',
  link(start?: string, end?: string) {
    if (!start || !end) return this.engineUrl;
    return `${this.engineUrl}?startdate=${start}&enddate=${end}`;
  },
  minNightsNote: 'We recommend a minimum stay of two nights. No single supplements or one-night bookings from 15 December to 10 January.',
};

export type NavItem = {label: string; href: string};

export const nav: NavItem[] = [
  {label: 'Home', href: '/'},
  {label: 'Rooms', href: '/rooms/'},
  {label: 'The Lodge', href: '/the-lodge/'},
  {label: 'Activities', href: '/activities/'},
  {label: 'Plett Guide', href: '/plettenberg-bay/'},
  {label: 'Gallery', href: '/gallery/'},
  {label: 'Reviews', href: '/reviews/'},
  {label: 'FAQ', href: '/faq/'},
  {label: 'Contact', href: '/contact/'},
  {label: 'Book', href: '/book/'},
];

/** Headline lines; `i` lines are set in italic. */
export const hero = {
  lines: [{t: 'Wake up in the'}, {t: 'Valley.', i: true}, {t: 'Wander down to the'}, {t: 'Bay', i: true}],
  body: 'Six log-cabin rooms on fifteen acres of indigenous garden in Piesang Valley, Plettenberg Bay. 1.4 km from the beach, a world away from the crowds.',
  slides: ['poolDeckValley', 'lodgeSunrise', 'lodgeMainHouse', 'balconyView', 'deckValleyView'] as PhotoKey[],
};

export type Room = {
  slug: string;
  name: string;
  nameLines: [string, string];
  rooms: string;
  summary: string;
  description: string[];
  beds: string;
  sleeps: string;
  children: string;
  bathroom: string;
  views: string;
  /** Rack rate per night for two, from NightsBridge. null = shown as "on request". */
  fromRate: number | null;
  features: string[];
  photos: PhotoKey[];
  tint: string;
};

const allRooms = [
  'Private entrance and patio with outdoor furniture',
  'Percale cotton linen',
  'Tea and coffee tray',
  'Bar fridge',
  'Hairdryer',
  'In-room safe',
  'Free Wi-Fi',
  'Non-smoking',
];

export const rooms: Room[] = [
  {
    slug: 'spacious-twin-king-room',
    name: 'Spacious Twin/King Room',
    nameLines: ['Spacious', 'Twin/King'],
    rooms: 'Rooms 1, 2 & 3',
    summary: 'Our largest rooms: vaulted timber ceilings, wooden floors and doors opening onto a private patio over the valley, garden and pool.',
    description: [
      'The three Spacious Twin/King Rooms are the heart of the lodge. Each sits under a high, vaulted timber ceiling, with honey-coloured wooden floors, earthy rugs and French doors that open straight onto your own patio.',
      'Wake to birdsong from the indigenous garden, take your coffee outside and watch the light come up over Piesang Valley. The pool is a few steps across the lawn and the nearest beach is 1.4 km away.',
      'Choose a king-size bed or two twin beds when you book. Each room has an en-suite shower and everything you need for a slow, unhurried stay on the Garden Route.',
    ],
    beds: 'King-size or twin beds',
    sleeps: '2 adults',
    children: 'Best suited to couples and friends',
    bathroom: 'En-suite shower',
    views: 'Valley, garden and pool',
    fromRate: 2770,
    features: allRooms,
    photos: ['spaciousKing1', 'spaciousKing2', 'spaciousKing3', 'spaciousKing4', 'spaciousKing5', 'roomPrivatePatio'],
    tint: '#9c5326',
  },
  {
    slug: 'twin-king-room',
    name: 'Twin/King Room',
    nameLines: ['Twin/King', 'Room'],
    rooms: 'Garden wing',
    summary: 'A light, white-washed timber room with garden views and space for an extra child up to 12 years old.',
    description: [
      'Our Twin/King Room pairs white-washed timber walls with crisp linen and warm burgundy accents. French doors open to a private patio looking over the garden and across the valley.',
      'There is space for an extra child up to the age of 12, which makes it a good choice for a small family who want one room rather than two.',
      'Choose a king-size bed or twin beds. The en-suite has a shower, and you have a tea and coffee tray, hairdryer and safe in the room.',
    ],
    beds: 'King-size or twin beds',
    sleeps: '2 adults + 1 child under 12',
    children: 'One extra child up to 12 years',
    bathroom: 'En-suite shower',
    views: 'Valley and garden',
    fromRate: null,
    features: [...allRooms, 'Space for an extra child'],
    photos: ['twinKing1', 'twinKing2', 'twinKing3', 'bathroom'],
    tint: '#5f6d22',
  },
  {
    slug: 'family-room',
    name: 'Family Room',
    nameLines: ['Family', 'Room'],
    rooms: 'Room with adjoining bunk room',
    summary: 'A king or twin room with a separate adjoining bedroom with bunk beds for children under 12, and a full en-suite bathroom.',
    description: [
      'The Family Room gives parents and children their own space. The main bedroom has a king-size or twin beds and a full en-suite bathroom, and a separate adjoining bedroom has bunk beds for children under 12.',
      'Step out onto your private patio and the lawn, garden and pool are right there: room for the kids to run while you sit with a coffee and the view.',
      'Plettenberg Bay is one of South Africa’s favourite family holiday towns. Beaches, Monkeyland, Birds of Eden and the elephant sanctuary are all an easy drive away.',
    ],
    beds: 'King-size or twin beds + bunk beds',
    sleeps: '2 adults + 2 children under 12',
    children: 'Children under 12 in the bunk room',
    bathroom: 'Full en-suite bathroom',
    views: 'Valley, garden and pool',
    fromRate: 3320,
    features: [...allRooms, 'Adjoining children’s bunk room'],
    photos: ['familyRoom', 'familyBunks', 'gardenPath', 'poolDeckValley'],
    tint: '#1d4a59',
  },
  {
    slug: 'double-twin-room',
    name: 'Double/Twin Room',
    nameLines: ['Double/Twin', 'Room'],
    rooms: 'Adults only',
    summary: 'A quiet, adults-only room with a king-size or twin beds, en-suite shower and views across the valley, garden and pool.',
    description: [
      'The Double/Twin Room is a calm, adults-only retreat. Natural timber, white linen and a striped rug keep it simple and comfortable; the window and patio look out over the garden, the pool and the valley beyond.',
      'It is a favourite for couples on a Garden Route road trip: close enough to Plett’s beaches and restaurants, far enough to hear only the birds at night.',
      'You can choose a king-size bed or two twin beds. The room sleeps a maximum of two adults.',
    ],
    beds: 'King-size or twin beds',
    sleeps: '2 adults',
    children: 'No children',
    bathroom: 'En-suite shower',
    views: 'Valley, garden and pool',
    fromRate: 2300,
    features: allRooms,
    photos: ['doubleTwin1', 'doubleTwin2', 'bathroom', 'balconyView'],
    tint: '#2b3a2c',
  },
];

export const amenities = [
  {icon: 'wifi', label: 'Free Wi-Fi'},
  {icon: 'coffee', label: 'Farm-style breakfast'},
  {icon: 'parking', label: 'Free parking'},
  {icon: 'pool', label: 'Outdoor pool & sundeck'},
  {icon: 'child', label: 'Child friendly'},
  {icon: 'flame', label: 'Braai facilities'},
  {icon: 'sofa', label: 'Guest lounge with TV'},
  {icon: 'leaf', label: '15 acres of garden'},
] as const;

export type Activity = {name: string; text: string; url?: string};
export type ActivityGroup = {id: string; title: string; intro: string; photo: PhotoKey; items: Activity[]};

export const activities: ActivityGroup[] = [
  {
    id: 'ocean',
    title: 'Ocean & bay',
    intro: 'Plettenberg Bay is famous for its marine life. Southern right and humpback whales pass through in season, and dolphins and seals are here all year.',
    photo: 'oceanGlitter',
    items: [
      {name: 'Whale & dolphin watching', text: 'Licensed boat-based trips with Ocean Safaris get you close to whales, dolphins and seals in the bay.'},
      {name: 'Sea kayaking', text: 'Paddle with Dolphin Adventures on a two-hour guided trip, with departures at 9am, 12pm and 3pm. They also rent surfboards.'},
      {name: 'Swimming with seals', text: 'Snorkel with the Cape fur seal colony at Robberg, an unforgettable morning in the water.'},
      {name: 'Stand-up paddling', text: 'Plett SUP offers stand-up paddle lessons and board rentals around the bay.'},
      {name: 'Fishing', text: 'Rock and surf fishing along the coast, or a deep-sea charter out of Central Beach.'},
    ],
  },
  {
    id: 'wildlife',
    title: 'Wildlife & sanctuaries',
    intro: 'Within a short drive of the lodge are some of the Garden Route’s best-loved wildlife experiences, ideal for families.',
    photo: 'knysnaTuraco',
    items: [
      {name: 'Plettenberg Bay Game Reserve', text: 'Game drives and horse-back safaris to see rhino, giraffe, buffalo, hippo and plains game, a short drive from town.'},
      {name: 'The Elephant Sanctuary', text: 'Walk trunk-in-hand with rescued African elephants and learn about their care.'},
      {name: 'Monkeyland & Birds of Eden', text: 'A free-roaming primate sanctuary and one of the world’s largest free-flight aviaries, side by side at The Crags.'},
      {name: 'Tenikwa Wildlife Centre', text: 'Wildlife awareness centre and rehabilitation work with big cats and indigenous animals.'},
      {name: 'Jukani Wildlife Sanctuary', text: 'A sanctuary for big cats and predators that cannot be released to the wild.'},
    ],
  },
  {
    id: 'adventure',
    title: 'Adrenaline',
    intro: 'The Tsitsikamma side of the bay is the adventure capital of the Garden Route.',
    photo: 'forestTrail',
    items: [
      {name: 'Bloukrans Bungy', text: 'Face Adrenalin’s 216 m bungy from the Bloukrans Bridge, one of the highest commercial bridge bungy jumps in the world.'},
      {name: 'Tsitsikamma Canopy Tours', text: 'Glide between platforms high in the indigenous forest canopy.'},
      {name: 'Ziplining', text: 'Zip lines across the forested river gorges of the Tsitsikamma.'},
      {name: 'Skydiving', text: 'Tandem skydives over the bay, with Robberg and the Tsitsikamma mountains below you.'},
    ],
  },
  {
    id: 'golf',
    title: 'Golf',
    intro: 'Piesang Valley Lodge borders the Plettenberg Bay Country Club, and some of South Africa’s best courses are within an easy drive.',
    photo: 'gardenTree',
    items: [
      {name: 'Plettenberg Bay Country Club', text: 'An 18-hole, par-72 parkland course right next to the lodge, about five minutes from Plett central.'},
      {name: 'Goose Valley Golf Club', text: 'A Gary Player-designed links-style course on the banks of the Keurbooms River.'},
      {name: 'Knysna & George', text: 'Make a day of it at the championship courses around Knysna and George, along the Garden Route.'},
    ],
  },
];

export type GuidePage = {
  slug: string;
  title: string;
  menuTitle: string;
  headline: {t: string; i?: boolean}[];
  description: string;
  photo: PhotoKey;
  photos: PhotoKey[];
  intro: string;
  sections: {title: string; body: string[]}[];
};

export const guide: GuidePage[] = [
  {
    slug: 'beaches',
    title: 'Plettenberg Bay Beaches',
    menuTitle: 'Beaches',
    headline: [{t: 'Plett’s'}, {t: 'Beaches', i: true}],
    description: 'A guide to the best beaches in Plettenberg Bay, from Robberg Beach and Central Beach to Lookout, Keurboomstrand and Nature’s Valley: all an easy drive from Piesang Valley Lodge.',
    photo: 'robbergIslandBeach',
    photos: ['robbergIslandBeach', 'plettBayView', 'plettDawnSea'],
    intro: 'Plettenberg Bay has some of the finest swimming beaches in South Africa: long, golden and backed by the Tsitsikamma mountains. The nearest beach is just 1.4 km from the lodge.',
    sections: [
      {title: 'Robberg Beach', body: ['A long sweep of sand stretching from town towards the Robberg peninsula. It is quieter than Central Beach, wonderful for long walks at low tide, and the closest beach to Piesang Valley.']},
      {title: 'Central Beach', body: ['The heart of Plett, with Beacon Island at one end and the ski-boats launching through the surf. Restaurants and coffee shops are a short stroll away, and it is the starting point for most whale-watching and fishing trips.']},
      {title: 'Lookout Beach', body: ['On the eastern side of town where the Keurbooms lagoon meets the sea. Families love the lagoon for gentle swimming and paddling, and the dunes make for beautiful sunset walks.']},
      {title: 'Keurboomstrand', body: ['A few minutes east of Plett, with Arch Rock, rock pools and wide open sand. A favourite for picnics and a quieter day at the sea.']},
      {title: 'Nature’s Valley', body: ['Around half an hour east along the scenic Groot River Pass. A tiny village where indigenous forest runs down to a lagoon and an empty beach, part of the Garden Route National Park.']},
      {title: 'Beach tips', body: ['Swim at lifeguarded beaches during the season and look out for the flags. The water is warmest from December to March. Ask us for the best beach for the day’s wind direction: we are always happy to help.']},
    ],
  },
  {
    slug: 'robberg-nature-reserve',
    title: 'Robberg Nature Reserve',
    menuTitle: 'Robberg',
    headline: [{t: 'Robberg'}, {t: 'Peninsula', i: true}],
    description: 'Hiking Robberg Nature Reserve near Piesang Valley Lodge: the Gap, Witsand and Point trails, the Cape fur seal colony, The Island and tips for your visit to Plettenberg Bay’s most famous landmark.',
    photo: 'robbergCliffs',
    photos: ['robbergCliffs', 'robbergTrail', 'robbergPoint', 'robbergCoastline'],
    intro: 'The Robberg peninsula juts out into the Indian Ocean just south of Plettenberg Bay. It is a nature reserve and marine protected area, and its cliff-top trails are some of the most spectacular walks on the Garden Route.',
    sections: [
      {title: 'The trails', body: ['There are three main circular routes. The short Gap circuit (about 2 km) gives you a taste of the cliffs. The Witsand circuit (about 5.5 km) crosses to the dune on the northern side. The full Point circuit (about 9 km) takes you all the way round the peninsula and is a proper half-day hike over rocks and sand. Wear good shoes, take water and allow plenty of time.']},
      {title: 'Seals, whales and dolphins', body: ['A colony of Cape fur seals lives on the rocks at Robberg, and from the cliffs you will often see dolphins in the bay. Between roughly June and November, look out for whales passing close to shore.']},
      {title: 'The Island', body: ['The Island is linked to the peninsula by a sand bar (a tombolo), with a beach on either side. It is a beautiful place to stop, swim in calm conditions and have lunch on the way round.']},
      {title: 'Ancient history', body: ['Nelson Bay Cave, on the peninsula, is an important archaeological site where people lived for thousands of years. An information display tells its story.']},
      {title: 'Visiting tips', body: ['The reserve is run by CapeNature, who charge a conservation fee and set the gate times: check their current hours before you go. Some trail sections close at high tide and in big swells, so start early. It is a short drive from the lodge, and we can pack you a picnic list of where to stop.']},
    ],
  },
  {
    slug: 'scenic-drives',
    title: 'Garden Route Scenic Drives',
    menuTitle: 'Scenic drives',
    headline: [{t: 'Garden Route'}, {t: 'Scenic Drives', i: true}],
    description: 'Day trips and scenic drives from Plettenberg Bay: Knysna Heads, Nature’s Valley, Storms River Mouth in Tsitsikamma, Bloukrans Bridge, Kranshoek and Prince Alfred’s Pass. Base yourself at Piesang Valley Lodge.',
    photo: 'bayMountains',
    photos: ['bayMountains', 'forestTrail', 'plettSunset'],
    intro: 'Piesang Valley Lodge sits in the middle of the Garden Route, so the best of the coast is a day trip away in either direction. These are our favourite drives.',
    sections: [
      {title: 'Knysna & the Heads', body: ['About 30 minutes west. Walk up to the viewpoint on the Knysna Heads, take a lagoon cruise, try the oysters at the waterfront, and walk in the indigenous Knysna forest on the way back.']},
      {title: 'Kranshoek & Harkerville', body: ['Between Plett and Knysna, a turn-off through the forest leads to the Kranshoek viewpoint, high above a rugged stretch of coast, with forest walks nearby.']},
      {title: 'Nature’s Valley & the Groot River Pass', body: ['Head east and take the old road down the Groot River Pass through deep forest to Nature’s Valley: lagoon, beach and a famous little tea garden.']},
      {title: 'Bloukrans Bridge & Tsitsikamma', body: ['Continue east to the Bloukrans Bridge (and its bungy) and on to Storms River Mouth in the Tsitsikamma section of the Garden Route National Park. Cross the suspension bridge over the river mouth and walk the start of the Otter Trail. Allow a full day.']},
      {title: 'Prince Alfred’s Pass', body: ['For the adventurous: a historic gravel pass built by Thomas Bain, winding from near Knysna over the Outeniqua mountains towards Uniondale. Check road conditions first.']},
    ],
  },
];

export const faqs: {q: string; a: string}[] = [
  {q: 'Where is Piesang Valley Lodge?', a: 'On Piesang Valley Road in Plettenberg Bay, Western Cape, on the Garden Route of South Africa. The lodge borders the Plettenberg Bay Country Club and is about 1.4 km from the nearest beach.'},
  {q: 'How do I book?', a: 'Book directly through our secure online booking system: choose your dates on any page and press “Check availability”. You will see live availability and rates for every room. You can also call or WhatsApp us on +27 72 519 0244 or email info@pvl.co.za.'},
  {q: 'Is there a minimum stay?', a: 'We recommend a minimum stay of two nights to really enjoy the area. There are no single supplements or one-night bookings from 15 December to 10 January.'},
  {q: 'Is breakfast available?', a: 'Yes. A farm-style breakfast is served on the patio overlooking the garden and valley. Your booking confirmation shows whether breakfast is included in your rate.'},
  {q: 'Do you welcome children?', a: 'Yes. Our Family Room has an adjoining bunk-bed room for children under 12, and the Twin/King Room has space for one extra child up to 12. The Double/Twin Room is for adults only.'},
  {q: 'Is there Wi-Fi and parking?', a: 'Free Wi-Fi is available, and there is free on-site parking for guests.'},
  {q: 'What facilities are there?', a: 'An outdoor swimming pool with a sundeck, a guest lounge with TV and a guest fridge, braai facilities, and 15 acres of indigenous garden full of birdlife. Every room has its own private entrance and patio.'},
  {q: 'What is the cancellation policy?', a: 'The cancellation and payment terms for your rate are shown clearly in the booking system before you pay. If anything is unclear, contact us and we will help.'},
  {q: 'How far is the airport?', a: 'George Airport is the closest major airport, roughly an hour and a quarter’s drive west along the N2. Port Elizabeth (Gqeberha) is about three hours east.'},
  {q: 'What is there to do nearby?', a: 'Beaches, Robberg Nature Reserve, whale and dolphin watching, sea kayaking, the Plettenberg Bay Game Reserve, Monkeyland, Birds of Eden, the elephant sanctuary, golf, and the Bloukrans bungy. See our Activities and Plett Guide pages for ideas.'},
];

/**
 * Guest reviews to show on the site. Paste your favourite reviews here
 * (with the guest's permission) and they appear on the home and reviews
 * pages. Left empty, those sections show the Google rating and links only.
 */
export const testimonials: {quote: string; name: string; from?: string; source?: string}[] = [];
