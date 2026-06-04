/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Users, Clock, Compass, Copy, AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function BookingSection() {
  // Mock Reservation States
  const [partySize, setPartySize] = useState('2');
  const [date, setDate] = useState('2026-06-10');
  const [time, setTime] = useState('18:30');
  const [seatingPref, setSeatingPref] = useState('no-preference');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dietary, setDietary] = useState('');
  const [occasion, setOccasion] = useState('none');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [ticketCode, setTicketCode] = useState('');
  
  // Script copy helper states
  const [copiedCode, setCopiedCode] = useState(false);

  const seatingDetails = {
    'no-preference': 'Allow us to choose the perfect available table for you.',
    'main-hall': 'The architectural centerpiece with deep navy walls and high-beam timber structures.',
    'hollow-bar': 'Intimate marble top counter seating, facing our signature cocktail mixologists.',
    'cozy-hearth': 'Comfortable banquettes right next to our roaring redgum woodcoal fireplace.'
  };

  const handleMockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    setIsSubmitting(true);
    
    // Simulate API connection delay
    setTimeout(() => {
      const randomCode = 'NBI-' + Math.floor(100000 + Math.random() * 900000);
      setTicketCode(randomCode);
      setIsSubmitting(false);
      setBookingConfirmed(true);
    }, 1800);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(
      `<!-- NowBookIt Embedded Script Placeholder -->\n` +
      `<div id="nbi-widget-container" data-account="winters-hollow-denmark-9812"></div>\n` +
      `<script src="https://widget.nowbookit.com/iframe-res-widget.js"></script>\n` +
      `<script>\n` +
      `  window.addEventListener('DOMContentLoaded', () => {\n` +
      `    NowBookIt.init({\n` +
      `      containerId: 'nbi-widget-container',\n` +
      `      theme: 'dark',\n` +
      `      colors: { primary: '#c5a880', background: '#151412' }\n` +
      `    });\n` +
      `  });\n` +
      `</script>`
    );
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 3000);
  };

  return (
    <div id="booking-section-container" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Introduction Title Header */}
      <section id="bookings-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            INTEGRATED RESERVATION HUB
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight">
            Reserve Your Table
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            All reservations are powered by <strong className="text-editorial-gold font-medium">NowBookIt</strong> to guarantee instant seating allocation and smooth culinary preparation.
          </p>
        </div>
      </section>

      {/* Main Reservation Widget & Production Credentials Block */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column A: Interactive Reservation Form & Simulator */}
          <div className="lg:col-span-7">
            {bookingConfirmed ? (
              // Booking Success Ticket layout
              <div 
                id="booking-success-ticket"
                className="bg-editorial-card border border-editorial-gold/30 rounded p-8 shadow-2xl relative overflow-hidden font-sans space-y-6 animate-fade-in"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-editorial-gold/10 rounded-bl-full flex items-center justify-end p-4 text-editorial-gold">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="bg-editorial-gold/10 text-editorial-gold border border-editorial-gold/20 text-[10px] font-sans font-bold px-3 py-1.5 uppercase rounded tracking-widest inline-block">
                    Reservation Confirmed
                  </span>
                  <h3 className="text-2xl font-serif text-editorial-text font-bold leading-tight">We Are Setting Your Hearth Candle</h3>
                  <p className="text-editorial-muted text-xs font-light font-sans">
                    Your allocation has been secured. An instant SMS and printable itinerary have been wired to your contact lines.
                  </p>
                </div>

                {/* Simulated Voucher Ticket Slip */}
                <div className="border-t border-b border-dashed border-editorial-border py-6 my-4 bg-editorial-bg/40 px-6 rounded grid grid-cols-2 gap-y-4 text-xs font-sans">
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Booking Code</span>
                    <strong className="text-editorial-gold font-mono text-base font-bold">{ticketCode}</strong>
                  </div>
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Reservation Service</span>
                    <span className="text-editorial-text font-medium">NowBookIt Partner</span>
                  </div>
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Guest Name</span>
                    <span className="text-editorial-text font-medium">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Party Coordinates</span>
                    <span className="text-editorial-text font-medium">{partySize} Guests</span>
                  </div>
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Date & Sittings</span>
                    <span className="text-editorial-text font-medium">{date} • {time}</span>
                  </div>
                  <div>
                    <span className="text-editorial-muted block uppercase font-bold tracking-wider text-[10px]">Dining Sector</span>
                    <span className="text-editorial-text font-medium capitalize">
                      {seatingPref.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-editorial-muted font-light flex items-start gap-2 bg-editorial-bg border border-editorial-border p-4 rounded font-sans">
                  <ShieldCheck className="w-5 h-5 text-editorial-gold flex-shrink-0" />
                  <span>
                    <strong>Guest Guidelines:</strong> Standard tables are allocated for 2 hours. If your group is delayed by more than 15 minutes, please notify the restaurant team directly at <strong className="text-editorial-gold font-medium">0482 040 956</strong> to hold your place.
                  </span>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      setBookingConfirmed(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setDietary('');
                    }}
                    className="text-editorial-gold hover:text-editorial-gold-light text-xs font-semibold underline cursor-pointer"
                  >
                    Make another table reservation
                  </button>
                </div>
              </div>
            ) : (
              // Interactive Mock Booking Form
              <div className="bg-editorial-card rounded border border-editorial-border p-6 md:p-8 shadow-xl font-sans space-y-6">
                
                <div className="flex items-center gap-3 border-b border-editorial-border pb-4">
                  <span className="w-10 h-10 bg-editorial-gold/10 rounded-full flex items-center justify-center text-editorial-gold">
                    <Calendar className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg text-editorial-text font-serif font-bold">NowBookIt Widget Simulator</h3>
                    <p className="text-editorial-muted text-xs font-light">Interactive demonstration of our booking flow and seating preference selectors.</p>
                  </div>
                </div>

                <form onSubmit={handleMockSubmit} className="space-y-5 text-xs font-sans">
                  
                  {/* Row 1: Guests, Date, sitting time */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Guests Count *</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-editorial-muted/60" />
                        <select
                          value={partySize}
                          onChange={(e) => setPartySize(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border rounded py-2.5 pl-9 pr-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                            <option key={num} value={num} className="bg-editorial-card">{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Reservation Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-editorial-muted/60" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border rounded py-2 pl-9 pr-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Preferred sitting *</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-editorial-muted/60" />
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border rounded py-2.5 pl-9 pr-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                        >
                          {['17:00 (Sunset)', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00s'].map(t => (
                            <option key={t} value={t.split(' ')[0]} className="bg-editorial-card">{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Seating Sector Details */}
                  <div className="space-y-1.5">
                    <label className="text-editorial-muted block font-medium">Select Dining Sector & Atmosphere</label>
                    <div className="grid grid-cols-2 gap-3 font-sans">
                      {[
                        { id: 'no-preference', label: 'No Preference', icon: '✨' },
                        { id: 'main-hall', label: 'Main Navy Hall', icon: '🏛️' },
                        { id: 'hollow-bar', label: 'Hollow Lounge Bar', icon: '🍹' },
                        { id: 'cozy-hearth', label: 'By fireplace', icon: '🔥' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSeatingPref(item.id)}
                          className={`p-3 rounded text-left border flex items-center gap-2 transition-all cursor-pointer ${
                            seatingPref === item.id
                              ? 'bg-editorial-gold/10 border-editorial-gold text-editorial-gold'
                              : 'bg-editorial-bg border-editorial-border text-editorial-muted hover:border-editorial-border-light'
                          }`}
                        >
                          <span className="text-base">{item.icon}</span>
                          <span className="font-semibold block">{item.label}</span>
                        </button>
                      ))}
                    </div>
                    <span className="block text-[10px] text-editorial-muted pl-1 italic">
                      {seatingDetails[seatingPref as keyof typeof seatingDetails]}
                    </span>
                  </div>

                  {/* Row 3: Customer Credentials */}
                  <div className="space-y-3.5 pt-4 border-t border-editorial-border">
                    <h4 className="text-editorial-text font-semibold text-xs uppercase tracking-[0.1em]">Your Dining Details</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-editorial-muted block font-medium">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Eleanor Vance"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-editorial-muted block font-medium">Mobile Phone *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 0482 040 956"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-editorial-muted block font-medium">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. eleanor@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-editorial-muted block font-medium">Special Occasion</label>
                        <select
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          className="w-full bg-editorial-bg border border-editorial-border py-2.5 px-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                        >
                          <option value="none" className="bg-editorial-card">No special occasion today</option>
                          <option value="birthday" className="bg-editorial-card">Birthday Dinner Party</option>
                          <option value="anniversary" className="bg-editorial-card">Marriage Anniversary Celebration</option>
                          <option value="corporate" className="bg-editorial-card">Business dining/meeting</option>
                          <option value="tourism" className="bg-editorial-card">Holiday/Regional tour</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Dietary requirements and comments</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Severe peanut allergy/highly require GF selection..."
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none resize-none font-sans leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Submission and Booking Buttons */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-editorial-gold hover:bg-editorial-gold-light disabled:opacity-50 text-editorial-bg font-sans font-bold uppercase py-3.5 rounded transition-all duration-300 tracking-widest cursor-pointer flex items-center justify-center gap-2 border border-editorial-gold shadow-md"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin w-4 h-4 border-2 border-editorial-bg border-t-transparent rounded-full"></span>
                        <span>Communicating with NowBookIt engine...</span>
                      </>
                    ) : (
                      <>
                        <span>Reserve My Seating</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-editorial-muted/70">
                    By submitting, you agree to Winter&apos;s Hollow hospitality instructions and allergy warnings.
                  </p>
                </form>
              </div>
            )}
          </div>

          {/* Column B: NowBookIt Integration Specs & Guide */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* NowBookIt integration alert info */}
            <div className="bg-editorial-card rounded border border-editorial-border p-6 font-sans space-y-4 shadow-sm animate-fade-in">
              <h4 className="text-sm font-serif text-editorial-gold font-bold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-editorial-gold" />
                <span>NowBookIt Production Bridge</span>
              </h4>
              <p className="text-editorial-muted text-xs leading-relaxed font-light">
                Our code incorporates an explicit pipeline to tie this website into your formal 
                <strong className="text-editorial-text font-normal"> NowBookIt account</strong>. All reservation requests on this page can easily be redirected directly to the NowBookIt servers.
              </p>
              
              <div className="text-xs bg-editorial-bg/60 p-4 rounded border border-editorial-border space-y-2">
                <p className="text-[10px] uppercase font-bold text-editorial-muted tracking-wider">Required Account Credentials</p>
                <div className="flex justify-between border-b border-editorial-border pb-1.5 text-[11px]">
                  <span className="text-editorial-muted">Merchant License ID:</span>
                  <span className="text-editorial-gold font-mono font-bold">NBI-WH-9812-DEM</span>
                </div>
                <div className="flex justify-between pt-0.5 text-[11px]">
                  <span className="text-editorial-muted">Integrated iframe API:</span>
                  <span className="text-emerald-500 font-semibold font-sans">Active & ready</span>
                </div>
              </div>
            </div>

            {/* Embed Script Developer Snippet */}
            <div className="bg-editorial-card rounded border border-editorial-border p-6 font-sans space-y-4 shadow-sm">
              <div className="flex justify-between items-center border-b border-editorial-border pb-3">
                <h4 className="text-xs text-editorial-text uppercase font-bold tracking-widest flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-editorial-gold" />
                  <span>Iframe Web Embedding Specs</span>
                </h4>
                <button
                  onClick={handleCopyScript}
                  className="bg-editorial-card-light hover:bg-editorial-border text-editorial-gold p-1.5 rounded transition-colors cursor-pointer"
                  title="Copy Embed Codes to Clipboard"
                >
                  {copiedCode ? <span className="text-[10px] text-emerald-400 font-bold px-1">Copied!</span> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <p className="text-[11px] text-editorial-muted leading-relaxed font-light">
                To replace this animated simulation with your native NowBookIt interactive pop-up frame, hand this standard markup script to your development engineer:
              </p>

              <pre className="text-[10px] bg-editorial-bg p-3 rounded font-mono text-editorial-muted overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-40 border border-editorial-border">
                {`<!-- NowBookIt Embedded Script Placeholder -->\n` +
                `<div id="nbi-widget-container" data-account="winters-hollow-denmark-9812"></div>\n` +
                `<script src="https://widget.nowbookit.com/iframe-res-widget.js"></script>\n` +
                `<script>\n` +
                `  window.addEventListener('DOMContentLoaded', () => {\n` +
                `    NowBookIt.init({\n` +
                `      containerId: 'nbi-widget-container',\n` +
                `      theme: 'dark',\n` +
                `      colors: { primary: '#c5a880', background: '#151412' }\n` +
                `    });\n` +
                `  });\n` +
                `</script>`}
              </pre>
            </div>

            {/* Offline backup guidelines */}
            <div className="bg-editorial-card rounded border border-editorial-border p-6 font-sans text-xs space-y-3.5 shadow-sm">
              <h4 className="font-serif text-editorial-text font-bold text-sm">Offline Backups & Human Support</h4>
              <p className="text-editorial-muted font-light leading-relaxed">
                If your physical network connection is unstable during stormy weather conditions and digital bookings fail, please reach us directly via our customer care channels:
              </p>
              <div className="space-y-1.5 pl-1 font-light text-editorial-muted text-xs">
                <span className="block">📞 Phone Support: <strong className="text-editorial-gold hover:underline">0482 040 956</strong></span>
                <span className="block">✉️ Mail Support: <strong className="text-editorial-gold hover:underline break-all">wintershollowdenmark@gmail.com</strong></span>
                <span className="block">⏰ Office timing: <span className="text-editorial-text">Wed – Sun from 1:00 PM – Late</span></span>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
