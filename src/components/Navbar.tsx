/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, Clock, Instagram, Facebook } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menus' },
    { id: 'bookings', label: 'Bookings' },
    { id: 'functions', label: 'Dinner Parties & Venues' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'about', label: 'Our Story' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId: string) => {
    setTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-editorial-card/95 backdrop-blur-md shadow-lg border-b border-editorial-border py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div 
            id="brand-logo"
            onClick={() => handleNavClick('home')} 
            className="cursor-pointer group flex flex-col"
          >
            <span className="text-xl md:text-2xl font-serif tracking-[0.18em] text-editorial-text font-semibold transition-colors group-hover:text-editorial-gold">
              WINTER&apos;S HOLLOW
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-editorial-gold font-sans font-light">
              DENMARK • WESTERN AUSTRALIA
            </span>
          </div>

          {/* Desktop Navigation Link Cluster */}
          <div id="desktop-links" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-sm font-sans tracking-wide transition-all duration-200 relative ${
                  currentTab === item.id
                    ? 'text-editorial-gold font-medium'
                    : 'text-editorial-muted hover:text-editorial-text'
                }`}
              >
                {item.label}
                {currentTab === item.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] bg-editorial-gold shadow-[0_0_8px_rgba(197,168,128,0.4)]"></span>
                )}
              </button>
            ))}
          </div>

          {/* Call to Actions & Mobile Menu Drawer Trigger */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:0482040956" 
              className="text-editorial-muted hover:text-editorial-gold transition-colors flex items-center gap-1.5 text-sm font-sans font-light"
              id="header-phone-link"
            >
              <Phone className="w-4 h-4 text-editorial-gold" />
              <span>0482 040 956</span>
            </a>
            
            <button
              id="cta-nav-booking"
              onClick={() => handleNavClick('bookings')}
              className="overflow-hidden group bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-semibold text-xs tracking-widest uppercase px-5 py-2.5 transition-all duration-300 hover:translate-y-[-1px] flex items-center gap-2 border border-editorial-gold"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table</span>
            </button>
          </div>

          {/* Hamburger Trigger for Tablets & Phones */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              id="cta-nav-booking-mobile"
              onClick={() => handleNavClick('bookings')}
              className="bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg p-2 transition-colors border border-editorial-gold"
              title="Book Table"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              id="hamburger-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="text-editorial-muted hover:text-editorial-text p-2 rounded focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-editorial-gold" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {isOpen && (
        <div 
          id="mobile-drawer-overlay"
          className="lg:hidden fixed inset-x-0 top-[60px] bottom-0 bg-editorial-bg/98 border-t border-editorial-border z-40 flex flex-col justify-between py-8 px-6 animate-fade-in"
        >
          <div id="mobile-drawer-links" className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`py-2 text-lg font-serif tracking-wider text-left transition-colors border-b border-editorial-border ${
                  currentTab === item.id
                    ? 'text-editorial-gold pl-2 border-l border-l-editorial-gold'
                    : 'text-editorial-muted hover:text-editorial-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Socials and Opening Days inside Mobile Navigation */}
          <div id="mobile-drawer-footer" className="flex flex-col space-y-5 border-t border-editorial-border pt-6">
            <div className="flex justify-between items-center text-xs text-editorial-muted font-sans">
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-editorial-gold" />
                <span>Wed – Sun • 5:00 PM – Late</span>
              </span>
              <span className="text-editorial-gold font-semibold">Open Public Holidays</span>
            </div>
            
            <div className="flex space-x-4 items-center">
              <a 
                href="https://instagram.com/wintershollowdenmark" 
                target="_blank" 
                rel="noreferrer" 
                className="text-editorial-muted hover:text-editorial-gold transition-colors"
                aria-label="Instagram Link"
                id="mob-insta-nav"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com/Wintershollowdenmark" 
                target="_blank" 
                rel="noreferrer" 
                className="text-editorial-muted hover:text-editorial-gold transition-colors"
                aria-label="Facebook Link"
                id="mob-fb-nav"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <span className="text-editorial-muted/50 text-xs text-right flex-grow">wintershollowdenmark.com.au</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
