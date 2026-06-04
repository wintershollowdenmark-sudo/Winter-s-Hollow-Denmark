/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Shield, Award, Sparkles, Sprout, HeartPulse } from 'lucide-react';

export default function AboutSection() {
  return (
    <div id="about-section-container" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Editorial Page Header */}
      <section id="about-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            OUR GENESIS & PHILOSOPHY
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight">
            Our Story
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            Unveiling the artisanal values, organic partnerships, and physical design choices behind Winter&apos;s Hollow Denmark.
          </p>
        </div>
      </section>

      {/* Main Philosophy Content Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Row 1: The Hearth Origin Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[11px] text-editorial-gold uppercase tracking-widest font-sans font-bold flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-editorial-gold" />
              <span>FOUNDED IN WESTERN AUSTRALIA</span>
            </span>
            
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-editorial-text tracking-tight animate-fade-in">
              A Shelter From The Southern Winds
            </h2>
            
            <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
              Denmark is an extraordinary place, sculpted by the raw forces of the Southern Ocean winds, the whisper of ancient giant Karri forests, and fertile fertile soils. Winter&apos;s Hollow was born to act as a physical sanctuary—a shelter-haven for those who appreciate the marriage of outstanding gastronomy, high-end design, and atmospheric comfort.
            </p>

            <p className="text-editorial-muted font-sans text-sm leading-relaxed font-light">
              We did not want just another restaurant. We set out to construct an experience that feels intimate and sophisticated, bypassing excessive medieval or fantasy themes and focusing purely on beautiful modern lighting, blue-painted render walls, burning fireplace embers, and pristine plate craft.
            </p>

            <blockquote className="border-l-2 border-editorial-gold pl-4 py-1 italic font-serif text-editorial-muted text-sm">
              &ldquo;The true soul of hospitality is not found in theatrical scripts, but in the warmth of the plate, the crystal of the glass, and the space between friends.&rdquo;
            </blockquote>
          </div>

          <div className="rounded overflow-hidden border border-editorial-border shadow-2xl relative group max-h-[360px]">
            <img 
              src="/src/assets/images/hero_bg_1780585961044.png" 
              alt="Hollow fireplace seating" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
              id="hollow-about-origin-img"
            />
          </div>
        </div>

        {/* Row 2: Sustain / Farm Partnerships Badges Grid */}
        <div className="bg-editorial-card rounded border border-editorial-border p-8 sm:p-12 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2.5">
            <span className="text-[10px] uppercase font-bold font-sans tracking-widest text-editorial-muted">OUR PILLARS</span>
            <h3 className="text-2xl font-serif text-editorial-text font-bold tracking-tight">Uncompromising Local Standards</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-5 bg-editorial-card-light/40 rounded border border-editorial-border font-sans space-y-4 shadow-sm">
              <span className="w-10 h-10 bg-editorial-gold/10 rounded-full text-editorial-gold flex items-center justify-center">
                <Sprout className="w-5 h-5" />
              </span>
              <h4 className="text-sm font-serif text-editorial-text font-bold uppercase tracking-wide">100% Regional Farms</h4>
              <p className="text-editorial-muted text-xs font-light leading-relaxed">
                We contract with organic vegetable estates from Mount Shadforth and premium dairy curators around the Denmark valleys to lock in freshness.
              </p>
            </div>

            <div className="p-5 bg-editorial-card-light/40 rounded border border-editorial-border font-sans space-y-4 shadow-sm">
              <span className="w-10 h-10 bg-editorial-gold/10 rounded-full text-editorial-gold flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </span>
              <h4 className="text-sm font-serif text-editorial-text font-bold uppercase tracking-wide">Ocean Integrity</h4>
              <p className="text-editorial-muted text-xs font-light leading-relaxed">
                Our oceans caught seafood is sourced by local Albany fish markets, ensuring standard fish and oysters are shucked within 12 hours of landing.
              </p>
            </div>

            <div className="p-5 bg-editorial-card-light/40 rounded border border-editorial-border font-sans space-y-4 shadow-sm">
              <span className="w-10 h-10 bg-editorial-gold/10 rounded-full text-editorial-gold flex items-center justify-center">
                <Award className="w-5 h-5" />
              </span>
              <h4 className="text-sm font-serif text-editorial-text font-bold uppercase tracking-wide">The Wine Vault</h4>
              <p className="text-editorial-muted text-xs font-light leading-relaxed">
                Our sommelier collaborates directly with small-batch boutique vineyards around the Great Southern wine zone to present pristine pairings.
              </p>
            </div>
          </div>
        </div>

        {/* Row 3: Meet the Team Section */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-editorial-gold uppercase text-xs tracking-widest font-sans font-bold">THE PILOT HOUSE TEAM</span>
            <h3 className="text-3xl font-serif text-editorial-text font-bold tracking-tight">The Culinary Architects</h3>
            <p className="text-editorial-muted text-xs font-sans font-light leading-relaxed">
              Meet the minds that curate the daily flame-griddle plates and bespoke botanic mixology profiles of Winter&apos;s Hollow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Team member Executive Chef */}
            <div className="bg-editorial-card/85 border border-editorial-border rounded overflow-hidden flex flex-col sm:flex-row items-center font-sans hover:border-editorial-gold/20 transition-all shadow-md">
              <div className="w-full sm:w-44 h-44 flex-shrink-0 bg-editorial-card-light flex items-center justify-center relative overflow-hidden">
                {/* Silhouette or premium illustration path */}
                <img 
                  src="https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=200" 
                  alt="Head Chef Alena Varlamova" 
                  className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 space-y-2 text-xs">
                <div>
                  <h4 className="text-base text-editorial-text font-serif font-bold">Chef Alena Varlamova</h4>
                  <span className="text-editorial-gold font-semibold tracking-wider uppercase text-[10px]">Head of Culinary Strategy</span>
                </div>
                <p className="text-editorial-muted font-light leading-relaxed">
                  With 15+ years heading kitchens across Western Australia and Melbourne, Chef Alena specializes in woodcoal embers and regional wild game cookery.
                </p>
                <div className="text-[10px] text-editorial-gold-dark font-semibold">
                  Sotto Signature: Glazed Venison
                </div>
              </div>
            </div>

            {/* Team member Chief Sommelier */}
            <div className="bg-editorial-card/85 border border-editorial-border rounded overflow-hidden flex flex-col sm:flex-row items-center font-sans hover:border-editorial-gold/20 transition-all shadow-md">
              <div className="w-full sm:w-44 h-44 flex-shrink-0 bg-editorial-card-light flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=200" 
                  alt="Sommelier Marcus Tremaine" 
                  className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 space-y-2 text-xs">
                <div>
                  <h4 className="text-base text-editorial-text font-serif font-bold">Marcus Tremaine</h4>
                  <span className="text-editorial-gold font-semibold tracking-wider uppercase text-[10px]">Principal Mixologist & Sommelier</span>
                </div>
                <p className="text-editorial-muted font-light leading-relaxed">
                  Marcus utilizes local Great Southern wine varietals and native eucalyptus botanicals to construct liquid narratives that melt the cool ocean air.
                </p>
                <div className="text-[10px] text-editorial-gold-dark font-semibold">
                  Craft Signature: Winter’s Hearth Smoke
                </div>
              </div>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}
