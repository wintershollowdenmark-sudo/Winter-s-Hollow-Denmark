/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts' | 'sides';
  dietary: ('GF' | 'V' | 'VG' | 'DF' | 'NF')[]; // Gluten Free, Vegetarian, Vegan, Dairy Free, Nut Free
  spicy?: boolean;
  isSignature?: boolean;
  image?: string;
}

export interface CocktailItem {
  id: string;
  name: string;
  price: number;
  ingredients: string[];
  description: string;
  category: 'signature' | 'seasonal' | 'classics' | 'temperance'; // temperance = non-alcoholic
  flavorProfile: string; // e.g. "Smoky & Sweet", "Crisp & Botanical"
  glassware: string; // e.g. "Crystal Coupe", "Amber Tumbler"
  isFeatured?: boolean;
  image?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
  source: 'Google' | 'Direct' | 'Local';
  date: string;
  tags?: string[];
}

export interface FunctionPackage {
  id: string;
  title: string;
  tagline: string;
  minGuests: number;
  maxGuests: number;
  basePricePerPerson: number;
  features: string[];
  description: string;
  inclusions: string[];
}

export interface Reservation {
  id: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
  dietaryRequests: string;
  seatingPreference: 'main-hall' | 'hollow-bar' | 'cozy-hearth' | 'no-preference';
  specialOccasion?: string;
  nowBookItCode?: string; // Simulates real-world NowBookIt integration token
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'atmosphere' | 'food' | 'cocktails' | 'gatherings';
  url: string;
  description: string;
}
