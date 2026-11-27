/**
 * Every photo on the site, with its alt text. Astro turns each into
 * responsive WebP/AVIF at build time, so the originals can stay full size.
 */
import type {ImageMetadata} from 'astro';

import poolDeckValley from '../assets/photos/pool-deck-valley.jpg';
import lodgeMainHouse from '../assets/photos/lodge-main-house.jpg';
import lodgeCabinsLawn from '../assets/photos/lodge-cabins-lawn.jpg';
import guestLounge from '../assets/photos/guest-lounge.jpg';
import patioLounge from '../assets/photos/patio-lounge.jpg';
import deckValleyView from '../assets/photos/deck-valley-view.jpg';
import piesangValley from '../assets/photos/piesang-valley.jpg';
import gardenPath from '../assets/photos/garden-path.jpg';
import gardenTree from '../assets/photos/garden-tree.jpg';
import gardenPoolTrees from '../assets/photos/garden-pool-trees.jpg';
import balconyView from '../assets/photos/balcony-view.jpg';
import roomPrivatePatio from '../assets/photos/room-private-patio.jpg';
import bathroom from '../assets/photos/bathroom.jpg';
import familyBunks from '../assets/photos/family-bunks.jpg';
import familyRoom from '../assets/photos/family-room.jpg';
import spaciousKing1 from '../assets/photos/spacious-king-1.jpg';
import spaciousKing2 from '../assets/photos/spacious-king-2.jpg';
import spaciousKing3 from '../assets/photos/spacious-king-3.jpg';
import spaciousKing4 from '../assets/photos/spacious-king-4.jpg';
import spaciousKing5 from '../assets/photos/spacious-king-5.jpg';
import doubleTwin1 from '../assets/photos/double-twin-1.jpg';
import doubleTwin2 from '../assets/photos/double-twin-2.jpg';
import twinKing1 from '../assets/photos/twin-king-1.jpg';
import twinKing2 from '../assets/photos/twin-king-2.jpg';
import twinKing3 from '../assets/photos/twin-king-3.jpg';
import lodgeSunrise from '../assets/photos/lodge-sunrise.jpg';
import plettDawnSea from '../assets/photos/plett-dawn-sea.jpg';
import knysnaTuraco from '../assets/photos/knysna-turaco.jpg';
import kingfisher from '../assets/photos/brown-hooded-kingfisher.jpg';
import robbergIslandBeach from '../assets/photos/robberg-island-beach.jpg';
import robbergCoastline from '../assets/photos/robberg-coastline.jpg';
import robbergCliffs from '../assets/photos/robberg-cliffs.jpg';
import robbergPoint from '../assets/photos/robberg-point.jpg';
import robbergTrail from '../assets/photos/robberg-trail.jpg';
import plettSunset from '../assets/photos/plett-sunset.jpg';
import plettBayView from '../assets/photos/plett-bay-view.jpg';
import bayMountains from '../assets/photos/bay-mountains.jpg';
import oceanGlitter from '../assets/photos/ocean-glitter.jpg';
import forestTrail from '../assets/photos/forest-trail.jpg';
import gardenBlossom from '../assets/photos/garden-blossom.jpg';
import gardenDaisies from '../assets/photos/garden-daisies.jpg';
import gardenBenchView from '../assets/photos/garden-bench-view.jpg';

export type Photo = {src: ImageMetadata; alt: string};

const p = (src: ImageMetadata, alt: string): Photo => ({src, alt});

