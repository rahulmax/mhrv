export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  methods: ('brushing' | 'dipping' | 'wiping' | 'spraying')[];
  metals: ('MS' | 'SS' | 'AL' | 'Cast Iron')[];
  mixRatio: string;
  isHero: boolean;
  category: '3-in-1' | 'eco' | 'specialty';
  color: string;
  treatmentSchedule: string[];
}

export const products: Product[] = [
  {
    slug: 'instaphos-3-in-1-excel',
    name: 'InstaPhos 3-in-1 Excel',
    tagline: 'Degreaser + Deruster + Instant Phosphatiser',
    description:
      'The ultimate 3-in-1 solution for brushing and wiping applications. Removes oil, rust, and forms a zinc phosphate coating in one step — ideal for on-site and small-batch powder coating preparation.',
    methods: ['brushing', 'wiping'],
    metals: ['MS', 'SS'],
    mixRatio: '1:1',
    isHero: true,
    category: '3-in-1',
    color: '#F59E0B',
    treatmentSchedule: [
      'Shake the can well before use',
      'Transfer required quantity to a plastic container',
      'Mix 1:1 with water',
      'Brush or wipe the surface thoroughly',
      'Oil and rust are removed within minutes',
      'Zinc phosphate coating forms at 3–5 microns thickness',
      'Dry the treated surface in shade',
      'Apply powder coating once surface is 100% dry',
    ],
  },
  {
    slug: 'instaphos-3-in-1-supreme',
    name: 'InstaPhos 3-in-1 Supreme',
    tagline: 'Degreaser + Deruster + Instant Phosphatiser',
    description:
      'Designed for dipping applications, Supreme handles bulk processing with ease. Submerge articles in a prepared bath for complete degreasing, derusting, and phosphating in a single tank process.',
    methods: ['dipping', 'wiping'],
    metals: ['MS', 'SS'],
    mixRatio: '1:1 or 1:2',
    isHero: true,
    category: '3-in-1',
    color: '#3B82F6',
    treatmentSchedule: [
      'Prepare bath with 1:1 or 1:2 ratio in FRP/plastic/polypropylene tank',
      'Submerge articles in the solution for 5–7 minutes',
      'Remove and wipe with a dry cotton cloth',
      'Dry the treated surface in shade',
      'Apply powder coating once surface is completely dry',
    ],
  },
  {
    slug: 'instaphos-eco',
    name: 'InstaPhos Eco',
    tagline: 'Deruster/Rust Converter cum Instant Phosphatiser',
    description:
      'An eco-friendly deruster and rust converter that doubles as an instant phosphatiser. Available for both dipping and brushing methods, suitable for mild steel, stainless steel, and aluminium substrates.',
    methods: ['dipping', 'brushing'],
    metals: ['MS', 'SS', 'AL'],
    mixRatio: 'As directed',
    isHero: false,
    category: 'eco',
    color: '#EF4444',
    treatmentSchedule: [
      'Dipping method: Degrease and wash the surface',
      'Dip articles for 3–5 minutes',
      'Dry with hot air at 35–40°C',
      'Film sets at 3–5 microns thickness',
      'Brushing method: Wash the surface clean',
      'Brush or spray the solution evenly',
      'Wait 5–10 minutes for reaction',
      'Wash off loose rust residue',
      'Apply a second coat by brushing',
      'Dry the surface and apply powder coating',
    ],
  },
  {
    slug: 'instaphos-eco-stp',
    name: 'InstaPhos Eco S.T.P.',
    tagline: 'Degreaser-Deruster cum Instant Phosphatiser — Single Tank Process',
    description:
      'Engineered for single tank processing, Eco S.T.P. combines degreasing, derusting, and phosphating into one bath. Perfect for workshops looking to simplify their pre-treatment line with minimal space and equipment.',
    methods: ['brushing', 'wiping', 'dipping'],
    metals: ['MS', 'SS'],
    mixRatio: 'As directed',
    isHero: false,
    category: 'eco',
    color: '#10B981',
    treatmentSchedule: [
      'Prepare single tank bath as per recommended concentration',
      'Submerge or apply solution to articles',
      'Allow reaction time as directed',
      'Remove and dry the treated surface',
      'Apply powder coating once fully dry',
    ],
  },
  {
    slug: 'instaphos-eco-ttp',
    name: 'InstaPhos Eco T.T.P.',
    tagline: 'Three Tank Treatment Process — Zinc Phosphatiser',
    description:
      'A professional-grade zinc phosphatiser designed for three-tank treatment lines. Ideal for industrial setups requiring structured multi-stage pre-treatment for consistent, high-quality phosphate coatings.',
    methods: ['dipping'],
    metals: ['MS', 'SS'],
    mixRatio: 'As directed',
    isHero: false,
    category: 'eco',
    color: '#8B5CF6',
    treatmentSchedule: [
      'Set up three-tank line with prescribed concentrations',
      'Tank 1: Degreasing and derusting bath',
      'Tank 2: Water rinse',
      'Tank 3: Zinc phosphating bath',
      'Dry treated articles and apply powder coating',
    ],
  },
  {
    slug: 'instaphos-eco-btp',
    name: 'InstaPhos Eco B.T.P.',
    tagline: 'Black Tint Zinc Phosphatiser',
    description:
      'A specialty black tint zinc phosphatiser designed for cast iron, TMT bars, pneumatic valves, tools, bolts, and nuts. Delivers a distinctive dark phosphate finish with excellent corrosion resistance.',
    methods: ['dipping', 'wiping'],
    metals: ['Cast Iron'],
    mixRatio: 'As directed',
    isHero: false,
    category: 'specialty',
    color: '#1F2937',
    treatmentSchedule: [
      'Prepare bath as per recommended concentration',
      'Dip or wipe articles with the solution',
      'Allow reaction time for black tint formation',
      'Rinse and dry the treated surface',
      'Suitable for cast iron, TMT bars, pneumatic valves, tools, bolts, and nuts',
    ],
  },
  {
    slug: 'instaphos-aloom',
    name: 'InstaPhos Aloom',
    tagline: 'Phosphatiser for Aluminium & Hindalium Powder Coating',
    description:
      'Specially formulated for aluminium and hindalium substrates. Provides optimal surface preparation for powder coating adhesion on non-ferrous metals.',
    methods: ['dipping'],
    metals: ['AL'],
    mixRatio: '1:2',
    isHero: false,
    category: 'specialty',
    color: '#06B6D4',
    treatmentSchedule: [
      'Mix 1:2 with water in a suitable container',
      'Dip aluminium/hindalium articles for 3–5 minutes',
      'Wash in fresh water after treatment',
      'Dry in shade or sunlight',
      'Apply powder coating once surface is completely dry',
    ],
  },
  {
    slug: 'rs-terminator',
    name: 'R S Terminator',
    tagline: 'Rust/Scale Remover and De-scaler',
    description:
      'A powerful rust and scale remover for heavily corroded or scaled surfaces. Strips away rust, mill scale, and oxide layers to prepare metal for further treatment or coating.',
    methods: ['dipping'],
    metals: ['MS', 'SS'],
    mixRatio: '1:3',
    isHero: false,
    category: 'specialty',
    color: '#F97316',
    treatmentSchedule: [
      'Mix 1:3 with water in FRP or plastic tank',
      'Dip articles for 5–7 minutes',
      'Remove and wash thoroughly with water',
    ],
  },
  {
    slug: 'electro-degreaser',
    name: 'Electro Degreaser',
    tagline: 'Alkaline Degreaser for 7-Tank Process Lines',
    description:
      'An alkaline formulation designed for degreasing in industrial 7-tank process lines. Effectively removes oil, grease, and contaminants from metal surfaces before phosphating and coating.',
    methods: ['dipping'],
    metals: ['MS', 'SS'],
    mixRatio: '1:3',
    isHero: false,
    category: 'specialty',
    color: '#14B8A6',
    treatmentSchedule: [
      'Mix 1:3 with water in the degreasing tank',
      'Dip articles for 15–30 minutes',
      'Rinse in fresh water before proceeding to next tank',
    ],
  },
];
