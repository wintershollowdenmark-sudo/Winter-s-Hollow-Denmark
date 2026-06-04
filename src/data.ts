/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, CocktailItem, Testimonial, FunctionPackage, GalleryItem } from './types';

export const FOOD_ITEMS: MenuItem[] = [
  {
    id: 'food_1',
    name: 'Glazed Venison Medallions',
    description: 'Tender locally-sourced Great Southern venison, rich cherry-merlot reduction, silky parsnip purée, subtle gold leaf accents, and wild foraged forest mushrooms.',
    price: 49,
    category: 'mains',
    dietary: ['GF', 'NF'],
    isSignature: true,
    image: '/src/assets/images/signature_dish_1780585977862.png'
  },
  {
    id: 'food_2',
    name: 'Albany Rock Oyster Trio',
    description: 'Freshly shucked oysters from neighboring Albany coastal waters, served with a delicate finger lime and gin granita, seaweed dust, and native watercress.',
    price: 24,
    category: 'starters',
    dietary: ['GF', 'DF', 'NF'],
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_3',
    name: 'Hollow Flame Ribeye',
    description: '45-day dry-aged premium pasture-fed steak grilled over Western Australian redgum fire, crowned with rich black garlic compound butter and crispy salt-baked shallots.',
    price: 54,
    category: 'mains',
    dietary: ['NF'],
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_4',
    name: 'Beetroot & Native Botanicals',
    description: 'Salt-roasted local organic beetroot, whipped macadamia "feta", wild saltbush, pickled mustard seeds, roasted heirloom carrots, and a native peppermint tree drizzle.',
    price: 22,
    category: 'starters',
    dietary: ['GF', 'V', 'VG', 'DF'],
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_5',
    name: 'Pan-Seared Southern Ocean Snapper',
    description: 'Wild snapper fillet caught in the Southern Ocean off Denmark coastal currents, served over shaved fennel, local butter beans, samphire, and a light saffron seafood broth.',
    price: 42,
    category: 'mains',
    dietary: ['GF', 'NF'],
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_6',
    name: 'Wild Mushroom Gnocchi',
    description: 'Handmade pan-fried potato gnocchi, local pine mushrooms, Great Southern black truffle paste, white wine cream emulsion, sage, and shaved vintage pecorino.',
    price: 36,
    category: 'mains',
    dietary: ['V', 'NF'],
    image: 'https://images.unsplash.com/photo-1621961424579-f155683462f4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_7',
    name: 'Gold Leaf Salted Caramel Pot',
    description: 'Decadent dark chocolate ganache, rich, flaky Murray River salted caramel center, edible 24k gold leaf details, hazelnuts, and local double cream.',
    price: 18,
    category: 'desserts',
    dietary: ['V', 'GF'],
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_8',
    name: 'Flambéed Orchard Pear',
    description: 'Local Denmark organic pear poached with star anise and local pinot noir, flambéed tableside, served with wild vanilla bean ice cream and almond lace cookie.',
    price: 16,
    category: 'desserts',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_9',
    name: 'Charred Broccolini & Bush Dukkah',
    description: 'Tender local broccolini wok-fired over woodcoal embers, tossed in roasted native bush dukkah seeds and premium cold pressed olive oil.',
    price: 14,
    category: 'sides',
    dietary: ['GF', 'V', 'VG', 'DF'],
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'food_10',
    name: 'Redgum Smoked Potatoes',
    description: 'Crispy duck-fat roasted local potatoes infused gently with redgum smoke, seasoned with hand-harvested wild rosemary salt.',
    price: 12,
    category: 'sides',
    dietary: ['GF', 'DF', 'NF'],
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600'
  }
];

