/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Calendar, Users, Calculator, Sparkles, CheckCircle2, ChevronRight, Coins, ShieldCheck } from 'lucide-react';
import { FUNCTION_PACKAGES } from '../data';

export default function DinnerPartiesSection() {
  // Enquiry form states
  const [hostName, setHostName] = useState('');
  const [hostEmail, setHostEmail] = useState('');
  const [hostPhone, setHostPhone] = useState('');
  const [eventDate, setEventDate] = useState('2026-10-15');
  const [partyCount, setPartyCount] = useState(20);
  const [selectedPackageId, setSelectedPackageId] = useState('party_1');
  const [eventDay, setEventDay] = useState<'weekday' | 'weekend'>('weekday');
  const [wineUpgrade, setWineUpgrade] = useState(false);
  const [customBrief, setCustomBrief] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  // Dynamic Calculator formulas: estimate cost of private bookings!
  const selectedPackage = FUNCTION_PACKAGES.find(pkg => pkg.id === selectedPackageId) || FUNCTION_PACKAGES[0];
  
  const calculateEstimate = () => {
    let perPersonPrice = selectedPackage.basePricePerPerson;
    
    // Add premium wine pairing cost
    if (wineUpgrade) {
      perPersonPrice += 45; // $45 premium upgrade per person
    }

    // Peak weekend multiplier
    let totalCost = perPersonPrice * partyCount;
    if (eventDay === 'weekend') {
      totalCost *= 1.15; // 15% booking markup on weekends (Fri/Sat sittings)
    }

    // Minimum spend thresholds check
    const minSpends = {
      'party_1': 3500, // Grand Buyout must exceed $3500
      'party_2': 1100  // Fireside Gathering must exceed $1100
    };
    
    const requiredMin = minSpends[selectedPackageId as keyof typeof minSpends] || 2000;
    const finalAmount = Math.max(totalCost, requiredMin);
    const difference = Math.max(0, requiredMin - totalCost);

    return {
      perPersonPrice: Math.round(perPersonPrice),
      subtotal: Math.round(totalCost),
      requiredMin,
      finalAmount: Math.round(finalAmount),
      difference: Math.round(difference)
    };
  };

  const results = calculateEstimate();

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostName || !hostEmail || !hostPhone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setEnquirySuccess(true);
    }, 1800);
  };

  return (
    <div id="parties-section-root" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Page Title & Mission */}
      <section id="parties-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            VENUES HIRE & CELEBRATIONS
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight animate-fade-in">
            Dinner Parties & Functions
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            Reserve our entire atmospheric venue or secure the semi-private Fireside Hearth for milestone celebrations, high-end corporate dining, and private gatherings.
          </p>
        </div>
      </section>

      {/* Main functions section content */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Package presentation cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FUNCTION_PACKAGES.map((pkg) => (
            <div 
              key={pkg.id} 
              id={`function-pkg-${pkg.id}`}
              className="bg-editorial-card rounded border border-editorial-border p-6 sm:p-8 flex flex-col justify-between shadow-md hover:border-editorial-gold/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-editorial-border pb-4">
                  <div>
                    <h3 className="text-xl font-serif text-editorial-text font-bold tracking-tight">{pkg.title}</h3>
                    <p className="text-editorial-muted text-xs font-sans italic mt-1 font-light">{pkg.tagline}</p>
                  </div>
                  <div className="text-right text-xs font-sans">
                    <span className="text-editorial-muted block uppercase font-bold text-[10px]">Estimated Price</span>
                    <strong className="text-editorial-gold font-mono text-base font-bold">From ${pkg.basePricePerPerson}/pp</strong>
                  </div>
                </div>

                <p className="text-editorial-muted font-sans text-xs leading-relaxed font-light">{pkg.description}</p>

                {/* Package boundaries markers */}
                <div className="grid grid-cols-2 gap-2 bg-editorial-bg/40 p-3.5 rounded border border-editorial-border text-xs font-sans">
                  <div>
                    <span className="text-editorial-muted block text-[10px] uppercase font-bold tracking-wider">Party Limit</span>
                    <span className="text-editorial-text font-medium">{pkg.minGuests} to {pkg.maxGuests} Guests</span>
                  </div>
                  <div>
                    <span className="text-editorial-muted block text-[10px] uppercase font-bold tracking-wider">Seating Style</span>
                    <span className="text-editorial-text font-medium">{pkg.id === 'party_1' ? 'Exclusive buyout' : 'Semi-private fireside'}</span>
                  </div>
                </div>

                {/* Inclusions checklist details */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-editorial-text font-sans text-xs uppercase font-bold tracking-wider">Package Inclusions:</h4>
                  <ul className="text-xs text-editorial-muted font-sans space-y-1.5 font-light">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-editorial-gold rounded-full"></span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-editorial-border mt-6 flex justify-between items-center bg-editorial-card">
                <button
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`px-5 py-2.5 rounded text-xs font-sans font-bold uppercase tracking-widest transition-all cursor-pointer ${
                    selectedPackageId === pkg.id
                      ? 'bg-editorial-gold text-editorial-bg border border-editorial-gold shadow-sm'
                      : 'border border-editorial-border text-editorial-muted hover:border-editorial-border-light hover:text-editorial-text'
                  }`}
                >
                  {selectedPackageId === pkg.id ? 'Package Selected' : 'Select Package'}
                </button>

                <div className="text-[11px] text-editorial-muted font-sans">
                  * Minimum spend required
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Calculator & Proposal Form Wrapper */}
        <div id="interactive-estimate-builder" className="bg-editorial-card rounded border border-editorial-border overflow-hidden shadow-2xl">
          <div className="bg-editorial-card-light/40 py-6 px-8 border-b border-editorial-border flex items-center gap-3">
            <span className="w-10 h-10 bg-editorial-gold/10 rounded-full flex items-center justify-center text-editorial-gold">
              <Calculator className="w-5 h-5 animate-pulse text-editorial-gold" />
            </span>
            <div>
              <h3 className="text-lg text-editorial-text font-serif font-bold">Dynamic Spend Estimator & Proposal Builder</h3>
              <p className="text-editorial-muted text-xs font-sans font-light">Select options to dynamically calculate spend requirements and draft your official inquiry.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Form controls (Inputs & selects) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-r border-editorial-border">
              {enquirySuccess ? (
                <div 
                  id="enquiry-success-notification"
                  className="bg-editorial-bg border border-editorial-gold/30 text-editorial-text p-8 rounded font-sans space-y-4 text-center"
                >
                  <div className="w-12 h-12 bg-editorial-gold/10 text-editorial-gold rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-editorial-text font-serif">Function Proposal Received</h4>
                  <p className="text-editorial-muted text-xs font-light max-w-md mx-auto leading-relaxed">
                    We have securely logged your private dinner configurations. Our principal event director and head chef will review your request and get in touch within 24 working hours.
                  </p>
                  <p className="text-[10px] text-editorial-muted/50">A carbon copy of this automated draft has been shared to: <strong className="text-editorial-text font-normal">{hostEmail}</strong></p>
                  
                  <button
                    onClick={() => {
                      setEnquirySuccess(false);
                      setHostName('');
                      setHostEmail('');
                      setHostPhone('');
                      setWineUpgrade(false);
                      setCustomBrief('');
                    }}
                    className="mt-4 px-4 py-1.5 bg-editorial-card-light hover:bg-editorial-border text-editorial-muted text-xs rounded font-medium transition-colors cursor-pointer"
                  >
                    Draft another function proposal
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-5 text-xs font-sans">
                  
                  {/* Host details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Marcus Rowe"
                        value={hostName}
                        onChange={(e) => setHostName(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. rowe@gmail.com"
                        value={hostEmail}
                        onChange={(e) => setHostEmail(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Contact Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0482 040 956"
                        value={hostPhone}
                        onChange={(e) => setHostPhone(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>
                  </div>

                  {/* Calculator sittings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Desired Date of Event</label>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => {
                          setEventDate(e.target.value);
                          const dateObj = new Date(e.target.value);
                          const day = dateObj.getDay();
                          setEventDay((day === 0 || day === 5 || day === 6) ? 'weekend' : 'weekday'); // Sunday, Fri, Sat are weekends
                        }}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Day Premium Segment</label>
                      <select
                        value={eventDay}
                        onChange={(e) => setEventDay(e.target.value as any)}
                        className="w-full bg-editorial-bg border border-editorial-border py-2.5 px-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                      >
                        <option value="weekday" className="bg-editorial-card">Weekday sitting (Mon – Thu, Sun Sittings)</option>
                        <option value="weekend" className="bg-editorial-card">Peak Weekend markup +15% (Fri – Sat Sittings)</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest and premium toggle additions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-editorial-muted font-medium font-sans">
                        <label>Guests Count: <strong className="text-editorial-gold font-mono">{partyCount} Guests</strong></label>
                        <span className="text-[10px] text-editorial-muted/60">[{selectedPackage.minGuests}-{selectedPackage.maxGuests} max]</span>
                      </div>
                      <input
                        type="range"
                        min={selectedPackage.minGuests}
                        max={selectedPackage.maxGuests}
                        value={partyCount}
                        onChange={(e) => setPartyCount(parseInt(e.target.value))}
                        className="w-full accent-editorial-gold bg-editorial-bg rounded-lg h-2 mt-4 cursor-ew-resize"
                      />
                    </div>

                    <div className="space-y-2 font-sans">
                      <label className="text-editorial-muted block font-medium">Gourmet Beverage Flight Addon</label>
                      <button
                        type="button"
                        onClick={() => setWineUpgrade(!wineUpgrade)}
                        className={`w-full py-2.5 px-4 block rounded border flex items-center justify-between transition-colors cursor-pointer text-left ${
                          wineUpgrade 
                            ? 'bg-editorial-gold/10 border-editorial-gold text-editorial-gold font-medium' 
                            : 'bg-editorial-bg border-editorial-border text-editorial-muted'
                        }`}
                      >
                        <span className="font-semibold text-[11px] uppercase tracking-wider">Fine Wine Pairings</span>
                        <span className="font-mono text-xs font-semibold">+$45/pp</span>
                      </button>
                    </div>
                  </div>

                  {/* Custom briefing space */}
                  <div className="space-y-1 font-sans">
                    <label className="text-editorial-muted block font-medium font-sans">Specific requests & event layout requirements</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Acoustic guitar requirements / dietary list details / audio visual layouts..."
                      value={customBrief}
                      onChange={(e) => setCustomBrief(e.target.value)}
                      className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none resize-none font-sans leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-bold font-sans uppercase py-3 rounded tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-editorial-gold"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin w-4 h-4 border-2 border-editorial-bg border-t-transparent rounded-full"></span>
                        <span>Routing Configurations...</span>
                      </>
                    ) : (
                      <>
                        <span>Draft Party Enquiry Blueprint</span>
                        <ChevronRight className="w-4 h-4 text-editorial-bg" />
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>

            {/* Price Calculations and Summary */}
            <div id="calculator-receipt-board" className="lg:col-span-5 bg-editorial-card-light/40 p-6 sm:p-8 space-y-6 flex flex-col justify-between font-sans">
              <div className="space-y-6">
                <div className="border-b border-editorial-border pb-4">
                  <h4 className="text-editorial-muted uppercase tracking-widest text-[10px] font-bold">Estimated Cost Summary</h4>
                  <span className="text-lg font-serif text-editorial-text font-bold block mt-1">Package: {selectedPackage.title}</span>
                </div>

                {/* Mathematical items details list */}
                <div className="space-y-2.5 text-xs font-sans">
                  <div className="flex justify-between text-editorial-muted font-light">
                    <span>Base Fare Per Person</span>
                    <span className="font-mono font-medium">${selectedPackage.basePricePerPerson}</span>
                  </div>
                  {wineUpgrade && (
                    <div className="flex justify-between text-editorial-gold font-medium">
                      <span>Premium Beverage upgrade addon</span>
                      <span className="font-mono">+$45/pp</span>
                    </div>
                  )}
                  <div className="flex justify-between text-editorial-muted font-light">
                    <span>Active Guest Count calculate</span>
                    <span className="font-mono">x {partyCount}</span>
                  </div>
                  <div className="flex justify-between text-editorial-muted font-light">
                    <span>Day bracket premium (Weekend +15%)</span>
                    <span className="text-editorial-text font-medium capitalize">{eventDay === 'weekend' ? '1.15x Multiplier' : 'None (1.0x)'}</span>
                  </div>

                  <div className="border-t border-editorial-border pt-3 flex justify-between text-editorial-text font-semibold">
                    <span>Calculated Subtotal</span>
                    <span className="font-mono font-bold">${results.subtotal}</span>
                  </div>

                  <div className="flex justify-between text-editorial-muted/70 font-light">
                    <span>Package Minimum Spend Requirement</span>
                    <span className="font-mono">${results.requiredMin}</span>
                  </div>

                  {results.difference > 0 && (
                    <div className="p-3 bg-editorial-gold/5 rounded border border-editorial-gold/10 text-[11px] text-editorial-gold-dark leading-tight">
                      <strong>Minimum Spend Protection:</strong> Subtotal has been adjusted by <strong className="font-mono">${results.difference}</strong> to hit the venue minimum spend limit of <strong>${results.requiredMin}</strong>. Suggest adding more guests or upgrades!
                    </div>
                  )}
                </div>
              </div>

              {/* Highlight Estimate Amount Box */}
              <div className="pt-6 border-t border-editorial-border">
                <div className="bg-editorial-bg border border-editorial-border rounded p-4 flex items-center justify-between">
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold text-[9px] tracking-wider">Estimated Minimum Spend</span>
                    <strong className="text-editorial-gold text-2xl font-mono font-bold">${results.finalAmount}</strong>
                  </div>
                  <Coins className="w-8 h-8 text-editorial-gold/35" />
                </div>

                <p className="text-[10px] text-editorial-muted/60 text-center mt-3 leading-relaxed font-light">
                  Estimates do not include 10% holiday surcharges. Final custom agreements will be drafted and signed via our formal reservations team.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Highlight Image Block with Physical styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-editorial-card rounded border border-editorial-border p-6 md:p-8">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold font-sans tracking-widest text-editorial-muted flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-editorial-gold animate-bounce" />
              <span>THE DESIGN ETHOS</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-editorial-text font-bold tracking-tight">Luxury Aesthetic Setup Included</h3>
            <p className="text-editorial-muted font-sans text-xs leading-relaxed font-light">
              We align our venue&apos;s physical atmosphere with your celebration values. Standard setups incorporate:
            </p>
            <ul className="text-xs text-editorial-muted font-sans grid grid-cols-2 gap-2 pl-1 font-light">
              <li>• Floating candle styling</li>
              <li>• Polished gold table rims</li>
              <li>• High-contrast navy linens</li>
              <li>• Warm ambient hearth lights</li>
              <li>• Redgum fire embers</li>
              <li>• Custom hand-printed cards</li>
            </ul>
          </div>

          <div className="rounded overflow-hidden border border-editorial-border relative group max-h-64 shadow-lg">
            <img 
              src="/src/assets/images/private_event_1780586015268.png" 
              alt="Dinner Party Atmosphere Decor" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-editorial-bg/25"></div>
          </div>
        </div>

      </section>

    </div>
  );
}
