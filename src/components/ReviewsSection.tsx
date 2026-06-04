/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquare, CheckCircle2, Heart } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS);
  const [writeMode, setWriteMode] = useState(false);
  
  // Custom reviewer states
  const [ratingInput, setRatingInput] = useState(5);
  const [authorInput, setAuthorInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorInput || !textInput) return;

    const newReview: Testimonial = {
      id: `review_custom_${Date.now()}`,
      author: authorInput,
      rating: ratingInput,
      text: textInput,
      source: 'Local',
      date: new Date().toISOString().split('T')[0],
      tags: selectedTags.length > 0 ? selectedTags : ['Highly Reviewed']
    };

    setReviewsList([newReview, ...reviewsList]);
    setAuthorInput('');
    setTextInput('');
    setSelectedTags([]);
    setRatingInput(5);
    setWriteMode(false);
    setSuccessMsg('Thank you! Your testimonial has been securely logged on our local community feed.');
    setTimeout(() => setSuccessMsg(''), 5505);
  };

  // Math variables for visual ratings breakdowns
  const averageRating = (reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length).toFixed(1);
  const fiveStarsCount = reviewsList.filter(r => r.rating === 5).length;
  const fourStarsCount = reviewsList.filter(r => r.rating === 4).length;

  return (
    <div id="reviews-section-root" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Editorial Page Header */}
      <section id="reviews-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            TESTIMONIALS & TRUST PORTAL
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight animate-fade-in">
            Guest Experiences
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            Read certified hospitality reviews from local Western Australians, regional visitors, and global cocktail enthusiasts.
          </p>
        </div>
      </section>

      {/* Trust & Community statistics indicators bar */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Banner */}
        {successMsg && (
          <div className="mb-8 p-4 bg-editorial-gold/10 border border-editorial-gold/20 text-editorial-gold text-sm flex items-center gap-2 font-sans animate-fade-in">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-editorial-card border border-editorial-border rounded p-6 sm:p-8 shadow-xl">
          
          {/* Average Rating big box */}
          <div className="md:col-span-4 text-center space-y-2 border-r border-editorial-border md:pr-6">
            <span className="text-4xl sm:text-6xl font-serif font-bold text-editorial-text">{averageRating}</span>
            <div className="flex justify-center space-x-1 pt-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-editorial-gold text-editorial-gold" />
              ))}
            </div>
            <p className="text-editorial-muted text-[10px] uppercase font-sans tracking-widest font-semibold mt-2 block">Based on {reviewsList.length} verified sittings</p>
          </div>

          {/* Graphical Rating Bar percentage */}
          <div className="md:col-span-5 font-sans space-y-3 px-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-editorial-muted">
                <span>5 Stars (Exceptional)</span>
                <span>{Math.round((fiveStarsCount / reviewsList.length) * 100)}%</span>
              </div>
              <div className="w-full bg-editorial-bg h-[3px] rounded-full overflow-hidden border border-editorial-border/30">
                <div className="h-full bg-editorial-gold" style={{ width: `${(fiveStarsCount / reviewsList.length) * 100}%` }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-editorial-muted">
                <span>4 Stars (Very Good sittings)</span>
                <span>{Math.round((fourStarsCount / reviewsList.length) * 100)}%</span>
              </div>
              <div className="w-full bg-editorial-bg h-[3px] rounded-full overflow-hidden border border-editorial-border/30">
                <div className="h-full bg-editorial-gold/60" style={{ width: `${(fourStarsCount / reviewsList.length) * 100}%` }}></div>
              </div>
            </div>
          </div>

          {/* Quick Review Write trigger call */}
          <div className="md:col-span-3 text-center md:pl-6">
            <button
              onClick={() => setWriteMode(!writeMode)}
              className={`w-full py-3.5 rounded text-xs font-sans tracking-widest font-semibold uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                writeMode 
                  ? 'bg-editorial-gold/10 border border-editorial-gold text-editorial-gold' 
                  : 'bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg border border-editorial-gold shadow-md font-bold'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{writeMode ? 'Close Wizard' : 'Write A Review'}</span>
            </button>
          </div>

        </div>

        {/* Form Composer (If write-mode toggled) */}
        {writeMode && (
          <div className="mt-8 bg-editorial-card border border-editorial-gold/20 rounded p-6 md:p-8 shadow-xl font-sans text-xs space-y-5 animate-fade-in max-w-3xl mx-auto">
            <div className="flex items-center gap-2 border-b border-editorial-border pb-3">
              <Star className="w-5 h-5 text-editorial-gold fill-editorial-gold" />
              <h3 className="text-sm font-serif font-bold text-editorial-text uppercase tracking-wide">Share Your Testimony</h3>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              
              {/* Stars Clickers Input */}
              <div className="space-y-1">
                <label className="text-editorial-muted block font-medium">Overall Rating Score *</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      type="button"
                      key={stars}
                      onClick={() => setRatingInput(stars)}
                      className="p-1 rounded hover:bg-editorial-bg transition-colors focus:outline-none cursor-pointer"
                    >
                      <Star 
                        className={`w-8 h-8 ${ratingInput >= stars ? 'fill-editorial-gold text-editorial-gold' : 'text-editorial-muted/40'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Author name and tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
                <div className="space-y-1 font-sans">
                  <label className="text-editorial-muted block font-medium">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={authorInput}
                    onChange={(e) => setAuthorInput(e.target.value)}
                    className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none font-sans"
                  />
                </div>

                <div className="space-y-1.5 font-sans">
                  <label className="text-editorial-muted block font-medium">Helpful Highlights (Select Tags)</label>
                  <div className="flex flex-wrap gap-2.5">
                    {['Atmosphere', 'Mixology', 'Fine Dining', 'Service', 'Great Wines', 'Cozy Hearth'].map((tag) => {
                      const selected = selectedTags.includes(tag);
                      return (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => handleTagToggle(tag)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                            selected ? 'bg-editorial-gold text-editorial-bg font-bold' : 'bg-editorial-bg text-editorial-muted border border-editorial-border'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-1 font-sans">
                <label className="text-editorial-muted block font-medium">Your Testimony text *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell other diners about the food quality, drinks, wine pairings, and customer care atmosphere..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold rounded py-2 px-3 text-editorial-text outline-none resize-none leading-relaxed font-sans"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold uppercase py-2.5 px-6 rounded text-xs tracking-widest cursor-pointer border border-editorial-gold transition-colors"
                >
                  Publish My Review
                </button>
              </div>

            </form>
          </div>
        )}

        {/* Grid Lists Of Reviews */}
        <div id="reviews-grid-list" className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 animate-fade-in">
          {reviewsList.map((review) => (
            <div 
              key={review.id} 
              id={`review-item-${review.id}`}
              className="bg-editorial-card rounded border border-editorial-border p-6 flex flex-col justify-between hover:border-editorial-gold/30 transition-all font-sans shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm text-editorial-text font-serif font-bold">{review.author}</h4>
                    <span className="text-[10px] text-editorial-muted block mt-0.5 font-light">{review.date} • Verified via {review.source}</span>
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex space-x-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`w-3.5 h-3.5 ${review.rating >= s ? 'fill-editorial-gold text-editorial-gold' : 'text-editorial-muted/30'}`} 
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-editorial-text leading-relaxed font-light italic font-serif">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Tags and badge details */}
              <div className="flex flex-wrap gap-1.5 pt-4 mt-6 border-t border-editorial-border/60 items-center justify-between">
                <div className="flex flex-wrap gap-1 font-sans">
                  {review.tags?.map((t) => (
                    <span key={t} className="text-[8px] font-bold bg-editorial-bg text-editorial-muted border border-editorial-border px-2 py-0.5 rounded tracking-wide uppercase">
                      #{t}
                    </span>
                  ))}
                </div>

                <Heart className="w-3.5 h-3.5 text-editorial-gold/20 hover:text-editorial-gold transition-colors cursor-pointer" />
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
}
