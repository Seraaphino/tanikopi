import React, { useState } from "react";
import { UserProfile, CoffeeProduct, NewsItem, TranslationDictionary } from "../types";

interface HomeViewProps {
  profile: UserProfile;
  dict: TranslationDictionary;
  products: CoffeeProduct[];
  news: NewsItem[];
  onQuickBuy: (product: CoffeeProduct) => void;
  onNavigate: (view: "landing" | "home" | "market" | "education" | "profile") => void;
}

export default function HomeView({
  profile,
  dict,
  products,
  news,
  onQuickBuy,
  onNavigate
}: HomeViewProps) {
  const [selectedVarietyInfo, setSelectedVarietyInfo] = useState<string | null>(null);
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);

  // Price history mock data for our custom SVG glowing graph
  const priceTrends = [
    { label: "Senin", val: 118000 },
    { label: "Selasa", val: 120000 },
    { label: "Rabu", val: 123000 },
    { label: "Kamis", val: 121000 },
    { label: "Jumat", val: 124000 },
    { label: "Sabtu", val: 125000 }
  ];

  // Map variety stats
  const arabicaPrice = "Rp125k";
  const robustaPrice = "Rp58k";
  const caturraPrice = "Rp142k";
  const jurusanPrice = "Rp89k";

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Greeting Segment */}
      <header className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary mb-1">
              {dict.navProfile === "Profil" 
                ? `Selamat Datang, ${profile.fullName || "Valencia"}!` 
                : `Welcome Back, ${profile.fullName || "Valencia"}!`}
            </h1>
            <p className="text-on-surface-variant text-base">
              {dict.taglineWelcome}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="bg-secondary/10 px-4 py-2 rounded-xl flex items-center gap-2 border border-secondary/20">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                monetization_on
              </span>
              <div>
                <p className="text-[9px] font-label-caps text-on-surface-variant tracking-wider">{dict.marketStatus}</p>
                <p className="text-xs font-extrabold text-secondary">{dict.marketStatusVal}</p>
              </div>
            </div>

            <div className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-xl flex items-center gap-2 border border-outline-variant/30">
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              <div>
                <p className="text-[9px] font-label-caps text-on-surface-variant opacity-70">{dict.todayLabel}</p>
                <p className="text-xs font-bold text-primary">24 Mei 2024</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Ticker and Chart Column (8 Cols) */}
        <div className="md:col-span-8 flex flex-col gap-8">
          
          {/* Coffee Price Report */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">trending_up</span>
                {dict.dailyPriceReport}
              </h2>
              <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer" onClick={() => onNavigate("market")}>
                {dict.navProfile === "Profil" ? "Lihat Detail" : "View Market Details"}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {/* Variety 1 */}
              <div 
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedVarietyInfo === "arabica" ? "border-secondary bg-secondary/5" : "border-outline-variant/30 hover:bg-surface-container-low"
                }`}
                onClick={() => setSelectedVarietyInfo("arabica")}
              >
                <p className="text-[10px] font-label-caps text-on-surface-variant leading-none mb-1">Arabica Bajawa</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-primary">{arabicaPrice}</span>
                  <span className="text-[9px] text-outline">/kg</span>
                </div>
                <span className="text-[11px] text-secondary font-bold flex items-center mt-1">
                  <span className="material-symbols-outlined text-xs mr-0.5">arrow_upward</span> +2.4%
                </span>
              </div>

              {/* Variety 2 */}
              <div 
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedVarietyInfo === "robusta" ? "border-secondary bg-secondary/5" : "border-outline-variant/30 hover:bg-surface-container-low"
                }`}
                onClick={() => setSelectedVarietyInfo("robusta")}
              >
                <p className="text-[10px] font-label-caps text-on-surface-variant leading-none mb-1">Robusta Manggarai</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-primary">{robustaPrice}</span>
                  <span className="text-[9px] text-outline">/kg</span>
                </div>
                <span className="text-[11px] text-error font-bold flex items-center mt-1">
                  <span className="material-symbols-outlined text-xs mr-0.5">arrow_downward</span> -0.8%
                </span>
              </div>

              {/* Variety 3 */}
              <div 
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedVarietyInfo === "caturra" ? "border-secondary bg-secondary/5" : "border-outline-variant/30 hover:bg-surface-container-low"
                }`}
                onClick={() => setSelectedVarietyInfo("caturra")}
              >
                <p className="text-[10px] font-label-caps text-on-surface-variant leading-none mb-1">Yellow Caturra</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-primary">{caturraPrice}</span>
                  <span className="text-[9px] text-outline">/kg</span>
                </div>
                <span className="text-[11px] text-secondary font-bold flex items-center mt-1">
                  <span className="material-symbols-outlined text-xs mr-0.5">arrow_upward</span> +5.1%
                </span>
              </div>

              {/* Variety 4 */}
              <div 
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedVarietyInfo === "jurusan" ? "border-secondary bg-secondary/5" : "border-outline-variant/30 hover:bg-surface-container-low"
                }`}
                onClick={() => setSelectedVarietyInfo("jurusan")}
              >
                <p className="text-[10px] font-label-caps text-on-surface-variant leading-none mb-1">Jurusan Flores</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-primary">{jurusanPrice}</span>
                  <span className="text-[9px] text-outline">/kg</span>
                </div>
                <span className="text-[11px] text-outline font-bold flex items-center mt-1">
                  <span className="material-symbols-outlined text-xs mr-0.5">horizontal_rule</span> 0.0%
                </span>
              </div>
            </div>

            {/* Glowing Interactive SVG Line Chart */}
            <div className="bg-surface-container rounded-xl p-4 border border-outline-variant/20 relative">
              <div className="h-44 sm:h-52 w-full mt-2 relative">
                {/* SVG Graph path */}
                <svg className="w-full h-full overflow-visible" viewBox="0 0 600 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient-line" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#386b01" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#386b01" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid lines */}
                  <line x1="0%" y1="20" x2="100%" y2="20" stroke="#d3c3c0" opacity="0.3" strokeDasharray="3" />
                  <line x1="0%" y1="80" x2="100%" y2="80" stroke="#d3c3c0" opacity="0.3" strokeDasharray="3" />
                  <line x1="0%" y1="140" x2="100%" y2="140" stroke="#d3c3c0" opacity="0.3" strokeDasharray="3" />
                  
                  {/* Area fill */}
                  <path 
                    d="M 10 180 Q 120 130 230 70 T 450 60 L 590 30 L 590 200 L 10 200 Z" 
                    fill="url(#gradient-line)" 
                  />
                  
                  {/* Glowing main path line */}
                  <path 
                    d="M 10 180 Q 120 130 230 70 T 450 60 L 590 30" 
                    fill="none" 
                    stroke="#386b01" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className="drop-shadow-[0_2px_8px_rgba(56,107,1,0.5)]" 
                  />

                  {/* Interactive Dot checkpoints */}
                  <circle cx="10" cy="180" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(0)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                  <circle cx="120" cy="140" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(1)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                  <circle cx="230" cy="80" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(2)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                  <circle cx="340" cy="70" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(3)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                  <circle cx="450" cy="55" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(4)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                  <circle cx="590" cy="30" r="5" fill="#386b01" onMouseEnter={() => setHoveredPointIndex(5)} onMouseLeave={() => setHoveredPointIndex(null)} className="cursor-pointer hover:scale-150 transition-all" />
                </svg>

                {/* Floating dynamic interactive tooltip */}
                {hoveredPointIndex !== null && (
                  <div 
                    style={{ 
                      left: hoveredPointIndex === 5 ? "80%" : `${hoveredPointIndex * 17 + 5}%`,
                      top: "20px"
                    }} 
                    className="absolute z-10 bg-primary text-white text-[11px] p-2.5 rounded-lg shadow-lg border border-outline border-none animate-scale-up"
                  >
                    <p className="font-bold opacity-75">{priceTrends[hoveredPointIndex].label}</p>
                    <p className="font-extrabold text-secondary">Rp {priceTrends[hoveredPointIndex].val.toLocaleString("id-ID")}/Kg</p>
                  </div>
                )}
              </div>

              {/* Bottom labels */}
              <div className="flex justify-between items-center text-[10px] font-semibold text-outline tracking-wider mt-4 px-2 border-t border-outline-variant/10 pt-2">
                <span>Senin</span>
                <span>Selasa</span>
                <span>Rabu</span>
                <span>Kamis</span>
                <span>Jumat</span>
                <span>Sabtu (Hari Ini)</span>
              </div>

              <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
                <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-[9px] font-label-caps text-on-surface-variant">Live Price Feed Verified</span>
              </div>
            </div>

            {selectedVarietyInfo && (
              <div className="mt-4 p-4 rounded-xl bg-secondary/5 border border-secondary/20 flex justify-between items-center animate-scale-up">
                <div>
                  <h4 className="text-xs font-bold text-primary capitalize leading-tight mb-1">
                    About {selectedVarietyInfo} Coffee Variety
                  </h4>
                  <p className="text-xs text-on-surface-variant max-w-lg leading-snug">
                    {selectedVarietyInfo === "arabica" && "Flores Arabica Bajawa features a full body profile, with distinct nutty chocolate and sweet caramel undertones. Highly valued globally."}
                    {selectedVarietyInfo === "robusta" && "Mangarai Robusta represents an earthy volcanic robust flavor, high-caffeine bean, preferred for strong blends and direct espressos."}
                    {selectedVarietyInfo === "caturra" && "Yellow Caturra is a rare, sweet, and bright varietal presenting jasmine and lime honeylike profiles. Extremely limited."}
                    {selectedVarietyInfo === "jurusan" && "Jurusan Flores is a highly traditional ancient native sub-variety which offers deep syrupy notes with herbal aftertastes."}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedVarietyInfo(null)}
                  className="p-1 rounded-full hover:bg-surface-container text-primary"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            )}
          </div>

          {/* Best Coffee of the Day */}
          <div>
            <h2 className="text-lg font-bold text-primary mb-4 px-2">
              {dict.navProfile === "Profil" ? "Varian Kopi Terbaik Hari Ini" : "Best Coffee Varieties Today"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1 */}
              <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/30 flex gap-4 p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-24 w-24 rounded-lg bg-cover bg-center shrink-0 relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDxns_GAH0b89WUEU2qn4Bk2D_V81FkEAH1zWTGgXdQvdgnRW9QyoqQedPQeiOr1B2Yw67WWvw1Iwpqc5Be_hdrHgktmayaFKyEgsOLLmgIo4TUNlBC74TRU-dt1RqF5NmkMZ_V5nxwyvagySCjH8uJ0iN_EWlAWC1QAxKlWSCBxqcUezXoCXnTq6ZpwaOZPr-pRxdM_w7GSTCy6Y7kKCencllnYdewkML_ctKvHPBmSXSNErAVoXwFd4hL68mFg1gGwuGaI8UyVGF"
                    alt="Flores Bajawa Full Wash"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="bg-secondary/10 text-secondary text-[9px] font-label-caps px-2 py-0.5 rounded-full w-fit mb-1.5">
                    GRADE 1 SPECIALTY
                  </span>
                  <h3 className="font-extrabold text-sm text-primary leading-tight">Flores Bajawa Full Wash</h3>
                  <p className="text-on-surface-variant text-xs mt-0.5">Notes: Nutty, Caramel, Cocoa</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-secondary font-bold text-xs">Stok: 450kg</span>
                    <button 
                      onClick={() => {
                        const bajawaProd = products.find(p => p.id === "prod-1") || products[0];
                        onQuickBuy(bajawaProd);
                      }}
                      className="text-primary hover:text-secondary flex items-center text-xs font-bold gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">shopping_cart</span> 
                      {dict.buyNowBtn}
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/30 flex gap-4 p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-24 w-24 rounded-lg bg-cover bg-center shrink-0 relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAk2k_2XFcQtUm8_VOXAv5Y2WY67sAoVK0fXyU_YKC0N6memU9eqJekPh2CEex4OUVa6aHeG28b32Re9R8kS2c0aogBHvBjw2IFqkf3LGfH3G1QGVcd_svOwf8JbOZ2a4n4dJNW61ZXCs8lGg6WL4Q9BAjx3hodg-rOl2_X3EH8w1MNFs9k_6BDHmK0hRkhgqEJvJOnPKC8FaWRCGdrrrKKH3erigNL3luPixj0mx1JlUiUGP4tT8DNKQkZaylFDmVbJPUs7YNpksj"
                    alt="Yellow Caturra Honey"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="bg-amber-100 text-amber-800 text-[9px] font-label-caps px-2 py-0.5 rounded-full w-fit mb-1.5">
                    RARE FIND
                  </span>
                  <h3 className="font-extrabold text-sm text-primary leading-tight">Yellow Caturra Honey</h3>
                  <p className="text-on-surface-variant text-xs mt-0.5">Notes: Jasmine, Lime, Raw Honey</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-secondary font-bold text-xs">Stok: 120kg</span>
                    <button 
                      onClick={() => {
                        const caturraProd = products.find(p => p.id === "prod-2") || products[0];
                        onQuickBuy(caturraProd);
                      }}
                      className="text-primary hover:text-secondary flex items-center text-xs font-bold gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">shopping_cart</span> 
                      {dict.buyNowBtn}
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Sidebar Column (4 Cols) */}
        <div className="md:col-span-4 flex flex-col gap-8">
          
          {/* Regional Information "Kabar Flores" */}
          <div className="bg-primary text-white rounded-2xl p-6 shadow-sm overflow-hidden relative">
            <div className="relative z-10">
              <h2 className="text-base font-bold text-primary-fixed mb-1 uppercase tracking-wider font-label-caps">
                {dict.navProfile === "Profil" ? "Kabar Flores & Nusa" : "Flores Regional Info"}
              </h2>
              <p className="text-[#ae8d87] text-xs mb-6">
                {dict.navProfile === "Profil" ? "Logistik & cuaca panen kopi lokal hari ini." : "Cuaca, drying rate, and logistic timetables."}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3 border-b border-outline-variant/20 pb-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl mt-0.5">wb_sunny</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Bajawa & Ngada Plateau</h4>
                    <p className="text-xs text-primary-fixed opacity-90 leading-tight mt-0.5">Cerah Berawan (Light Clouds). Drying rate: 94%. Optimal for processing honey lots.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl mt-0.5">local_shipping</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Labuan Bajo Transit Port</h4>
                    <p className="text-xs text-primary-fixed opacity-90 leading-tight mt-0.5">Port open today. 4 departures loaded with specialty beans bound for Surabaya & Jakarta hubs.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro background logo detail */}
            <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12 scale-125 select-none pointer-events-none">
              <span className="material-symbols-outlined text-9xl">agriculture</span>
            </div>
          </div>

          {/* Small localized News Feed */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 flex flex-col justify-between">
            <div>
              <h3 className="font-label-caps text-on-surface-variant text-[11px] uppercase tracking-wider mb-4">
                {dict.navProfile === "Profil" ? "Warta Utama & Insight" : "Latest Coffee News"}
              </h3>
              
              <div className="space-y-6">
                {news.map((item) => (
                  <article key={item.id} className="group cursor-pointer">
                    <div className="flex gap-3">
                      <div className="bg-primary text-white py-1.5 px-3 rounded-xl text-center shrink-0 h-fit leading-none">
                        <span className="block text-[8px] font-bold opacity-75">{item.month}</span>
                        <span className="block text-sm font-extrabold mt-0.5">{item.day}</span>
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-primary group-hover:text-secondary transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-on-surface-variant text-xs line-clamp-2 leading-relaxed mt-1">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <button 
              onClick={() => onNavigate("education")}
              className="w-full mt-8 py-3 bg-white hover:bg-surface-container text-primary font-bold text-xs rounded-xl border border-outline-variant/30 transition-all text-center flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">newspaper</span>
              {dict.navProfile === "Profil" ? "Lihat Semua Berita & Hub" : "Browse All Articles"}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
