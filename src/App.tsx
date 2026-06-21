import React, { useState, useEffect } from "react";
import { AppView, LanguageCode, CoffeeProduct, UserProfile, DiscussionThread, EducationClass } from "./types";
import { TRANSLATIONS, INITIAL_PRODUCTS, MOCK_SHOPS, MOCK_THREADS, MOCK_CLASSES, MOCK_NEWS, INITIAL_PROFILE_STATE } from "./data";
import HomeView from "./components/HomeView";
import MarketView from "./components/MarketView";
import EducationView from "./components/EducationView";
import ProfileView from "./components/ProfileView";
import Logo from "./components/Logo";

export default function App() {
  const [activeView, setActiveView] = useState<AppView>("profile"); // Starts on Profile page according to completed criteria
  const [language, setLanguage] = useState<LanguageCode>("ID");
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE_STATE);
  const [products, setProducts] = useState<CoffeeProduct[]>(INITIAL_PRODUCTS);
  const [threads, setThreads] = useState<DiscussionThread[]>(MOCK_THREADS);
  const [classes, setClasses] = useState<EducationClass[]>(MOCK_CLASSES);

  // Notifications state
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: string; text: string; read: boolean }>>([
    { id: "notif-1", text: "Bajawa Arabica price increased by +2.4% today.", read: false },
    { id: "notif-2", text: "New forum post was posted in Flores Agriculture Forum.", read: false },
    { id: "notif-3", text: "Your OVO digital wallet connection was verified.", read: true }
  ]);

  // Toast status states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const currentDict = TRANSLATIONS[language];

  // Quick select translation logic callback helper
  const handleSaveDraft = () => {
    showToast(currentDict.draftSaveMsg);
  };

  const handleSubmitProfile = () => {
    setProfile(prev => ({ ...prev, isSubmitted: true }));
    showToast(currentDict.successSubmitMsg);
    setTimeout(() => {
      setActiveView("home");
    }, 1500);
  };

  const handleQuickBuy = (product: CoffeeProduct) => {
    // Navigate straight to market, and scroll/select product easily
    setActiveView("market");
    showToast(`Lanjutkan checkout untuk: ${product.title}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-indigo-100 selection:text-indigo-950">
      
      {/* Toast alert banner overlay */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-[9999] bg-slate-900 text-white text-xs font-semibold px-5 py-3 rounded-2xl border border-slate-800 shadow-xl flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-indigo-400">info</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Primary Header Component */}
      <nav className="bg-white/95 backdrop-blur-md text-slate-900 py-4 px-6 sticky top-0 z-[100] shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => setActiveView("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <Logo showText={true} iconSize={40} />
          </div>

          {/* Desktop Nav Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setActiveView("home")}
              className={`font-semibold text-sm transition-all py-1 ${
                activeView === "home" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {currentDict.navHome}
            </button>
            <button
              onClick={() => setActiveView("market")}
              className={`font-semibold text-sm transition-all py-1 ${
                activeView === "market" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {currentDict.navMarket}
            </button>
            <button
              onClick={() => setActiveView("education")}
              className={`font-semibold text-sm transition-all py-1 ${
                activeView === "education" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {currentDict.navEducation}
            </button>
            <button
              onClick={() => setActiveView("profile")}
              className={`font-semibold text-sm transition-all py-1 ${
                activeView === "profile" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {currentDict.navProfile}
            </button>
          </div>

          {/* Widgets & Internationalization switcher */}
          <div className="flex items-center gap-4">
            
            {/* Notification Badge Bell widget */}
            <div className="relative">
              <button 
                onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                className="w-10 h-10 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-all relative"
              >
                <span className="material-symbols-outlined">notifications</span>
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500" />
                )}
              </button>

              {showNotificationDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-xl z-[900] animate-in fade-in duration-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-slate-800">Notifications</span>
                    <button 
                      onClick={() => {
                        setNotifications(prev => prev.map(n => ({ ...prev, ...n, read: true })));
                        showToast("All marked as read");
                      }}
                      className="text-[10px] text-indigo-600 font-bold hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {notifications.map(n => (
                      <div 
                        key={n.id}
                        onClick={() => {
                          setNotifications(p => p.map(x => x.id === n.id ? { ...x, read: true } : x));
                        }}
                        className={`p-2.5 rounded-xl text-xs flex gap-2 cursor-pointer hover:bg-slate-50 ${
                          n.read ? "opacity-60 bg-transparent" : "bg-indigo-50/50 font-semibold text-indigo-950"
                        }`}
                      >
                        <span className="material-symbols-outlined text-indigo-600 text-sm shrink-0">info</span>
                        <span>{n.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Language Code Dropdown buttons */}
            <div className="bg-slate-100 rounded-full p-1 flex gap-1 border border-slate-200">
              {(["ID", "EN", "DE"] as LanguageCode[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    showToast(`Language switched to ${lang === "ID" ? "Bahasa Indonesia" : lang === "EN" ? "English" : "Deutsch"}`);
                  }}
                  className={`px-3 py-1 text-xs font-bold font-label-caps tracking-widest rounded-full transition-all ${
                    language === lang 
                      ? "bg-indigo-600 text-white shadow-sm" 
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

          </div>
        </div>
      </nav>

      {/* Master Main view contents */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-8 flex-grow">
        
        {/* Dynamic Navigation routing renders */}
        {activeView === "home" && (
          <HomeView
            profile={profile}
            dict={currentDict}
            products={products}
            news={MOCK_NEWS}
            onQuickBuy={handleQuickBuy}
            onNavigate={(view) => setActiveView(view)}
          />
        )}

        {activeView === "market" && (
          <MarketView
            products={products}
            setProducts={setProducts}
            dict={currentDict}
            profile={profile}
          />
        )}

        {activeView === "education" && (
          <EducationView
            classes={classes}
            setClasses={setClasses}
            shops={MOCK_SHOPS}
            threads={threads}
            setThreads={setThreads}
            dict={currentDict}
          />
        )}

        {activeView === "profile" && (
          <ProfileView
            profile={profile}
            setProfile={setProfile}
            dict={currentDict}
            onSaveDraft={handleSaveDraft}
            onSubmitProfile={handleSubmitProfile}
          />
        )}

      </main>

      {/* Shared Footer Segment */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 px-6 shrink-0 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-5 space-y-4">
            <Logo showText={true} iconSize={44} textColorClass="text-white" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {currentDict.footerTagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-label-caps text-white font-bold">{currentDict.aboutUs}</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition-colors text-slate-400" onClick={() => setActiveView("education")}>
                {currentDict.fairTradePolicy}
              </li>
              <li className="hover:text-white cursor-pointer transition-colors text-slate-400" onClick={() => setActiveView("education")}>
                {currentDict.communitySupport}
              </li>
              <li className="hover:text-white cursor-pointer transition-colors text-slate-400" onClick={() => setActiveView("home")}>
                {currentDict.marketInsights}
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs">
            <h4 className="font-label-caps text-white font-bold">Traceability Hub</h4>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[11px] font-semibold text-white">450+ Active Volcanic Smallholder Farms</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400 opacity-90">
              Verified by Department of Agriculture & Transparansi Agraria Nusantara. Peer-to-peer ledger trace online.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500">
          <p>© 2026 TaniConnect • WojaKopi Indonesia. All and all-harvests secured.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="hover:text-white cursor-pointer">Syarat & Ketentuan</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Kebijakan Privasi</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Nav Dock bar (Visible on small screens) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md text-slate-500 border-t border-slate-200 flex justify-around py-3.5 px-2 z-[990] shadow-lg">
        <button
          onClick={() => setActiveView("home")}
          className={`flex flex-col items-center gap-0.5 ${activeView === "home" ? "text-indigo-600 font-bold" : "text-slate-400"}`}
        >
          <span className="material-symbols-outlined text-xl">home</span>
          <span className="text-[9px] font-label-caps font-semibold">Home</span>
        </button>

        <button
          onClick={() => setActiveView("market")}
          className={`flex flex-col items-center gap-0.5 ${activeView === "market" ? "text-indigo-600 font-bold" : "text-slate-400"}`}
        >
          <span className="material-symbols-outlined text-xl">storefront</span>
          <span className="text-[9px] font-label-caps font-semibold">Market</span>
        </button>

        <button
          onClick={() => setActiveView("education")}
          className={`flex flex-col items-center gap-0.5 ${activeView === "education" ? "text-indigo-600 font-bold" : "text-slate-400"}`}
        >
          <span className="material-symbols-outlined text-xl">school</span>
          <span className="text-[9px] font-label-caps font-semibold">Learn</span>
        </button>

        <button
          onClick={() => setActiveView("profile")}
          className={`flex flex-col items-center gap-0.5 ${activeView === "profile" ? "text-indigo-600 font-bold" : "text-slate-400"}`}
        >
          <span className="material-symbols-outlined text-xl">person</span>
          <span className="text-[9px] font-label-caps font-semibold">Profile</span>
        </button>
      </div>

    </div>
  );
}