export const COCKTAIL_ITEMS: CocktailItem[] = [
  {
    id: 'cocktail_1',
    name: "Winter's Hearth",
    price: 24,
    ingredients: ['Peated Scotch Whisky', 'WA Honey Nectar', 'Fresh Lemon Juice', 'Aromatic Ginger Foam', 'Smoked Rosemary'],
    description: 'Our signature elixir. A perfect balance of peat smoke and Denmark wildflower honey, infused with warm ginger and finished under a cloche filled with aromatic redgum smoke.',
    category: 'signature',
    flavorProfile: 'Woody, Smoky & Sweet',
    glassware: 'Crystal Rocks Glass',
    isFeatured: true,
    image: '/src/assets/images/crystal_cocktail_1780585998657.png'
  },
  {
    id: 'cocktail_2',
    name: 'Karri Forest Martini',
    price: 22,
    ingredients: ['Native Botanical Gin', 'Dry Vermouth', 'Foraged Peppermint Gum Leaf Essence', 'Pickled Mountain Pepperberry'],
    description: 'Inspired by the grand Karri trees defining Denmark. Crisp, highly botanical, with a cool herbal finish that mimics a walk through the morning forest mist.',
    category: 'signature',
    flavorProfile: 'Crisp, Herbal & Botanical',
    glassware: 'Elegant Crystal Coupe',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cocktail_3',
    name: 'The Golden Hollow Orchard',
    price: 23,
    ingredients: ['Oloroso Sherry', '24k Gold-infused Apple Brandy', 'Local Spiced Cider Reduction', 'Lemon Juice', 'Spiced Bitters'],
    description: 'A tribute to the vibrant local orchards of the South West. Deep, golden brandy core spiced elegantly with native cinnamon-myrtle and real gold shimmer flakes.',
    category: 'seasonal',
    flavorProfile: 'Decadent, Rich & Fruit-Forward',
    glassware: 'Gold-Rimmed Goblet',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cocktail_4',
    name: 'Salted Rosemary Negroni',
    price: 22,
    ingredients: ['Blood Orange Gin', 'Campari Bitter', 'Sweet Vermouth', 'Sea Salt Spritz', 'Charred Rosemary Sprig'],
    description: 'A coastal twist on the classic bitter-sweet masterpiece. Enhanced with a hint of Southern Ocean sea salt mist to lock in the herbal profile of local rosemary.',
    category: 'classics',
    flavorProfile: 'Bitter, Herbaceous & Bold',
    glassware: 'Lowball Tumbler',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cocktail_5',
    name: 'Plum & Peppermint Temperance',
    price: 15,
    ingredients: ['Seedlip Spice 94', 'Wild Plum Shrub', 'Native Peppermint Tea', 'Agave Nectar', 'Sparkling Spring Water'],
    description: 'A complex, completely non-alcoholic signature drink highlighting sweet-tart plum shrub balanced smoothly with cooling native forest peppermint.',
    category: 'temperance',
    flavorProfile: 'Tart, Tart-Sweet & Effervescent',
    glassware: 'Delicate Flute',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review_1',
    author: 'Eleanor Vance',
    rating: 5,
    text: "Absolutely breathtaking. The blue and gold physical aesthetics make you feel like you've walked into a high-society dining sanctuary in the middle of Denmark's forest. The smoked whisky cocktail was sheer theatre, and the venison medallions melted in my mouth. A regional Western Australia masterpiece.",
    source: 'Google',
    date: '2026-05-12',
    tags: ['Atmosphere', 'Mixology', 'Fine Dining']
  },
  {
    id: 'review_2',
    author: 'Dr. Marcus Rowe',
    rating: 5,
    text: "We host corporate delegates from Perth often, and Winter's Hollow has immediately become our go-to private venue. We booked a private Dinner Party for 16 guests and the experience was flawless. Unbelievable selection of local Great Southern wines and cocktails.",
    source: 'Direct',
    date: '2026-04-29',
    tags: ['Functions', 'Local Wines', 'Service']
  },
  {
    id: 'review_3',
    author: 'Sarah Jenkins',
    rating: 5,
    text: "An absolute gem of regional WA. Denmark has long needed a sophisticated, premium cocktail lounge with world-class standard dining. Welcoming, beautiful modern cozy lights, and incredible detail in every dish. Highly recommend getting the Oyster Trio followed by the Ribeye!",
    source: 'Local',
    date: '2026-06-02',
    tags: ['Ambience', 'Seafood', 'Steak']
  },
  {
    id: 'review_4',
    author: 'Thomas Wright',
    rating: 5,
    text: "As a cocktail enthusiast who travels globally, the Karri Forest Martini is easily one of the most clever, aromatic craft mixtures I have tasted in years. Beautiful modern venue structure, wonderful professional staff, and excellent pacing.",
    source: 'Google',
    date: '2026-05-24',
    tags: ['Cocktails', 'Atmosphere']
  }
];

