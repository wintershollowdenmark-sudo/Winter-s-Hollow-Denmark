/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import MenuSection from './components/MenuSection';
import BookingSection from './components/BookingSection';
import DinnerPartiesSection from './components/DinnerPartiesSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import { Phone, Mail, Clock, Instagram, Facebook, Compass } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Router dispatcher
  const renderActiveSection = () => {
    switch (activeTab) {
      case 'home':
        return <HomeSection setTab={setActiveTab} />;
      case 'menu':
        return <MenuSection />;
      case 'bookings':
        return <BookingSection />;
      case 'functions':
        return <DinnerPartiesSection />;
      case 'gallery':
        return <GallerySection />;
      case 'reviews':
        return <ReviewsSection />;
      case 'about':
        return <AboutSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection setTab={setActiveTab} />;
    }
  };

  return (
    <div id="app-root-shell" className="min-h-screen flex flex-col bg-editorial-bg text-editorial-text selection:bg-editorial-gold selection:text-editorial-bg">
      
      {/* Editorial Header Navigation */}
      <Navbar currentTab={activeTab} setTab={setActiveTab} />

      {/* Main active route transition container */}
      <main className="flex-grow">
        {renderActiveSection()}
      </main>

      {/* Atmospheric cohesive Footer */}
      <footer id="cohesive-global-footer" className="bg-editorial-card border-t border-editorial-border py-16 px-4 md:px-8 font-sans text-xs text-editorial-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-editorial-border">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex flex-col cursor-pointer animate-fade-in" onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <span className="text-lg font-serif font-bold text-editorial-text tracking-[0.2em] uppercase">
                WINTER&apos;S HOLLOW
              </span>
              <span className="text-[9px] text-editorial-gold tracking-[0.25em] font-sans font-light">
                DENMARK • WESTERN AUSTRALIA
              </span>
            </div>
            <p className="text-editorial-muted/80 font-sans font-light leading-relaxed max-w-xs block">
              An atmosphere-driven dining experience and craft cocktail lounge located in the majestic forest heartland of Denmark, WA.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://instagram.com/wintershollowdenmark" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-editorial-gold text-editorial-muted transition-colors"
                aria-label="Instagram Profile"
                id="footer-insta-social"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com/Wintershollowdenmark" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-editorial-gold text-editorial-muted transition-colors"
                aria-label="Facebook Profile"
                id="footer-fb-social"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links Col */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-editorial-text uppercase font-bold tracking-[0.15em] text-[10px] text-editorial-gold">Navigation</h4>
            <div className="flex flex-col space-y-2 text-editorial-muted">
              {[
                { id: 'home', label: 'Home' },
                { id: 'menu', label: 'Sensory Menus' },
                { id: 'bookings', label: 'Seat Bookings' },
                { id: 'functions', label: 'Dinner Parties' },
                { id: 'reviews', label: 'Diner Reviews' }
              ].map((lnk) => (
                <button
                  key={lnk.id}
                  onClick={() => { setActiveTab(lnk.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`text-left hover:text-editorial-text transition-colors cursor-pointer ${activeTab === lnk.id ? 'text-editorial-gold font-medium' : ''}`}
                >
                  {lnk.label}
                </button>
              ))}
            </div>
          </div>

          {/* Opening and hours Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-editorial-text uppercase font-bold tracking-[0.15em] text-[10px] text-editorial-gold">Contact & Hours</h4>
            <div className="space-y-3 leading-relaxed font-light text-editorial-muted">
              <span className="block flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-editorial-gold" />
                <span>Wed – Sun • 5:00 PM – Late</span>
              </span>
              <span className="block flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-editorial-gold" />
                <a href="tel:0482040956" className="hover:text-editorial-text">0482 040 956</a>
              </span>
              <span className="block flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-editorial-gold" />
                <a href="mailto:wintershollowdenmark@gmail.com" className="hover:text-editorial-text break-all">wintershollowdenmark@gmail.com</a>
              </span>
            </div>
          </div>

          {/* Tourism focus Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-editorial-text uppercase font-bold tracking-[0.15em] text-[10px] text-editorial-gold">Tourism WA Links</h4>
            <p className="text-editorial-muted/80 leading-relaxed font-light max-w-xs block">
              Planning your Western Australia tour? Visit Valley of the Giants, Greens Pool, or Mount Shadforth wineries, then check-in with us.
            </p>
            <div className="bg-editorial-card-light/50 p-2.5 rounded border border-editorial-border inline-flex items-center gap-2 text-[9px] uppercase tracking-wider font-semibold text-editorial-muted">
              <Compass className="w-3.5 h-3.5 text-editorial-gold" />
              <span>Great Southern Sights</span>
            </div>
          </div>

        </div>

        {/* License, SEO support and copyright details */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-editorial-muted/50 font-light">
          <div>
            <span>&copy; 2026 Winter&apos;s Hollow Denmark. All rights reserved.</span>
            <span className="mx-2">|</span>
            <span className="hover:text-editorial-muted transition-colors cursor-pointer">Licensing Agreements</span>
            <span className="mx-2">|</span>
            <span className="hover:text-editorial-muted transition-colors cursor-pointer">Seating Terms & Conditions</span>
          </div>

          <div className="flex gap-4">
            <span className="hover:text-editorial-muted transition-colors text-right animate-fade-in">Sitemap Support</span>
            <span>•</span>
            <span className="hover:text-editorial-muted transition-colors text-right">Local SEO Ready</span>
            <span>•</span>
            <span className="text-editorial-gold/60 font-semibold uppercase font-sans tracking-wide">Denmark WA Hospitality</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
