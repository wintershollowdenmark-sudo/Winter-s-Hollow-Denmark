/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, PlusCircle, CheckCircle2, ChevronLeft, ChevronRight, X, LayoutGrid, Sparkles, Image, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'atmosphere' | 'food' | 'cocktails' | 'gatherings'>('all');
  const [galleryList, setGalleryList] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Live Photography upload simulation states
  const [photoAdminMode, setPhotoAdminMode] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'atmosphere' | 'food' | 'cocktails' | 'gatherings'>('food');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [uploadMessage, setUploadMessage] = useState('');

  // Handle active filter criteria
  const filteredItems = galleryList.filter((item) => {
    return activeFilter === 'all' || item.category === activeFilter;
  });

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;

    const newItem: GalleryItem = {
      id: `gal_custom_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      url: newUrl,
      description: newDesc || "Custom customer snapshot."
    };

    setGalleryList([newItem, ...galleryList]);
    setNewTitle('');
    setNewUrl('');
    setNewDesc('');
    setUploadMessage('Photo added to showcase gallery!');
    setTimeout(() => setUploadMessage(''), 4000);
  };

  const handleNextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div id="gallery-container" className="pt-24 min-h-screen bg-[#060c18] text-[#f5f5f5]">
      
      {/* Page Title & Mission */}
      <section id="gallery-header" className="py-12 bg-[#091122] border-b border-amber-500/10 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber-500 font-bold font-sans">
            PHOTOGRAPHY SHOWCASEPORTFOLIO
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Our Atmospheric Gallery
          </h1>
          <p className="text-slate-300 font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            A visual reflection of Winter&apos;s Hollow physical venue, signature plates, handcrafted mixology, and celebratory sittings.
          </p>
        </div>
      </section>

      {/* Main Filter Pills & Portfolio Upload Toggle Row */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Dynamic Action Warnings */}
        {uploadMessage && (
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded text-green-400 text-sm flex items-center gap-2 font-sans animate-fade-in">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{uploadMessage}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-900 pb-5">
          {/* Pills filters */}
          <div className="flex flex-wrap gap-2 font-sans text-xs">
            {[
              { id: 'all', label: 'ALL IMAGES' },
              { id: 'atmosphere', label: 'VENUE & VIBES' },
              { id: 'food', label: 'SEASONAL FOOD' },
              { id: 'cocktails', label: 'MIXOLOGY & DRINKS' },
              { id: 'gatherings', label: 'functions' }
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => { setActiveFilter(pill.id as any); setLightboxIndex(null); }}
                className={`px-4 py-2 rounded font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeFilter === pill.id
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                    : 'bg-[#091122] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Quick Admin Toggle to make "easy to add" completely operational */}
          <button
            onClick={() => setPhotoAdminMode(!photoAdminMode)}
            className={`px-4 py-2 rounded text-xs font-sans tracking-wide font-semibold border transition-all ${
              photoAdminMode 
                ? 'bg-amber-500/15 border-amber-500 text-amber-400' 
                : 'bg-[#091122] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {photoAdminMode ? 'Hide Portfolio Editor' : 'Upload To Gallery'}
          </button>
        </div>

        {/* Photography Live Admin Block */}
        {photoAdminMode && (
          <div className="bg-[#091122] border border-amber-500/20 rounded-lg p-6 font-sans shadow-xl animate-fade-in text-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
              <Camera className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-serif text-white font-semibold">Live Photography Portfolio Uploader</h3>
            </div>

            <form onSubmit={handleAddPhoto} className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 space-y-1">
                <label className="text-slate-400 font-medium">Image Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hearth Flame Firewood Close-up"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#060c18] border border-slate-800 focus:border-amber-500 rounded px-3 py-2 text-white outline-none"
                />
              </div>

              <div className="md:col-span-3 space-y-1">
                <label className="text-slate-400 font-medium">Visual Group Category *</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full bg-[#060c18] border border-slate-800 py-2.5 px-3 text-slate-300 outline-none"
                >
                  <option value="atmosphere">Venue Atmosphere & Vibes</option>
                  <option value="food">Seasonal Plate Selection</option>
                  <option value="cocktails">Craft Cocktails Lounge</option>
                  <option value="gatherings">Functions & Dinner Classes</option>
                </select>
              </div>

              <div className="md:col-span-5 space-y-1">
                <label className="text-slate-400 font-medium">Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/... or picsum links"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full bg-[#060c18] border border-slate-800 focus:border-amber-500 rounded px-3 py-2 text-white outline-none"
                />
              </div>

              <div className="md:col-span-9 space-y-1">
                <label className="text-slate-400">Brief Description</label>
                <input
                  type="text"
                  placeholder="e.g. Captured during our autumn solstice dinner sittings..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-[#060c18] border border-slate-800 focus:border-amber-500 rounded px-3 py-2 text-white outline-none"
                />
              </div>

              <div className="md:col-span-3 flex items-end">
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-bold py-2.5 rounded text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Push Photo</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Dynamic Responsive Image Grid Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-photo-card-${item.id}`}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-[#091122] border border-slate-900 shadow-lg cursor-pointer max-h-96 transition-all duration-300 hover:scale-[1.01]"
            >
              {/* Visual image */}
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />

              {/* Decorative Border highlight */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060c18] via-[#060c18]/50 to-transparent p-5 pt-16 flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity">
                <div className="space-y-1 text-xs">
                  <span className="text-[9px] uppercase font-bold text-amber-500 tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded w-fit block mb-1">
                    {item.category.replace('-', ' ')}
                  </span>
                  
                  <h4 className="text-white font-serif font-semibold text-sm group-hover:text-amber-400 transition-colors tracking-tight line-clamp-1">
                    {item.title}
                  </h4>
                  
                  <p className="text-slate-400 text-[10px] truncate leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Eye Glass Overlays Hover Feedback */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/80 p-2 rounded backdrop-blur-md">
                <Eye className="w-4 h-4 text-amber-400" />
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-[#091122]/30 border border-slate-900 rounded p-6">
            <Image className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-bounce" />
            <p className="text-slate-400 text-sm font-sans">No gallery snapshot matches this portfolio category currently.</p>
            <button 
              onClick={() => setActiveFilter('all')}
              className="mt-3 text-xs text-amber-500 underline font-semibold font-sans"
            >
              Show all photos
            </button>
          </div>
        )}

      </section>

      {/* --- PREMIUM PORTRAIT IMMERSIVE LIGHTBOX OVERLAY --- */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          id="gallery-lightbox-overlay"
          className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-md flex flex-col justify-between p-6 md:p-8 animate-fade-in font-sans"
        >
          {/* Top panel bar */}
          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-900 pb-4">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-amber-500" />
              <span>
                Winter&apos;s Hollow Lens Focus ({lightboxIndex + 1} / {filteredItems.length})
              </span>
            </div>
            
            <button
              onClick={() => setLightboxIndex(null)}
              className="text-slate-400 hover:text-white p-2 bg-slate-900 rounded-full transition-colors focus:ring-2 focus:ring-amber-500"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5 text-amber-400" />
            </button>
          </div>

          {/* Core Sliding Window Area */}
          <div className="flex-1 flex items-center justify-between gap-4 py-6">
            
            {/* Left Button */}
            <button
              onClick={handlePrevPhoto}
              className="p-3 bg-slate-900/60 hover:bg-slate-850 rounded-full text-slate-300 hover:text-amber-400 transition-all focus:outline-none flex-shrink-0"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Centered Image display frame */}
            <div className="relative max-w-4xl max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded shadow-2xl border border-slate-900 animate-scale-up"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Button */}
            <button
              onClick={handleNextPhoto}
              className="p-3 bg-slate-900/60 hover:bg-slate-850 rounded-full text-slate-300 hover:text-amber-400 transition-all focus:outline-none flex-shrink-0"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

          </div>

          {/* Bottom Caption detail block card */}
          <div className="max-w-xl mx-auto w-full bg-[#091122]/90 border border-slate-800/80 rounded-xl p-5 text-center text-xs space-y-2 relative shadow-2xl">
            <span className="text-[9px] uppercase font-bold text-amber-500 tracking-widest bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded w-fit mx-auto block">
              {filteredItems[lightboxIndex].category.replace('-', ' ')}
            </span>
            <h3 className="text-sm font-serif font-bold text-white tracking-tight">{filteredItems[lightboxIndex].title}</h3>
            <p className="text-slate-400 font-sans text-[11px] leading-relaxed font-light">{filteredItems[lightboxIndex].description}</p>
          </div>

        </div>
      )}

    </div>
  );
}