export const FUNCTION_PACKAGES: FunctionPackage[] = [
  {
    id: 'party_1',
    title: 'Hollow Sanctum Private Buyout',
    tagline: 'Exclusive hire of the entire establishment for grand milestones and professional evenings.',
    minGuests: 15,
    maxGuests: 45,
    basePricePerPerson: 160,
    features: [
      'Entire space buyout (dining room & cocktail bar lounge)',
      'Dedicated host, floor attendants, and principal mixologist',
      'Crafted 4-course bespoke menu by our Head Chef',
      'Customized premium welcome cocktail on arrival',
      'Integration points for acoustic performers & speech equipment'
    ],
    description: 'Transform the entire venue into your private lodge. Ideal for milestones, boutique wedding celebrations, elegant corporate retreats, and immersive food-and-wine events.',
    inclusions: [
      'Tailored menu curated to dietary specifications',
      'All white-glove setup including gold table accent stylings',
      'Ambient custom track music controls',
      'Full consultation with our Head Sommelier'
    ]
  },
  {
    id: 'party_2',
    title: 'The Intimate Hearth Gathering',
    tagline: 'Private table buyout near the main fireplace with customized package options.',
    minGuests: 10,
    maxGuests: 18,
    basePricePerPerson: 110,
    features: [
      'Semi-private reservation of our Hearth banquette area',
      '3-course curated menu focusing on Western Australian woodcoal specials',
      'Signature cocktail flights selection',
      'Premium shared grazing boards to start'
    ],
    description: 'Enjoy the warmth of our physical venue with your close family or business partners. Settle in for a long, relaxed evening of shared stories, world-class local cuisine, and outstanding service.',
    inclusions: [
      'Dedicated service captain',
      'Customized physical name cards',
      'Flexible beverage options (on-consumption tab or per-head package)',
      'Vegetarian and gluten-free variations integrated seamlessly'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal_1',
    title: 'Atmospheric Private Lounge',
    category: 'atmosphere',
    url: '/src/assets/images/hero_bg_1780585961044.png',
    description: 'The cozy, deep navy and matte black physical layout showcasing modern pendant lighting and cozy settings.'
  },
  {
    id: 'gal_2',
    title: 'Signature Venison Medallions',
    category: 'food',
    url: '/src/assets/images/signature_dish_1780585977862.png',
    description: 'Locally-sourced Great Southern venison served on custom dark glaze plates.'
  },
  {
    id: 'gal_3',
    title: "The Winter's Hearth Smoke Ritual",
    category: 'cocktails',
    url: '/src/assets/images/crystal_cocktail_1780585998657.png',
    description: 'Handcrafted craft cocktail wood-smoked under a cloche glass at the bar.'
  },
  {
    id: 'gal_4',
    title: 'Function Dining Settings',
    category: 'gatherings',
    url: '/src/assets/images/private_event_1780586015268.png',
    description: 'Elegantly arranged banquet setup for a high-end private client function.'
  },
  {
    id: 'gal_5',
    title: 'Albany Rock Oysters Prep',
    category: 'food',
    url: 'https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&q=80&w=800',
    description: 'Oysters shucked with gin-infusions.’'
  },
  {
    id: 'gal_6',
    title: 'Cozy Fireplace Alcove',
    category: 'atmosphere',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    description: 'A cozy corner where local timber fire and premium leather seats reside.'
  },
  {
    id: 'gal_7',
    title: 'Karri Forest Martini Close-up',
    category: 'cocktails',
    url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    description: 'Botanical gin martini garnished with organic bush foliage.'
  },
  {
    id: 'gal_8',
    title: 'Toast to Intimate Connections',
    category: 'gatherings',
    url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800',
    description: 'Perfect corporate gatherings and celebratory events.'
  }
];
