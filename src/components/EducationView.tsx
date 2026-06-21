import React, { useState } from "react";
import { EducationClass, PartnerShop, DiscussionThread, TranslationDictionary } from "../types";

interface EducationViewProps {
  classes: EducationClass[];
  setClasses: React.Dispatch<React.SetStateAction<EducationClass[]>>;
  shops: PartnerShop[];
  threads: DiscussionThread[];
  setThreads: React.Dispatch<React.SetStateAction<DiscussionThread[]>>;
  dict: TranslationDictionary;
}

export default function EducationView({
  classes,
  setClasses,
  shops,
  threads,
  setThreads,
  dict
}: EducationViewProps) {
  // Forums state
  const [selectedThread, setSelectedThread] = useState<DiscussionThread | null>(null);
  const [newComment, setNewComment] = useState("");
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState("");
  const [newThreadExcerpt, setNewThreadExcerpt] = useState("");
  const [newThreadTopic, setNewThreadTopic] = useState("GENERAL");

  // Shop state
  const [activeShopInfo, setActiveShopInfo] = useState<PartnerShop | null>(null);

  const handleStudyModule = (classId: string) => {
    setClasses(prev => prev.map(c => {
      if (c.id === classId) {
        return {
          ...c,
          progress: Math.min(100, c.progress + 15)
        };
      }
      return c;
    }));
  };

  const handleLikeThread = (threadId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        const liked = !t.userLiked;
        return {
          ...t,
          likes: liked ? t.likes + 1 : t.likes - 1,
          userLiked: liked
        };
      }
      return t;
    }));
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedThread) return;

    const updatedReply = {
      author: "Valencia (Anda)",
      text: newComment,
      time: "Just now"
    };

    setThreads(prev => prev.map(t => {
      if (t.id === selectedThread.id) {
        const nextReplies = [...t.replies, updatedReply];
        const nextThread = {
          ...t,
          replies: nextReplies,
          repliesCount: nextReplies.length
        };
        // sync currently selected detail view
        setSelectedThread(nextThread);
        return nextThread;
      }
      return t;
    }));

    setNewComment("");
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle || !newThreadExcerpt) return;

    const newThread: DiscussionThread = {
      id: `thread-${Date.now()}`,
      title: newThreadTitle,
      topic: newThreadTopic.toUpperCase(),
      author: "Valencia (Anda)",
      timeAgo: "Just now",
      excerpt: newThreadExcerpt,
      likes: 1,
      repliesCount: 0,
      userLiked: true,
      replies: []
    };

    setThreads(prev => [newThread, ...prev]);
    setShowNewThreadModal(false);
    setNewThreadTitle("");
    setNewThreadExcerpt("");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner Slogan representation */}
      <section className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all shadow-sm">
        <div className="max-w-xl">
          <span className="text-[10px] font-label-caps text-indigo-100 bg-white/20 px-2.5 py-1 rounded-full">{dict.landingSlogan}</span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mt-3 mb-2">
            {dict.navEducation === "Edukasi" ? "Pusat Pemberdayaan & Komunitas" : "Empowerment & Hub"}
          </h1>
          <p className="text-indigo-100/90 text-sm leading-relaxed">
            {dict.navEducation === "Edukasi" 
              ? "Tingkatkan literasi keuangan pertanian Anda, pelajari digitalisasi rantai pasok, dan diskusikan harga kopi bersama ratusan petani terverifikasi."
              : "Boost your financial literacy, learn direct dry trace supply chain management, and coordinate pricing with hundreds of verified farmers."}
          </p>
        </div>
      </section>

      {/* Main layout grid split (Forums and learning courses) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column (8 cols): Forums and Classes */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Forum Discussion lists */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">forum</span>
                  Flores Agriculture Forum
                </h2>
                <p className="text-xs text-on-surface-variant">Diskusikan pertanian berkelanjutan dan regulasi harga adil.</p>
              </div>

              <button
                onClick={() => setShowNewThreadModal(true)}
                className="bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-full font-label-caps flex items-center gap-1 shadow-sm shrink-0"
              >
                <span className="material-symbols-outlined text-sm">add_comment</span>
                New Post
              </button>
            </div>

            <div className="space-y-4">
              {threads.map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setSelectedThread(t)}
                  className="p-4 rounded-xl border border-outline-variant/30 hover:border-secondary/50 hover:bg-secondary/5 cursor-pointer transition-all space-y-2.5 group"
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="bg-primary-container text-primary-fixed-dim text-[9px] font-label-caps px-2 py-0.5 rounded-full">
                      {t.topic}
                    </span>
                    <span className="text-[10px] text-outline font-semibold">{t.timeAgo}</span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-sm text-primary group-hover:text-secondary transition-colors">
                      {t.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 mt-1">
                      {t.excerpt}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-xs text-on-surface-variant pt-2 border-t border-outline-variant/10">
                    <div className="flex items-center gap-1 text-[11px] font-bold">
                      <span className="material-symbols-outlined text-xs text-outline">person_outline</span>
                      {t.author}
                    </div>

                    <div className="flex items-center gap-4">
                      <button 
                        onClick={(e) => handleLikeThread(t.id, e)}
                        className={`flex items-center gap-1 hover:text-secondary transition-colors ${
                          t.userLiked ? "text-secondary font-bold" : "text-outline"
                        }`}
                      >
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: t.userLiked ? "'FILL' 1" : undefined }}>
                          thumb_up
                        </span>
                        {t.likes}
                      </button>

                      <div className="flex items-center gap-1 text-outline">
                        <span className="material-symbols-outlined text-xs">forum</span>
                        {t.repliesCount}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Classes module lists */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-primary px-1 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">school</span>
              Empowerment & Financial Literacy Classes
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {classes.map((cls) => (
                <div key={cls.id} className="bg-white rounded-2xl overflow-hidden border border-outline-variant/30 flex flex-col justify-between p-4 shadow-sm group hover:shadow-md transition-shadow">
                  <div>
                    <div className="h-32 bg-surface-container rounded-xl overflow-hidden shrink-0 relative mb-3">
                      <img 
                        src={cls.image} 
                        alt={cls.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-primary text-white text-[9px] font-label-caps px-2 py-0.5 rounded">
                        {cls.level}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-sm text-primary leading-tight line-clamp-2">
                      {cls.title}
                    </h3>

                    <div className="my-2 space-y-1">
                      {cls.topics.map((t, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-[11px] text-on-surface-variant">
                          <span className="h-1 w-1 bg-secondary rounded-full"></span>
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>

                    {/* Progress slider */}
                    <div className="mt-4 space-y-1">
                      <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
                        <span>Modules Completed: {cls.modulesCount}</span>
                        <span>{cls.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-secondary transition-all duration-500 rounded-full" 
                          style={{ width: `${cls.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleStudyModule(cls.id)}
                    disabled={cls.progress >= 100}
                    className={`w-full mt-4 py-2 rounded-xl text-xs font-bold font-label-caps tracking-wider transition-all border ${
                      cls.progress >= 100 
                        ? "bg-secondary-fixed text-on-secondary-fixed border-transparent cursor-not-allowed flex items-center justify-center gap-1"
                        : "bg-surface hover:bg-surface-container text-primary border-outline-variant hover:text-secondary"
                    }`}
                  >
                    {cls.progress >= 100 ? (
                      <>
                        <span className="material-symbols-outlined text-[14px]">check_circle</span>
                        COMPLETED
                      </>
                    ) : (
                      "STUDY NEXT MODULE"
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column (4 cols): Direct Partners and Address guides */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Partner shop list direct */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30">
            <h3 className="font-label-caps text-on-surface-variant text-[11px] uppercase tracking-wider mb-2">
              B2B Partner Shops (Trace Link)
            </h3>
            <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
              Showrooms in DKI Jakarta connecting citizens directly with Flores mountain crops.
            </p>

            <div className="space-y-6">
              {shops.map((shop) => (
                <div 
                  key={shop.id}
                  onClick={() => setActiveShopInfo(shop)}
                  className="cursor-pointer group flex gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors"
                >
                  <div className="w-16 h-16 bg-surface-container rounded-xl overflow-hidden shrink-0">
                    <img 
                      src={shop.image} 
                      alt={shop.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="bg-secondary/15 text-secondary text-[8px] font-bold px-2 py-0.5 rounded-full select-none">
                      {shop.badge}
                    </span>
                    <h4 className="font-extrabold text-sm text-primary group-hover:text-secondary transition-colors mt-1">
                      {shop.name}
                    </h4>
                    <p className="text-[10px] text-outline font-semibold mt-0.5">{shop.location} • {shop.distance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Environmental commitment static block */}
          <div className="p-6 rounded-2xl bg-surface-container-high border border-outline-variant/40 space-y-3">
            <h3 className="font-label-caps text-on-surface text-[11px] tracking-wider uppercase">Our Tracing Guarantee</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Every bean registered on <strong>TaniConnect</strong> is traced to actual latitude coordinates in Flores. Smallholder farmers use digital wallets directly, giving you complete certifiable assurance of where your funding flows. No middleman, maximum benefit.
            </p>
            <div className="w-full h-1 bg-outline-variant rounded-full mt-2" />
          </div>

        </div>

      </div>

      {/* POPUP Forum Detail & Replies comment drawer */}
      {selectedThread && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-outline-variant relative flex flex-col max-h-[85vh]">
            
            <button
              onClick={() => setSelectedThread(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {/* Thread Details header */}
            <div className="border-b border-outline-variant/10 pb-4 shrink-0 pr-6">
              <span className="bg-primary/10 text-primary text-[9px] font-label-caps px-2 py-0.5 rounded">
                {selectedThread.topic}
              </span>
              <h4 className="text-lg font-extrabold text-primary mt-2">{selectedThread.title}</h4>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-on-surface-variant">
                <span className="font-bold text-secondary">{selectedThread.author}</span>
                <span>•</span>
                <span>{selectedThread.timeAgo}</span>
              </div>
            </div>

            {/* Scrollable message content and comments list */}
            <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-4">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/10 text-xs text-primary leading-relaxed">
                {selectedThread.excerpt}
              </div>

              {/* Replies list */}
              <div className="space-y-3">
                <h5 className="font-label-caps text-on-surface-variant text-[10px] tracking-wider uppercase px-1">
                  Comments & Replies ({selectedThread.repliesCount})
                </h5>

                {selectedThread.replies.length > 0 ? (
                  selectedThread.replies.map((reply, index) => (
                    <div key={index} className="p-3 rounded-lg bg-surface border border-outline-variant/15 space-y-1 text-xs">
                      <div className="flex justify-between font-bold text-primary">
                        <span>{reply.author}</span>
                        <span className="text-[10px] text-outline font-normal">{reply.time}</span>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed">{reply.text}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-outline text-center py-4">No comments on this thread yet. Be the first to reply!</p>
                )}
              </div>
            </div>

            {/* Sticky Submit form reply */}
            <form onSubmit={handleAddComment} className="border-t border-outline-variant/20 pt-4 shrink-0 flex gap-2">
              <input 
                type="text"
                required
                placeholder="Tulis balasan Anda secara sopan..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-background border border-outline-variant rounded-full px-4 py-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-secondary text-white font-bold text-xs font-label-caps px-5 py-2.5 rounded-full hover:brightness-110 shrink-0"
              >
                Balas
              </button>
            </form>

          </div>
        </div>
      )}

      {/* POPUP Partner Shop direction popup */}
      {activeShopInfo && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-outline-variant relative space-y-4 text-center">
            
            <button
              onClick={() => setActiveShopInfo(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <img 
              src={activeShopInfo.image} 
              alt={activeShopInfo.name} 
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-outline-variant/20 shadow-md"
            />

            <div>
              <span className="bg-secondary/15 text-secondary text-[9px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider font-label-caps">
                {activeShopInfo.badge}
              </span>
              <h4 className="text-lg font-extrabold text-primary mt-2">{activeShopInfo.name}</h4>
              <p className="text-xs text-on-surface-variant mt-1 leading-snug">{activeShopInfo.description}</p>
            </div>

            <div className="p-3 bg-surface-container rounded-xl text-left text-xs space-y-1 border border-outline-variant/15 text-on-surface-variant">
              <div>📍 <strong>Lokasi:</strong> {activeShopInfo.location}</div>
              <div>🚗 <strong>Jarak:</strong> {activeShopInfo.distance}</div>
              <div>⌚ <strong>Jam Buka:</strong> 08:30 - 21:00 WIB</div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  alert(`Directing you via Google Maps platform interface simulated to ${activeShopInfo.location}...`);
                }}
                className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-bold text-xs py-2.5 rounded-full font-label-caps tracking-wider transition-all"
              >
                GET DIRECTIONS
              </button>
              <button
                onClick={() => setActiveShopInfo(null)}
                className="flex-1 bg-surface-container-high hover:bg-surface-container text-primary font-bold text-xs py-2.5 rounded-full font-label-caps tracking-wider transition-all"
              >
                CLOSE
              </button>
            </div>

          </div>
        </div>
      )}

      {/* POPUP Create new discussion modal thread */}
      {showNewThreadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <form 
            onSubmit={handleCreateThread}
            className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-outline-variant relative space-y-4"
          >
            <button
              type="button"
              onClick={() => setShowNewThreadModal(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <h4 className="text-base font-bold text-primary flex items-center gap-1.5 border-b border-outline-variant/10 pb-2">
              <span className="material-symbols-outlined text-secondary">forum</span>
              Publish New Discussion Post
            </h4>

            <div className="space-y-3 text-left text-xs">
              <div>
                <label className="text-[10px] font-label-caps text-on-surface-variant">Topic Tag</label>
                <select
                  value={newThreadTopic}
                  onChange={(e) => setNewThreadTopic(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-lg p-2 focus:outline-none"
                >
                  <option value="GENERAL">General Discussion</option>
                  <option value="HOT TOPIC">Hot Agro Topic</option>
                  <option value="PRICING">Coffee Beans Pricing</option>
                  <option value="WEATHER">Agricultural Meteorological Info</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-label-caps text-on-surface-variant">Post Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Best organic composting recipe for Bajawa Arabica"
                  value={newThreadTitle}
                  onChange={(e) => setNewThreadTitle(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-lg p-2 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-label-caps text-on-surface-variant">Body / Detail Content</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Elaborate your ideas, concerns, or report details here..."
                  value={newThreadExcerpt}
                  onChange={(e) => setNewThreadExcerpt(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold text-xs py-3 rounded-full font-label-caps tracking-wider shadow-md transition-all active:scale-95 mt-4"
            >
              Publish Thread Now
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
