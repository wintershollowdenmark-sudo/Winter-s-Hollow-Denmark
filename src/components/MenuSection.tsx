/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Search, Filter, BookOpen, Upload, Plus, Trash2, CheckCircle2, FileText, Wine, RefreshCw } from 'lucide-react';
import { FOOD_ITEMS, COCKTAIL_ITEMS } from '../data';
import { MenuItem, CocktailItem } from '../types';

export default function MenuSection() {
  const [menuType, setMenuType] = useState<'food' | 'cocktails'>('food');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string>('ALL');
  const [selectedCocktailCat, setSelectedCocktailCat] = useState<string>('ALL');

  // Interactive Live Admin Mode for "Easy to Update / Structural Replacements" requirement
  const [adminMode, setAdminMode] = useState(false);
  const [foodMenu, setFoodMenu] = useState<MenuItem[]>(FOOD_ITEMS);
  const [cocktailMenu, setCocktailMenu] = useState<CocktailItem[]>(COCKTAIL_ITEMS);
  
  // PDF/Image mock uploader states
  const [pdfFile, setPdfFile] = useState<{name: string, date: string} | null>({
    name: "Winters_Hollow_Winter_Menu_2026.pdf",
    date: "June 2026"
  });
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states for adding new items
  const [newFood, setNewFood] = useState({
    name: '',
    price: '',
    category: 'mains' as 'starters' | 'mains' | 'desserts' | 'sides',
    description: '',
    dietary: [] as string[],
  });

  const [newCocktail, setNewCocktail] = useState({
    name: '',
    price: '',
    category: 'signature' as 'signature' | 'seasonal' | 'classics' | 'temperance',
    flavorProfile: '',
    glassware: '',
    description: '',
    ingredients: '',
  });

  // Filter criteria logic
  const filteredFood = foodMenu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiet = selectedDietary === 'ALL' || item.dietary.includes(selectedDietary as any);
    return matchesSearch && matchesDiet;
  });

  const filteredCocktails = cocktailMenu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.flavorProfile.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCocktailCat === 'ALL' || item.category === selectedCocktailCat;
    return matchesSearch && matchesCat;
  });

  const handleDietaryToggle = (diet: string) => {
    setSelectedDietary(prev => prev === diet ? 'ALL' : diet);
  };

  const handleCocktailCatToggle = (cat: string) => {
    setSelectedCocktailCat(prev => prev === cat ? 'ALL' : cat);
  };

  const handleAddFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFood.name || !newFood.price) return;

    const newItem: MenuItem = {
      id: `food_custom_${Date.now()}`,
      name: newFood.name,
      description: newFood.description || 'Delightfully prepared and detailed with local seasonings.',
      price: parseFloat(newFood.price),
      category: newFood.category,
      dietary: newFood.dietary as any,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400'
    };

    setFoodMenu([newItem, ...foodMenu]);
    setNewFood({
      name: '',
      price: '',
      category: 'mains',
      description: '',
      dietary: [],
    });
    setUploadSuccessMsg('Dish added to live menu successfully!');
    setTimeout(() => setUploadSuccessMsg(''), 4000);
  };

  const handleAddCocktail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCocktail.name || !newCocktail.price) return;

    const newItem: CocktailItem = {
      id: `cocktail_custom_${Date.now()}`,
      name: newCocktail.name,
      price: parseFloat(newCocktail.price),
      ingredients: newCocktail.ingredients.split(',').map(i => i.trim()).filter(Boolean),
      description: newCocktail.description || 'Exquisite mixed craft elixir.',
      category: newCocktail.category,
      flavorProfile: newCocktail.flavorProfile || 'Complex & Botanical',
      glassware: newCocktail.glassware || 'Coupe Glass',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400'
    };

    setCocktailMenu([newItem, ...cocktailMenu]);
    setNewCocktail({
      name: '',
      price: '',
      category: 'signature',
      flavorProfile: '',
      glassware: '',
      description: '',
      ingredients: '',
    });
    setUploadSuccessMsg('Cocktail added to live mixology board!');
    setTimeout(() => setUploadSuccessMsg(''), 4000);
  };

  const handleDeleteFood = (id: string) => {
    setFoodMenu(foodMenu.filter(item => item.id !== id));
  };

  const handleDeleteCocktail = (id: string) => {
    setCocktailMenu(cocktailMenu.filter(item => item.id !== id));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfFile({
        name: file.name,
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      });
      setUploadSuccessMsg(`Successfully uploaded physical menu: ${file.name}`);
      setTimeout(() => setUploadSuccessMsg(''), 5000);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div id="menus-section-container" className="pt-24 min-h-screen bg-editorial-bg text-editorial-text">
      
      {/* Dynamic Header with Sub-options */}
      <section id="menus-header" className="py-12 bg-editorial-card border-b border-editorial-border text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-editorial-gold font-bold font-sans">
            WINTER&apos;S HOLLOW DENMARK
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-editorial-text tracking-tight animate-fade-in">
            Seasonal Gastronomy
          </h1>
          <p className="text-editorial-muted font-sans text-sm max-w-xl mx-auto font-light leading-relaxed">
            Carefully curated, easily updated, and reflecting high-end local sourcing from Western Australia&apos;s farms, valleys, and deep ocean banks.
          </p>

          {/* Menu Category Switcher */}
          <div id="menu-switchers-row" className="flex justify-center space-x-1 pt-6 font-sans">
            <button
              onClick={() => { setMenuType('food'); setSearchTerm(''); }}
              className={`px-6 py-3.5 text-xs uppercase tracking-widest font-bold rounded-l transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                menuType === 'food'
                  ? 'bg-editorial-gold text-editorial-bg shadow-sm hover:bg-editorial-gold-light border border-editorial-gold'
                  : 'bg-editorial-bg text-editorial-muted border border-editorial-border hover:text-editorial-text'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Food Menu</span>
            </button>
            <button
              onClick={() => { setMenuType('cocktails'); setSearchTerm(''); }}
              className={`px-6 py-3.5 text-xs uppercase tracking-widest font-bold rounded-r transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                menuType === 'cocktails'
                  ? 'bg-editorial-gold text-editorial-bg shadow-sm hover:bg-editorial-gold-light border border-editorial-gold'
                  : 'bg-editorial-bg text-editorial-muted border border-editorial-border hover:text-editorial-text'
              }`}
            >
              <Wine className="w-4 h-4" />
              <span>Cocktails & Drinks</span>
            </button>
          </div>
        </div>
      </section>

      {/* Admin Toggle Row & Physical Uploaders Link */}
      <section className="bg-editorial-card/50 py-3 border-b border-editorial-border px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          
          {/* Physical PDF info & upload button */}
          <div className="flex items-center gap-3 text-xs font-sans text-editorial-muted font-light">
            <FileText className="w-4 h-4 text-editorial-gold" />
            {pdfFile ? (
              <span>
                Active printable: <strong className="text-editorial-text font-normal">{pdfFile.name}</strong> ({pdfFile.date})
              </span>
            ) : (
              <span>No printable PDF initialized yet.</span>
            )}
            <button 
              onClick={triggerFileSelect}
              className="text-editorial-gold hover:text-editorial-gold-dark font-bold underline ml-2 cursor-pointer flex items-center gap-1"
            >
              <Upload className="w-3.5 h-3.5 text-editorial-gold" />
              <span>Replace PDF</span>
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept=".pdf,image/*" 
              className="hidden" 
            />
          </div>

          <div className="flex items-center gap-2 font-sans">
            <button
              onClick={() => setAdminMode(!adminMode)}
              className={`px-4 py-1.5 rounded text-xs tracking-widest uppercase font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                adminMode 
                  ? 'bg-editorial-gold/15 border-editorial-gold text-editorial-gold' 
                  : 'bg-editorial-bg border-editorial-border text-editorial-muted hover:text-editorial-text'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{adminMode ? 'Hide Menu Editor' : 'Menu Structural Editor'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Filter & Search Control Panel */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success or Action logs */}
        {uploadSuccessMsg && (
          <div className="mb-6 p-4 bg-editorial-gold/10 border border-editorial-gold/20 rounded text-editorial-gold text-sm flex items-center gap-2 font-sans animate-fade-in">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{uploadSuccessMsg}</span>
          </div>
        )}

        <div className="bg-editorial-card rounded border border-editorial-border p-5 flex flex-col xl:flex-row gap-5 items-stretch xl:items-center justify-between font-sans shadow-md">
          
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-editorial-muted/60" />
            <input
              type="text"
              placeholder={menuType === 'food' ? "Search venison, steak, oysters, desserts..." : "Search smoked whisky, gin martini, bitters..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-editorial-bg border border-editorial-border focus:border-editorial-gold text-editorial-text rounded py-3 pl-11 pr-4 text-xs outline-none transition-all font-sans"
            />
          </div>

          {/* Core filter pills based on active module type */}
          {menuType === 'food' ? (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-editorial-muted flex items-center gap-1.5 mr-1 font-semibold uppercase tracking-wider">
                <Filter className="w-3.5 h-3.5 text-editorial-gold" />
                <span>Dietary:</span>
              </span>
              {['ALL', 'GF', 'V', 'VG', 'DF', 'NF'].map((diet) => (
                <button
                  key={diet}
                  onClick={() => setSelectedDietary(diet)}
                  className={`px-3.5 py-1.5 rounded text-[10px] font-bold tracking-widest transition-all duration-200 cursor-pointer ${
                    selectedDietary === diet
                      ? 'bg-editorial-gold text-editorial-bg border border-editorial-gold font-bold'
                      : 'bg-editorial-bg text-editorial-muted hover:text-editorial-text border border-editorial-border'
                  }`}
                >
                  {diet === 'ALL' ? 'ALL DISHES' : diet}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-editorial-muted flex items-center gap-1.5 mr-1 font-semibold uppercase tracking-wider">
                <Filter className="w-3.5 h-3.5 text-editorial-gold" />
                <span>Lineup:</span>
              </span>
              {[
                { tag: 'ALL', label: 'ALL DRINKS' },
                { tag: 'signature', label: 'SIGNATURES' },
                { tag: 'seasonal', label: 'SEASONAL' },
                { tag: 'classics', label: 'CLASSICS' },
                { tag: 'temperance', label: 'TEMPERANCE (0%)' }
              ].map((category) => (
                <button
                  key={category.tag}
                  onClick={() => setSelectedCocktailCat(category.tag)}
                  className={`px-3.5 py-1.5 rounded text-[10px] font-bold tracking-widest transition-all duration-200 uppercase cursor-pointer ${
                    selectedCocktailCat === category.tag
                      ? 'bg-editorial-gold text-editorial-bg border border-editorial-gold font-bold'
                      : 'bg-editorial-bg text-editorial-muted hover:text-editorial-text border border-editorial-border'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Structural Editor Module Drawer (If Toggled) */}
        {adminMode && (
          <div className="mt-6 bg-editorial-card border border-editorial-gold/20 rounded p-6 font-sans shadow-xl animate-fade-in text-xs">
            <h3 className="text-sm text-editorial-gold font-serif font-bold mb-4 flex items-center gap-2 uppercase tracking-wider">
              <Plus className="w-5 h-5 text-editorial-gold" />
              <span>Add seasonal item to {menuType === 'food' ? 'Food board' : 'Mixology board'}</span>
            </h3>

            {menuType === 'food' ? (
              <form onSubmit={handleAddFood} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Dish Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Redgum Woodcoal Lamb Loin"
                    value={newFood.name}
                    onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Price ($ AUD) *</label>
                  <input
                    type="number"
                    required
                    placeholder="42"
                    value={newFood.price}
                    onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Category *</label>
                  <select
                    value={newFood.category}
                    onChange={(e) => setNewFood({ ...newFood, category: e.target.value as any })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  >
                    <option value="starters" className="bg-editorial-card">Starter / Small Plate</option>
                    <option value="mains" className="bg-editorial-card">Main Dining Course</option>
                    <option value="desserts" className="bg-editorial-card">Sweet Dessert</option>
                    <option value="sides" className="bg-editorial-card">Side Course Dish</option>
                  </select>
                </div>
                <div className="md:col-span-3 space-y-1.5">
                  <label className="text-xs text-editorial-muted block font-medium">Dietary Badges</label>
                  <div className="flex flex-wrap gap-2 pt-1 font-sans">
                    {['GF', 'V', 'VG', 'DF', 'NF'].map((diet) => {
                      const isSel = newFood.dietary.includes(diet);
                      return (
                        <button
                          type="button"
                          key={diet}
                          onClick={() => {
                            if (isSel) {
                              setNewFood({ ...newFood, dietary: newFood.dietary.filter(d => d !== diet) });
                            } else {
                              setNewFood({ ...newFood, dietary: [...newFood.dietary, diet] });
                            }
                          }}
                          className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer font-sans ${
                            isSel ? 'bg-editorial-gold text-editorial-bg' : 'bg-editorial-bg text-editorial-muted border border-editorial-border'
                          }`}
                        >
                          {diet}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="md:col-span-9 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium font-sans">Description & Sourcing Details</label>
                  <input
                    type="text"
                    placeholder="e.g. Pasture-fed lamb, native muntries, parsnip crisps..."
                    value={newFood.description}
                    onChange={(e) => setNewFood({ ...newFood, description: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-3 flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold py-2.5 rounded text-xs uppercase tracking-widest transition-colors cursor-pointer border border-editorial-gold shadow-sm"
                  >
                    Add Live Dish
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleAddCocktail} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Cocktail Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Great Southern Gimlet"
                    value={newCocktail.name}
                    onChange={(e) => setNewCocktail({ ...newCocktail, name: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Price ($ AUD) *</label>
                  <input
                    type="number"
                    required
                    placeholder="22"
                    value={newCocktail.price}
                    onChange={(e) => setNewCocktail({ ...newCocktail, price: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Lineup Group *</label>
                  <select
                    value={newCocktail.category}
                    onChange={(e) => setNewCocktail({ ...newCocktail, category: e.target.value as any })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans font-sans"
                  >
                    <option value="signature" className="bg-editorial-card">Signature Elixir</option>
                    <option value="seasonal" className="bg-editorial-card">Seasonal Special</option>
                    <option value="classics" className="bg-editorial-card">Classic Masterpiece</option>
                    <option value="temperance" className="bg-editorial-card">Temperance (0% Alcohol)</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium">Glassware</label>
                  <input
                    type="text"
                    placeholder="e.g. Crystal Coupe"
                    value={newCocktail.glassware}
                    onChange={(e) => setNewCocktail({ ...newCocktail, glassware: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium font-sans">Flavor Profile</label>
                  <input
                    type="text"
                    placeholder="e.g. Heavy, Smoky & Sweet"
                    value={newCocktail.flavorProfile}
                    onChange={(e) => setNewCocktail({ ...newCocktail, flavorProfile: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium font-sans">Ingredients (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="Local Gin, Lemon Myrtle, tonic, sea salt"
                    value={newCocktail.ingredients}
                    onChange={(e) => setNewCocktail({ ...newCocktail, ingredients: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-5 space-y-1">
                  <label className="text-xs text-editorial-muted block font-medium font-sans">Aroma & Sensory Description</label>
                  <input
                    type="text"
                    placeholder="Spiced botanical profile finished under cedar-smoke cloche."
                    value={newCocktail.description}
                    onChange={(e) => setNewCocktail({ ...newCocktail, description: e.target.value })}
                    className="w-full bg-editorial-bg border border-editorial-border rounded px-3 py-2 text-sm text-editorial-text outline-none focus:border-editorial-gold font-sans"
                  />
                </div>
                <div className="md:col-span-3 flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-editorial-gold hover:bg-editorial-gold-light text-editorial-bg font-sans font-bold py-2.5 rounded text-xs uppercase tracking-widest transition-colors cursor-pointer border border-editorial-gold shadow-sm"
                  >
                    Add Live Cocktail
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Dynamic Items Render Lists */}
        {menuType === 'food' ? (
          <div className="space-y-16 mt-8 animate-fade-in">
            {['starters', 'mains', 'desserts', 'sides'].map((cat) => {
              const items = filteredFood.filter(it => it.category === cat);
              if (items.length === 0) return null;

              const categoryTitles = {
                starters: "To Commemorate (Small Plates & Oysters)",
                mains: "The Central Hearth (Principal Courses)",
                desserts: "The Solace (Desserts & Sweet Endings)",
                sides: "Accompanying Accents (Sides)"
              };

              return (
                <div key={cat} id={`menu-category-group-${cat}`} className="space-y-6">
                  {/* Category Banner Title */}
                  <div className="border-b border-editorial-border pb-3 flex items-baseline justify-between">
                    <h3 className="font-serif text-lg sm:text-2xl text-editorial-gold font-bold tracking-tight">
                      {categoryTitles[cat as keyof typeof categoryTitles]}
                    </h3>
                    <span className="text-[10px] font-sans text-editorial-muted uppercase tracking-widest font-bold">{items.length} Options</span>
                  </div>

                  {/* Menu List of items with Physical Typography */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 font-sans">
                    {items.map((item) => (
                      <div 
                        key={item.id} 
                        id={`menu-dish-item-${item.id}`}
                        className="group flex flex-col sm:flex-row gap-4 items-start bg-editorial-card p-4 rounded border border-editorial-border hover:border-editorial-gold/25 hover:bg-editorial-card-light/40 transition-all duration-305"
                      >
                        {item.image && (
                          <div className="w-24 h-24 rounded overflow-hidden flex-shrink-0 border border-editorial-border relative bg-editorial-bg">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-baseline gap-4">
                            <h4 className="text-base text-editorial-text group-hover:text-editorial-gold transition-colors font-serif font-bold flex flex-wrap items-center gap-2">
                              <span>{item.name}</span>
                              {item.isSignature && (
                                <span className="bg-editorial-gold/10 text-editorial-gold text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded border border-editorial-gold/20 h-fit block font-sans">
                                  Hearth choice
                                </span>
                              )}
                            </h4>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-editorial-gold font-mono font-bold text-sm">${item.price}</span>
                              {adminMode && (
                                <button
                                  onClick={() => handleDeleteFood(item.id)}
                                  className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors cursor-pointer"
                                  title="Delete item"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-editorial-muted font-sans leading-relaxed font-light">
                            {item.description}
                          </p>

                          <div className="flex items-center gap-1.5 pt-1 font-sans">
                            {item.dietary.map((diet) => (
                              <span key={diet} className="text-[9px] font-sans px-2 py-0.5 bg-editorial-bg text-editorial-muted border border-editorial-border font-bold rounded tracking-wide">
                                {diet}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {filteredFood.length === 0 && (
              <div className="text-center py-12 bg-editorial-card border border-editorial-border rounded p-6">
                <p className="text-editorial-muted text-xs font-sans">No seasonal dishes match your active search terms or dietary indicators.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedDietary('ALL'); }}
                  className="mt-3 text-xs text-editorial-gold underline font-bold font-sans cursor-pointer"
                >
                  Clear Active Filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-16 mt-8 animate-fade-in">
            {['signature', 'seasonal', 'classics', 'temperance'].map((cat) => {
              const items = filteredCocktails.filter(it => it.category === cat);
              if (items.length === 0) return null;

              const categoryTitles = {
                signature: "Hollow Masterpieces (Our Handcrafted Signatures)",
                seasonal: "Western Autumnal Sittings (Seasonal Specials)",
                classics: "The Resolute Keepers (Traditional Restyled Classics)",
                temperance: "Temperance Botanic (0% Non-Alcoholic Elixirs)"
              };

              return (
                <div key={cat} id={`menu-cocktail-group-${cat}`} className="space-y-6 animate-fade-in font-sans">
                  {/* Category Banner Title */}
                  <div className="border-b border-editorial-border pb-3 flex items-baseline justify-between">
                    <h3 className="font-serif text-lg sm:text-2xl text-editorial-gold font-bold tracking-tight">
                      {categoryTitles[cat as keyof typeof categoryTitles]}
                    </h3>
                    <span className="text-[10px] font-sans text-editorial-muted uppercase tracking-widest font-bold">{items.length} Drinks</span>
                  </div>

                  {/* Menu List of Cocktails with Interactive Styling */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {items.map((item) => (
                      <div 
                        key={item.id} 
                        id={`menu-cocktail-item-${item.id}`}
                        className="group flex flex-col sm:flex-row gap-4 items-start bg-editorial-card p-4 rounded border border-editorial-border hover:border-editorial-gold/25 hover:bg-editorial-card-light/40 transition-all duration-305"
                      >
                        {item.image && (
                          <div className="w-24 h-24 rounded overflow-hidden flex-shrink-0 border border-editorial-border relative bg-editorial-bg">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-baseline gap-4">
                            <h4 className="text-base text-editorial-text group-hover:text-editorial-gold transition-colors font-serif font-bold flex flex-wrap items-baseline gap-2">
                              <span>{item.name}</span>
                              <span className="text-[9px] uppercase font-bold text-editorial-gold/70 tracking-widest font-sans">
                                {item.flavorProfile}
                              </span>
                            </h4>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-editorial-gold font-mono font-bold text-sm">${item.price}</span>
                              {adminMode && (
                                <button
                                  onClick={() => handleDeleteCocktail(item.id)}
                                  className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors cursor-pointer"
                                  title="Delete cocktail"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-editorial-muted font-sans leading-relaxed font-light">
                            {item.description}
                          </p>

                          <div className="text-[10px] font-sans text-editorial-muted/70 flex flex-wrap gap-x-3 gap-y-1">
                            <span>Glass: <strong className="text-editorial-text font-normal">{item.glassware}</strong></span>
                            <span>•</span>
                            <span className="line-clamp-1">Ingredients: <strong className="text-editorial-text font-normal">{item.ingredients.join(', ')}</strong></span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {filteredCocktails.length === 0 && (
              <div className="text-center py-12 bg-editorial-card border border-editorial-border rounded p-6">
                <p className="text-editorial-muted text-xs font-sans">No craft cocktails match your current search terms or category s.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedCocktailCat('ALL'); }}
                  className="mt-3 text-xs text-editorial-gold underline font-bold font-sans cursor-pointer"
                >
                  Clear Active Filters
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Preparations for future Takeaway Online Ordering Systems (BOB / Bopple) */}
      <section id="takeaway-preparation" className="py-16 bg-editorial-card border-t border-editorial-border text-center px-4">
        <div className="max-w-2xl mx-auto space-y-4">
          <Wine className="w-8 h-8 text-editorial-gold mx-auto animate-bounce" />
          <h3 className="text-xl font-serif text-editorial-text font-bold">Preparation for Takeaway & Online Dining</h3>
          <p className="text-editorial-muted font-sans text-xs leading-relaxed font-light max-w-lg mx-auto">
            We are structuring our back-ends and architecture to integrate with high-end regional delivery platforms. 
            In the future, guests will be able to order signature courses, cocktail packages, and gift cards instantly via 
            <strong className="text-editorial-gold font-medium"> Bopple</strong> or online hospitality widgets right here. Stay tuned for spring announcements!
          </p>
          <div className="pt-2 flex justify-center gap-3 font-sans">
            <span className="px-3 py-1 bg-editorial-bg border border-editorial-border text-[9px] uppercase font-bold text-editorial-gold rounded tracking-widest">
              Bopple ready
            </span>
            <span className="px-3 py-1 bg-editorial-bg border border-editorial-border text-[9px] uppercase font-bold text-editorial-gold rounded tracking-widest">
              Takeaway compliant
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