export const photos = {
  poolDeckValley: p(poolDeckValley, 'Swimming pool and timber sundeck with loungers, looking out over the green Piesang Valley'),
  lodgeMainHouse: p(lodgeMainHouse, 'The timber main house of Piesang Valley Lodge with its covered veranda and lawn'),
  lodgeCabinsLawn: p(lodgeCabinsLawn, 'Log-cabin guest rooms with private steps and patios opening onto the lawn'),
  guestLounge: p(guestLounge, 'Guest lounge with leather sofas, a fireplace and terracotta floors'),
  patioLounge: p(patioLounge, 'Covered patio with wicker chairs overlooking the garden and valley'),
  deckValleyView: p(deckValleyView, 'View from a timber deck across the lawn and indigenous bush of the valley'),
  piesangValley: p(piesangValley, 'Piesang Valley stretching towards the sea under a clear blue sky'),
  gardenPath: p(gardenPath, 'Stepping-stone path across the lawn between the cabins'),
  gardenTree: p(gardenTree, 'A large shade tree on the lawn with the valley hills behind'),
  gardenPoolTrees: p(gardenPoolTrees, 'Tall trees and indigenous garden around the swimming pool'),
  balconyView: p(balconyView, 'Deck chair on a private balcony looking across the valley to the sea'),
  roomPrivatePatio: p(roomPrivatePatio, 'Private timber patio with a deck chair outside a guest room'),
  bathroom: p(bathroom, 'En-suite bathroom with twin vessel basins and a walk-in shower'),
  familyBunks: p(familyBunks, 'Children’s bunk-bed room adjoining the Family Room'),
  familyRoom: p(familyRoom, 'Family Room with a king-size bed, white-washed timber and burgundy cushions'),
  spaciousKing1: p(spaciousKing1, 'Spacious Twin/King Room with a vaulted timber ceiling and doors to the patio'),
  spaciousKing2: p(spaciousKing2, 'Spacious Twin/King Room with king bed, bedside lamps and striped rug'),
  spaciousKing3: p(spaciousKing3, 'Sunlit Spacious Twin/King Room with wooden floors and garden views'),
  spaciousKing4: p(spaciousKing4, 'King bed and dark-wood wardrobe in a Spacious Twin/King Room'),
  spaciousKing5: p(spaciousKing5, 'Spacious Twin/King Room opening onto its private patio'),
  doubleTwin1: p(doubleTwin1, 'Double/Twin Room with a king bed, white-washed walls and a window onto the garden'),
  doubleTwin2: p(doubleTwin2, 'Double/Twin Room with crisp white linen and a red striped rug'),
  twinKing1: p(twinKing1, 'Twin/King Room with king bed, wardrobe and a writing desk by the window'),
  twinKing2: p(twinKing2, 'Twin/King Room with timber walls and burgundy scatter cushions'),
  twinKing3: p(twinKing3, 'Twin/King Room with French doors opening to the garden'),
  lodgeSunrise: p(lodgeSunrise, 'Sunrise over the lodge buildings among the trees of Piesang Valley'),
  plettDawnSea: p(plettDawnSea, 'Dawn over the ocean at Plettenberg Bay with Robberg on the horizon'),
  knysnaTuraco: p(knysnaTuraco, 'A Knysna turaco perched in a tree in the lodge garden'),
  kingfisher: p(kingfisher, 'A brown-hooded kingfisher perched at the lodge'),
  robbergIslandBeach: p(robbergIslandBeach, 'The Island and sandy beach at Robberg Nature Reserve'),
  robbergCoastline: p(robbergCoastline, 'Waves breaking on the rocky Robberg coastline'),
  robbergCliffs: p(robbergCliffs, 'The cliffs of the Robberg peninsula above a deep blue sea'),
  robbergPoint: p(robbergPoint, 'Turquoise surf around the Island at Robberg'),
  robbergTrail: p(robbergTrail, 'Wooden steps of the Robberg hiking trail through coastal fynbos'),
  plettSunset: p(plettSunset, 'The sun setting over the sea beyond the Robberg peninsula'),
  plettBayView: p(plettBayView, 'Plettenberg Bay seen from the Robberg cliffs'),
  bayMountains: p(bayMountains, 'The bay with the Tsitsikamma mountains on the horizon'),
  oceanGlitter: p(oceanGlitter, 'Sunlight glittering on the Indian Ocean below the cliffs'),
  forestTrail: p(forestTrail, 'A shaded forest trail through Garden Route bush'),
  gardenBlossom: p(gardenBlossom, 'A flowering shrub in full pink-white blossom in the lodge garden'),
  gardenDaisies: p(gardenDaisies, 'Purple and yellow daisies flowering in the garden'),
  gardenBenchView: p(gardenBenchView, 'Wooden table and benches on the lawn under a tree, with mountain views'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
