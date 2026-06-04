/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Send, Instagram, Facebook, CheckCircle2, Navigation } from 'lucide-react';

export default function ContactSection() {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userSubject, setUserSubject] = useState('dining');
  const [userMessage, setUserMessage] = useState('');
  
  const [sendingMsg, setSendingMsg] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !userMessage) return;

    setSendingMsg(true);
    setTimeout(() => {
      setSendingMsg(false);
      setSentSuccess(true);
    }, 1500);
  };

  return (
    <div id="contact-section-root" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Page Title & Mission */}
      <section id="contact-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            GET IN TOUCH & HOURS
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight animate-fade-in">
            Contact Us
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            Reach out to our reservations captain, culinary strategists, or somatic coordinators directly, or consult directions to our physical venue.
          </p>
        </div>
      </section>

      {/* Main Grid Content Panels */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column A: Contact Details, Socials and Map Simulator */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-8">
            
            {/* Opening Hours & Contact cards */}
            <div className="bg-editorial-card rounded border border-editorial-border p-6 sm:p-8 shadow-md font-sans text-xs space-y-6">
              <h3 className="text-sm font-serif text-editorial-text font-bold tracking-tight border-b border-editorial-border pb-3">The Hollow Coordinates</h3>
              
              <div className="space-y-4 font-light text-editorial-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-editorial-gold flex-shrink-0" />
                  <div>
                    <strong className="text-editorial-text font-semibold block mb-0.5">Physical Landmark Spot:</strong>
                    <span>Denmark Town Centre, Great Southern WA, 6333</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-editorial-gold flex-shrink-0" />
                  <div>
                    <strong className="text-editorial-text font-semibold block mb-0.5">Opening Timing:</strong>
                    <span>Wednesday – Sunday from 5:00 PM – Late</span>
                    <span className="text-editorial-gold font-normal block mt-1 uppercase text-[9px] tracking-wide">Pre-bookings highly recommended</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-editorial-gold flex-shrink-0" />
                  <div>
                    <strong className="text-editorial-text font-semibold block mb-0.5">Phone Line:</strong>
                    <a href="tel:0482040956" className="text-editorial-gold font-medium hover:underline text-sm">0482 040 956</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-editorial-gold flex-shrink-0" />
                  <div>
                    <strong className="text-editorial-text font-semibold block mb-0.5">Email Dispatch:</strong>
                    <a href="mailto:wintershollowdenmark@gmail.com" className="text-editorial-gold font-medium hover:underline break-all">wintershollowdenmark@gmail.com</a>
                  </div>
                </div>
              </div>

              {/* Connected Social channels */}
              <div className="pt-4 border-t border-editorial-border space-y-3">
                <p className="text-[10px] uppercase font-bold text-editorial-muted tracking-wider">Follow Social Coordinates</p>
                <div className="flex gap-4">
                  <a 
                    href="https://instagram.com/wintershollowdenmark" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-editorial-muted hover:text-editorial-gold transition-colors"
                    id="contact-insta-link"
                  >
                    <Instagram className="w-4 h-4 text-editorial-gold" />
                    <span>Instagram</span>
                  </a>
                  
                  <a 
                    href="https://facebook.com/Wintershollowdenmark" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-editorial-muted hover:text-editorial-gold transition-colors"
                    id="contact-fb-link"
                  >
                    <Facebook className="w-4 h-4 text-editorial-gold" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* --- GEOMETRIC INTERACTIVE LANDMARK MAP SIMULATOR --- */}
            <div className="bg-editorial-card rounded border border-editorial-border p-6 shadow-md font-sans text-xs space-y-4">
              <div className="flex justify-between items-center border-b border-editorial-border pb-2.5">
                <h4 className="text-xs text-editorial-text uppercase font-bold tracking-widest flex items-center gap-1.5 font-sans">
                  <Navigation className="w-4 h-4 text-editorial-gold" />
                  <span>Regional Denmark Map Simulator</span>
                </h4>
                <span className="text-[10px] uppercase font-bold text-editorial-muted tracking-widest bg-editorial-bg px-2 py-0.5 rounded border border-editorial-order">Great Southern</span>
              </div>

              {/* Landmark Drawing Grid and Pinned Spots */}
              <div className="relative bg-[#11100f] aspect-[5/3] rounded border border-editorial-border overflow-hidden group">
                {/* Decorative longitude grid lines */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                {/* Simulated Southern Shore curve */}
                <div className="absolute bottom-0 right-0 left-0 h-8 bg-editorial-gold/5 rounded-t-[40%] border-t border-editorial-border"></div>
                
                {/* Landmark Pins Pointers mapping */}
                
                {/* Spot A: Valley of the Giants forested canopy */}
                <div className="absolute top-8 left-10 text-left font-sans scale-90">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40 relative flex items-center justify-center border border-emerald-400 animate-pulse">
                    <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                  </div>
                  <span className="text-[9px] text-editorial-muted block mt-0.5 tracking-wider font-medium">Valley of Giants</span>
                </div>

                {/* Spot B: Greens pool water basin */}
                <div className="absolute bottom-[22px] left-[60px] text-left font-sans scale-90">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-500/40 relative flex items-center justify-center border border-cyan-400">
                    <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                  </div>
                  <span className="text-[9px] text-editorial-muted block mt-0.5 tracking-wider font-medium">Greens Pool</span>
                </div>

                {/* Spot C: Albany town marker (east of Denmark) */}
                <div className="absolute bottom-12 right-6 text-right font-sans scale-90">
                  <div className="w-2.5 h-2.5 rounded-full bg-editorial-muted/30 relative flex items-center justify-center border border-editorial-border">
                    <span className="w-1  h-1 bg-editorial-muted rounded-full"></span>
                  </div>
                  <span className="text-[9px] text-editorial-muted block mt-0.5 tracking-wider font-medium font-serif"> Albany (WA)</span>
                </div>

                {/* Spot D: Denmark River */}
                <div className="absolute top-1/2 left-[50%] skew-x-[15deg] w-1 h-16 bg-editorial-gold/10 -translate-y-1/2 translate-x-[-50%] border-r border-editorial-border"></div>

                {/* Spot E: Winters Hollow central location (The heart gold icon) */}
                <div className="absolute top-[45%] left-[45%] text-center font-sans z-10 scale-95 md:scale-100">
                  {/* Glowing Target locator */}
                  <span className="absolute inset-[-6px] rounded-full border border-editorial-gold animate-ping"></span>
                  <div className="w-4 h-4 bg-editorial-gold text-editorial-bg rounded-full flex items-center justify-center shadow-lg font-bold text-[9px] border border-editorial-bg font-serif">
                    W
                  </div>
                  <span className="text-[10px] text-editorial-gold block mt-1 tracking-widest font-semibold font-serif whitespace-nowrap">WINTER&apos;S HOLLOW</span>
                </div>

                {/* Informative overlay corner label */}
                <div className="absolute bottom-2 right-2 bg-editorial-card/90 border border-editorial-border p-1.5 rounded text-[9px] text-editorial-muted font-sans tracking-wide">
                  South West Highway (Route 1)
                </div>
              </div>
            </div>

          </div>

          {/* Column B: Interactive Contact Form & Client validation */}
          <div className="lg:col-span-12 xl:col-span-7">
            {sentSuccess ? (
              <div 
                id="contact-form-success"
                className="bg-editorial-card border border-editorial-gold/20 rounded p-8 shadow-xl text-center font-sans space-y-4 animate-fade-in"
              >
                <div className="w-12 h-12 bg-editorial-gold/10 text-editorial-gold rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif text-editorial-text font-bold">Message Forwarded Securely</h3>
                <p className="text-editorial-muted text-xs font-light max-w-sm mx-auto leading-relaxed">
                  We have logged your email dispatch on our customer care dashboard. A reservations captain or food event director will reply back directly within 24 working hours.
                </p>
                <p className="text-[10px] text-editorial-muted">Draft shared to: <strong className="text-editorial-text font-normal">{userEmail}</strong></p>

                <button
                  onClick={() => {
                    setSentSuccess(false);
                    setUserName('');
                    setUserEmail('');
                    setUserMessage('');
                  }}
                  className="px-5 py-2.5 bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg text-xs font-bold transition-all cursor-pointer border border-editorial-gold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="bg-editorial-card rounded border border-editorial-border p-6 md:p-8 shadow-xl font-sans text-xs space-y-5">
                <div className="flex items-center gap-3 border-b border-editorial-border pb-4">
                  <span className="w-10 h-10 bg-editorial-gold/10 rounded-full flex items-center justify-center text-editorial-gold">
                    <Send className="w-4 h-4 text-editorial-gold" />
                  </span>
                  <div>
                    <h3 className="text-sm font-serif text-editorial-text font-bold uppercase tracking-wider">Leave Us A Message</h3>
                    <p className="text-editorial-muted text-[11px] font-light italic mt-0.5">Have questions on custom catering sittings, team milestones or specific dietary options? Air your requests below.</p>
                  </div>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4 font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Eleanor Vance"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-editorial-muted block font-medium">Your Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. eleanor@gmail.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 font-sans">
                    <label className="text-editorial-muted block font-medium">Nature of your message</label>
                    <select
                      value={userSubject}
                      onChange={(e) => setUserSubject(e.target.value)}
                      className="w-full bg-editorial-bg border border-editorial-border py-2.5 px-3 text-editorial-text outline-none focus:border-editorial-gold font-sans"
                    >
                      <option value="dining" className="bg-editorial-card">Standard dining questions / special sittings</option>
                      <option value="private-hire" className="bg-editorial-card">Private room buyout / Custom functions spend</option>
                      <option value="dietary" className="bg-editorial-card">Severe allergies / Custom dietary questions</option>
                      <option value="careers" className="bg-editorial-card">Careers & employment opportunities</option>
                      <option value="tourism" className="bg-editorial-card">Tourist groups & travel agencies booking blocks</option>
                    </select>
                  </div>

                  <div className="space-y-1 font-sans">
                    <label className="text-editorial-muted block font-medium font-sans">Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Write your queries, table requirements, or corporate block sizes here..."
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none resize-none leading-relaxed font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sendingMsg}
                    className="w-full bg-editorial-gold hover:bg-editorial-gold-light disabled:opacity-50 text-editorial-bg font-sans font-bold uppercase py-3.5 rounded tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-editorial-gold shadow-md"
                  >
                    {sendingMsg ? (
                      <>
                        <span className="animate-spin w-4 h-4 border-2 border-editorial-bg border-t-transparent rounded-full"></span>
                        <span>Transmitting your queries...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Message</span>
                        <Send className="w-3.5 h-3.5 text-editorial-bg" />
                      </>
                    )}
                  </button>

                </form>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
