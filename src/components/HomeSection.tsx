/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, ChevronRight, Clock, Star, Compass, Instagram, Utensils, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FOOD_ITEMS, COCKTAIL_ITEMS } from '../data';

interface HomeSectionProps {
  setTab: (tab: string) => void;
}

export default function HomeSection({ setTab }: HomeSectionProps) {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroSlides = [
    {
      image: '/src/assets/images/hero_bg_1780585961044.png',
      tagline: 'INTIMATE GATHERINGS • SENSATIONAL FLAVORS',
      title: "Winter's Hollow Denmark",
      desc: 'An atmosphere-driven dining experience and craft cocktail lounge in the heart of the Great Southern, Western Australia.'
    },
    {
      image: '/src/assets/images/signature_dish_1780585977862.png',
      tagline: 'PREMIUM LOCAL INGREDIENTS',
      title: 'Artisanal Gastronomy',
      desc: 'Highlighting Denmark farm-to-table organic provisions, coastal oysters, and premium aged wild game with absolute precision.'
    },
    {
      image: '/src/assets/images/crystal_cocktail_1780585998657.png',
      tagline: 'SMOKED BOTANICAL MIXOLOGY',
      title: 'Avant-Garde Libations',
      desc: 'Craft elixirs cooled with ice sars, infused with native pine-mint shrubs, and smoked gently with charred local redgum wood.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div id="home-sec-root" className="min-h-screen bg-editorial-bg text-editorial-text font-sans">
      
      {/* 1. Cinematic Hero Section with Image Slider Carousel */}
      <div id="hero-slider-container" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-editorial-bg">
        {/* Background Image Slideshow with Ken Burns Effect */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroSlides[currentHeroSlide].image})` }}
            >
              {/* Luxury Vignette overlays styled to match the editorial background */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#11100f]/60 via-[#11100f]/40 to-editorial-bg"></div>
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-editorial-bg to-transparent"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hero Content Overlay */}
        <div id="hero-foreground-content" className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8 mt-12 space-y-6">
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs uppercase sm:text-sm tracking-[0.4em] text-editorial-gold font-sans font-bold"
          >
            {heroSlides[currentHeroSlide].tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-tight text-white font-bold leading-none"
          >
            {heroSlides[currentHeroSlide].title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-sm sm:text-base md:text-lg text-white/80 font-serif max-w-2xl mx-auto leading-relaxed font-light"
          >
            {heroSlides[currentHeroSlide].desc}
          </motion.p>

          {/* Dual CTAs for Conversion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center font-sans tracking-widest pt-4"
          >
            <button
              id="hero-book-now-cta"
              onClick={() => setTab('bookings')}
              className="w-full sm:w-auto bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold uppercase py-4 px-10 rounded transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3 text-xs tracking-widest border border-editorial-gold cursor-pointer"
            >
              <Calendar className="w-4.5 h-4.5 text-editorial-bg" />
              <span>Book A Table</span>
            </button>

            <button
              id="hero-view-menu-cta"
              onClick={() => setTab('menu')}
              className="w-full sm:w-auto border border-editorial-border bg-editorial-card/35 hover:bg-editorial-card text-editorial-text font-bold uppercase py-4 px-10 rounded transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 text-xs tracking-widest cursor-pointer hover:border-editorial-gold"
            >
              <span>Explore Menus</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Carousel Slide Indicators */}
        <div id="slide-indicators" className="absolute bottom-10 left-50 translate-x-[-50%] flex space-x-3 z-10">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroSlide(idx)}
              className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                currentHeroSlide === idx ? 'w-10 bg-editorial-gold' : 'w-4 bg-editorial-border/40 hover:bg-editorial-border'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 2. Visual Venue & Atmosphere Narrative */}
      <section id="venue-atmosphere" className="py-20 md:py-28 px-4 bg-editorial-card border-t border-b border-editorial-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Frame Block (Venues Colors: Blue, Matte Black, Gold detailing) */}
            <div id="venue-visual-frame" className="lg:col-span-6 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-editorial-gold/30 rounded"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-editorial-gold/30 rounded"></div>
              <div className="relative rounded overflow-hidden border border-editorial-border bg-editorial-bg shadow-2xl">
                <img
                  src="/src/assets/images/hero_bg_1780585961044.png"
                  alt="Winter's Hollow Physical Lounge Interior"
                  className="w-full h-[400px] object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                  id="atmosphere-story-img"
                />
                
                {/* Physical Venue Palette Accent Labels */}
                <div className="absolute bottom-4 left-4 right-4 bg-editorial-bg/95 border border-editorial-border px-5 py-3 rounded backdrop-blur-md flex items-center justify-between text-xs font-sans tracking-wider">
                  <span className="text-editorial-gold font-semibold uppercase text-[10px]">The Venues Palette</span>
                  <div className="flex space-x-2">
                    <span className="w-3.5 h-3.5 rounded-full border border-editorial-border bg-[#0d2244]" title="Deep Navy Blue Walls"></span>
                    <span className="w-3.5 h-3.5 rounded-full border border-editorial-border bg-black" title="Matte Black Accents"></span>
                    <span className="w-3.5 h-3.5 rounded-full border border-editorial-border bg-editorial-gold" title="Warm Gold Highlights"></span>
                    <span className="w-3.5 h-3.5 rounded-full border border-editorial-border bg-orange-100" title="Soft Timbers & Linens"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Content copy */}
            <div id="venue-text-story" className="lg:col-span-6 space-y-6">
              <p className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold flex items-center gap-2">
                <Compass className="w-4 h-4 text-editorial-gold animate-spin" style={{ animationDuration: '6s' }} />
                <span>WESTERN AUSTRALIA&apos;S COZY HIDEAWAY</span>
              </p>
              
              <h2 className="text-3xl sm:text-4xl font-serif text-editorial-text font-bold tracking-tight">
                Where the Giants Whisper & Comfort Resides
              </h2>
              
              <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
                Nestled on the rugged coastlines and ancient giant timber belts of Denmark, Western Australia, 
                <strong className="text-editorial-text font-medium"> Winter&apos;s Hollow</strong> is an atmosphere-driven sanctuary 
                dedicated to the art of dining.
              </p>
              
              <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
                Our physical venue is painted in deep blue, anchored by matte black steel fixtures and brought to life in woodcoal s s under glowing gold lighting fixtures. The air smells of charred redgum wood, rosemary-spiced citrus, and slow-melting malt. It is premium yet heart-warmingly welcoming—a hideaway to lose track of time.
              </p>

              {/* Dynamic highlights badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-editorial-border font-sans">
                <div className="flex items-start gap-3">
                  <div className="bg-editorial-gold/10 p-2.5 rounded text-editorial-gold">
                    <Utensils className="w-5 h-5 text-editorial-gold" />
                  </div>
                  <div>
                    <h4 className="text-editorial-text font-serif font-bold text-sm">Great Southern Sourcing</h4>
                    <p className="text-editorial-muted text-xs mt-0.5 font-light leading-snug">Sustainable land & oceanic artisan trades.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-editorial-gold/10 p-2.5 rounded text-editorial-gold">
                    <Award className="w-5 h-5 text-editorial-gold" />
                  </div>
                  <div>
                    <h4 className="text-editorial-text font-serif font-bold text-sm">Fine Fine Mixology</h4>
                    <p className="text-editorial-muted text-xs mt-0.5 font-light leading-snug">Hand-pressed native forest botanical tinctures.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 font-sans">
                <button
                  id="read-our-story-btn"
                  onClick={() => setTab('about')}
                  className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-editorial-gold font-sans font-bold hover:text-editorial-text transition-colors cursor-pointer"
                >
                  <span>Read our story & philosophy</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Featured Chef's Plates Carousels */}
      <section id="featured-dishes-showcase" className="py-20 md:py-28 px-4 bg-editorial-bg relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-editorial-border pb-8">
            <div className="max-w-xl">
              <p className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold">FROM OUR WOODCOALS & KITCHENS</p>
              <h2 className="text-3xl sm:text-4xl font-serif text-editorial-text font-bold tracking-tight mt-1">Featured Gastronomical Plates</h2>
              <p className="text-editorial-muted font-sans text-xs mt-3 font-light leading-relaxed">
                A brief overview of our seasonal selections, carefully constructed around locally produced delicacies and seasonal oceanic s.
              </p>
            </div>
            
            <button
              id="featured-dishes-view-all"
              onClick={() => setTab('menu')}
              className="mt-6 md:mt-0 px-5 py-2.5 border border-editorial-border hover:border-editorial-gold hover:text-editorial-gold text-editorial-text rounded text-xs uppercase font-sans tracking-widest font-semibold transition-colors cursor-pointer"
            >
              View Full Food Menu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FOOD_ITEMS.filter(it => it.isSignature).slice(0, 3).map((item) => (
              <div 
                key={item.id} 
                id={`featured-dish-${item.id}`}
                className="group bg-editorial-card rounded overflow-hidden border border-editorial-border hover:border-editorial-gold/30 transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-editorial-bg/25 group-hover:bg-editorial-bg/5 transition-colors z-10"></div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 right-4 z-20 bg-editorial-gold text-editorial-bg font-sans text-[9px] font-bold px-3 py-1 uppercase rounded tracking-widest">
                    Signature Choice
                  </span>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline border-b border-editorial-border/40 pb-2">
                      <h3 className="text-base font-serif text-editorial-text group-hover:text-editorial-gold transition-colors font-bold">
                        {item.name}
                      </h3>
                      <span className="text-editorial-gold font-mono font-bold text-sm">${item.price}</span>
                    </div>
                    <p className="text-editorial-muted text-xs font-sans font-light leading-relaxed min-h-[40px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 pt-4 mt-4 border-t border-editorial-border/40">
                    {item.dietary.map((diet) => (
                      <span key={diet} className="text-[9px] font-sans px-2 py-0.5 bg-editorial-bg text-editorial-muted font-bold rounded tracking-wide border border-editorial-border">
                        {diet}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Cocktail Experience & Bar Showcase */}
      <section id="featured-cocktails-showcase" className="py-20 md:py-28 px-4 bg-editorial-card border-t border-b border-editorial-border relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div id="cocktail-lounge-intro" className="lg:col-span-5 space-y-6 lg:pr-4">
              <p className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold">THE ART OF MIXOLOGY</p>
              
              <h2 className="text-3xl sm:text-4xl font-serif text-editorial-text font-bold tracking-tight">
                Pouring Warmth For Freezing Souls
              </h2>
              
              <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
                Our cocktails are not drinks; they are storytellers. We blend premium small-batch distilleries with local, hand-harvested native Australian ingredients.
              </p>
              
              <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
                Enjoy a curated signature series including smoked oak single malts, botanic sloe gin, and customized botanical shrubs simmered slow on local ovens.
              </p>

              <div className="space-y-3.5 pt-3 text-xs text-editorial-muted font-sans">
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-editorial-gold fill-editorial-gold flex-shrink-0" />
                  <span>Themed wood-smoked cloche s</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-editorial-gold fill-editorial-gold flex-shrink-0" />
                  <span>Crystal crystal slow-melt ice</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-editorial-gold fill-editorial-gold flex-shrink-0" />
                  <span>Fully curated botanical non-alcoholic selection</span>
                </div>
              </div>

              <div className="pt-4 font-sans">
                <button
                  id="cocktails-view-menu-btn"
                  onClick={() => setTab('menu')}
                  className="bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold text-xs tracking-widest uppercase px-6 py-3.5 rounded transition-all duration-300 shadow-md inline-flex items-center gap-2 border border-editorial-gold cursor-pointer"
                >
                  <span>Explore Cocktail Menu</span>
                  <ChevronRight className="w-4 h-4 text-editorial-bg" />
                </button>
              </div>
            </div>

            <div id="cocktail-dynamic-preview" className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                {COCKTAIL_ITEMS.slice(0, 2).map((cocktail) => (
                  <div 
                    key={cocktail.id}
                    id={`featured-cocktail-${cocktail.id}`}
                    className="group bg-editorial-bg rounded overflow-hidden border border-editorial-border hover:border-editorial-gold/30 transition-all duration-300 shadow-sm"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img
                        src={cocktail.image}
                        alt={cocktail.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-editorial-bg to-transparent"></div>
                      <span className="absolute bottom-3 left-4 bg-editorial-gold/10 text-editorial-gold border border-editorial-gold/20 text-[9px] font-sans font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                        {cocktail.flavorProfile}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex justify-between items-baseline border-b border-editorial-border/40 pb-1.5">
                        <h4 className="text-base text-editorial-text font-serif font-bold">{cocktail.name}</h4>
                        <span className="text-editorial-gold font-mono font-bold text-sm">${cocktail.price}</span>
                      </div>
                      <p className="text-editorial-muted font-sans text-xs leading-relaxed font-light min-h-[48px]">
                        {cocktail.description}
                      </p>
                      <div className="text-[10px] uppercase tracking-wider font-sans text-editorial-muted/70 pt-2 border-t border-editorial-border/40 flex items-center gap-1.5 justify-between">
                        <span>Serve: {cocktail.glassware}</span>
                        <span className="text-editorial-gold font-bold">{cocktail.category}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Interactive Reviews Preview Hub */}
      <section id="home-reviews-preview" className="py-20 px-4 bg-editorial-bg">
        <div className="max-w-5xl mx-auto text-center space-y-10">
          <div className="space-y-2">
            <p className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold">GUEST VOICES</p>
            <h2 className="text-3xl font-serif text-editorial-text font-bold tracking-tight">Earning Acclaim Across Regional WA</h2>
          </div>

          <div id="preview-review-card" className="bg-editorial-card border border-editorial-gold/20 rounded p-8 md:p-12 shadow-xl relative max-w-3xl mx-auto">
            <div className="absolute top-6 left-6 text-editorial-gold/10 font-serif text-8xl leading-none select-none">“</div>
            
            <div className="space-y-5">
              <div className="flex justify-center space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-editorial-gold text-editorial-gold" />
                ))}
              </div>
              
              <p className="text-lg md:text-xl text-editorial-text font-serif leading-relaxed italic">
                “Absolutely breathtaking. The blue and gold physical aesthetics make you feel like you&apos;ve walked into a high-society dining sanctuary in Denmark. The smoked whisky cocktail was sheer theatre.”
              </p>
              
              <div className="pt-4">
                <p className="text-editorial-text font-sans font-bold">Eleanor Vance</p>
                <p className="text-editorial-muted text-[10px] uppercase tracking-widest mt-1 font-sans">Verified Diner — June 2026</p>
              </div>
            </div>
          </div>

          <div className="pt-2 font-sans">
            <button
              id="view-all-testimonials"
              onClick={() => setTab('reviews')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-editorial-gold font-sans font-bold hover:text-editorial-text transition-colors cursor-pointer"
            >
              <span>Read verified guest experiences</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Tourism & Local South-West Context */}
      <section id="denmark-wa-tourism" className="py-16 md:py-24 px-4 bg-editorial-card border-t border-b border-editorial-border">
        <div className="max-w-7xl mx-auto">
          <div className="bg-editorial-bg border border-editorial-border rounded p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-12 xl:col-span-6 space-y-6">
                <span className="bg-editorial-gold/10 text-editorial-gold border border-editorial-gold/20 text-xs font-sans font-bold px-3 py-1.5 uppercase rounded tracking-widest inline-flex items-center gap-2">
                  <Compass className="w-4 h-4 text-editorial-gold" />
                  <span>Denmark Tourist Highlight</span>
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-serif text-editorial-text font-bold tracking-tight">
                  Settle In After Wandering Through The Giants
                </h3>
                
                <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light font-sans">
                  Denmark, Western Australia, is home to the majestic Valley of the Giants tingle forests, the crystalline turquoise basins of Greens Pool and Elephant Rocks, and the winding serene Denmark River. 
                </p>
                
                <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light font-sans">
                  Whether you spent the day trekking through tree canopy walks, bathing off coastal boulders, or exploring the wineries of Mount Shadforth, <strong className="text-editorial-gold font-normal">Winter&apos;s Hollow</strong> is the perfect dining venue to complete your Great Southern excursion. We offer a cozy, shelter-haven atmosphere to transition from the cool ocean mist into ambient dining warmness.
                </p>

                <div className="pt-2">
                  <button
                    id="find-our-directions"
                    onClick={() => setTab('contact')}
                    className="border border-editorial-border hover:border-editorial-gold text-editorial-muted hover:text-editorial-gold font-sans font-bold py-3.5 px-6 rounded text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    Get GPS Coordinates
                  </button>
                </div>
              </div>

              {/* Tourism grid mockup */}
              <div className="lg:col-span-12 xl:col-span-6 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded overflow-hidden border border-editorial-border transition-transform duration-300 hover:scale-[1.02] bg-editorial-card shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=400" 
                      alt="Denmark Coastline greens pool" 
                      className="w-full h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-3 text-[9px] font-sans text-editorial-muted text-center uppercase tracking-wider font-semibold">
                      Coastal Green Basins
                    </div>
                  </div>
                  <div className="rounded overflow-hidden border border-editorial-border transition-transform duration-300 hover:scale-[1.02] bg-editorial-card shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=400" 
                      alt="Local Great Southern Vineyard" 
                      className="w-full h-44 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-3 text-[9px] font-sans text-editorial-muted text-center uppercase tracking-wider font-semibold">
                      Scenic Valleys & Vines
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <div className="rounded overflow-hidden border border-editorial-border transition-transform duration-300 hover:scale-[1.02] bg-editorial-card shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400" 
                      alt="Valley of the Giants Tingle Canopy" 
                      className="w-full h-44 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-3 text-[9px] font-sans text-editorial-muted text-center uppercase tracking-wider font-semibold">
                      Tingle Forest Canopy
                    </div>
                  </div>
                  <div className="rounded overflow-hidden border border-editorial-border transition-transform duration-300 hover:scale-[1.02] bg-editorial-card shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=400" 
                      alt="Great Southern Local Cheeses" 
                      className="w-full h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-3 text-[9px] font-sans text-editorial-muted text-center uppercase tracking-wider font-semibold">
                      Artisanal Food Sourcing
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7. Book Now Conversion Banner */}
      <section id="main-book-now-banner" className="py-24 px-4 bg-editorial-card relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex py-1 px-4 rounded-full bg-editorial-gold/10 border border-editorial-gold/20 text-[10px] font-sans text-editorial-gold uppercase tracking-widest font-bold">
            RESERVATIONS OPEN FOR WINTER
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-serif text-editorial-text font-bold tracking-tight max-w-2xl mx-auto leading-tight">
            Reserve Your Place In The Hearth Light
          </h2>
          
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto leading-relaxed font-light">
            Due to our intimate seating arrangements and atmosphere-focused service guidelines, weekend seats fill up quickly. Secure your reservation easily today.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4 text-xs tracking-widest font-sans">
            <button
              id="banner-book-table-btn"
              onClick={() => setTab('bookings')}
              className="bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold uppercase py-4 px-10 rounded transition-all duration-300 border border-editorial-gold cursor-pointer"
            >
              Secure Table via NowBookIt
            </button>
            <button
              id="banner-functions-inquire-btn"
              onClick={() => setTab('functions')}
              className="border border-editorial-border hover:border-editorial-gold text-editorial-muted hover:text-editorial-gold py-4 px-10 rounded uppercase font-semibold transition-all duration-300 cursor-pointer"
            >
              Private Party Inquiries
            </button>
          </div>

          <div className="pt-6 text-[10px] text-editorial-muted font-sans flex flex-wrap justify-center gap-6">
            <span>• No booking deposit required for standard sittings</span>
            <span>• Fully customizable dietary alternatives</span>
            <span>• Accessible entrance accommodated</span>
          </div>
        </div>
      </section>

      {/* 8. Instagram Social Media Feed simulation */}
      <section id="instagram-simulation-gallery" className="py-16 px-4 bg-editorial-bg border-t border-editorial-border">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row justify-between items-baseline md:items-end gap-3 pb-4 border-b border-editorial-border">
            <div>
              <p className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold">SOCIAL CO-ORDINATES</p>
              <h3 className="text-2xl font-serif text-editorial-text font-bold tracking-tight">Stay Connected on Instagram</h3>
            </div>
            
            <a 
              href="https://instagram.com/wintershollowdenmark" 
              target="_blank" 
              rel="noreferrer"
              className="text-editorial-text hover:text-editorial-gold flex items-center gap-2 text-xs font-sans tracking-wide uppercase font-bold transition-colors"
              id="social-ig-direct-link"
            >
              <Instagram className="w-4 h-4 text-editorial-gold" />
              <span>@wintershollowdenmark</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                url: '/src/assets/images/signature_dish_1780585977862.png',
                likes: '142',
                caption: 'Local roasted Venison backstrap with rich organic reduction...'
              },
              {
                url: '/src/assets/images/crystal_cocktail_1780585998657.png',
                likes: '209',
                caption: 'Our signature Winter’s Hearth. A cold weather antidote...'
              },
              {
                url: '/src/assets/images/private_event_1780586015268.png',
                likes: '185',
                caption: 'Setting up for an absolute dream of a winter feast functions...'
              },
              {
                url: '/src/assets/images/hero_bg_1780585961044.png',
                likes: '312',
                caption: 'Cozy fireplaces are pre-lit. The navy room yields warm spirits...'
              }
            ].map((feed, idx) => (
              <div 
                key={idx} 
                className="group relative rounded overflow-hidden aspect-square border border-editorial-border bg-editorial-card cursor-pointer shadow-sm"
                id={`insta-mockup-item-${idx}`}
              >
                <img 
                  src={feed.url} 
                  alt="Insta Mock Post" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-editorial-bg/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="space-y-1.5 font-sans">
                    <p className="text-[10px] uppercase font-bold text-editorial-gold flex items-center gap-1">
                      <Instagram className="w-3.5 h-3.5 text-editorial-gold" />
                      <span>{feed.likes} Likes</span>
                    </p>
                    <p className="text-[11px] text-editorial-text font-serif italic line-clamp-2 leading-relaxed">
                      {feed.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
