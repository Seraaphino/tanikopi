import React, { useState } from "react";
import { CoffeeProduct, UserProfile, TranslationDictionary } from "../types";

interface MarketViewProps {
  products: CoffeeProduct[];
  setProducts: React.Dispatch<React.SetStateAction<CoffeeProduct[]>>;
  dict: TranslationDictionary;
  profile: UserProfile;
}

export default function MarketView({
  products,
  setProducts,
  dict,
  profile
}: MarketViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "raw" | "roasted" | "flour" | "fertilizer">("all");
  
  // Checkout States
  const [activeCheckoutProduct, setActiveCheckoutProduct] = useState<CoffeeProduct | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [paymentProvider, setPaymentProvider] = useState<"OVO" | "GoPay" | "Dana">("OVO");

  // Sell form states
  const [showSellModal, setShowSellModal] = useState(false);
  const [sellTitle, setSellTitle] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [sellUnit, setSellUnit] = useState("kg");
  const [sellStock, setSellStock] = useState("");
  const [sellProcess, setSellProcess] = useState("Full Wash");
  const [sellVariety, setSellVariety] = useState("Arabica Flores");
  const [sellCategory, setSellCategory] = useState<"raw" | "roasted" | "flour" | "fertilizer">("raw");

  // Filter products dynamically
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.variety.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === "all") return matchesSearch;
    return p.category === selectedCategory && matchesSearch;
  });

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellTitle || !sellPrice || !sellStock) {
      alert("Mohon isi semua data!");
      return;
    }

    const priceNum = parseFloat(sellPrice);
    const stockNum = parseFloat(sellStock);

    if (isNaN(priceNum) || isNaN(stockNum)) {
      alert("Masukkan harga dan stok berupa angka!");
      return;
    }

    // Assign mock image based on category
    let mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuD282mCRpGI-IqpJceHEBS5bnyGNfNPwClZLdvrzGcSstFA4Fv_WiJ8CgRIfw4jdY0pj06M-_rM7iqssHXM_i7Osa95USTdliWNX4jiqzEhhoMN-J709LV_r9nhUvBKaVGF7ICr7332QvKerRmqDswwWd1J2NMDnYEDONkipiqcqs072jw93Xb9T4UIZm_dqv6HchSBglcB4wkFuvohHS982PzzIUN-8yAcNz3ayBL74qZhcg3CkP7Xkly7pT80AGCEvLwkeGpMRz_4"; // raw default
    if (sellCategory === "roasted") mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuBjAPoqQercyn2U9Ir3avFz4D3Kefh7kf5qjHvrS_hmQAUOnZc9s6ti35iqh-Zkg2rWJHG-C19AsC2Y9Y1llZ2QVhJonoP25kPunLvzRio2foNAWU-2SDs3ROqzdBux3plaBxVWrk4vUdM2zt_T7QyzC-sk2vb0iTTiKitqU0ZE3XEtTU582YVcZwdR8eirnUygrWAsC4uZ8ZCDh6jYrHDulgPLgaNJN_3lKdzh060AHmJ2sIqwW1L8A_p_JcWsoQNOTsry6Ggsoy4Y";
    else if (sellCategory === "flour") mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuAKn9S0fkXY7nET8yjdTVTn2QDMQYiDu4PtposZquZfAyNyb3B5SXZp24GSblhdshVTYiYflk_Rhn1qh-7DR48p7VWU2R5ghHEvEdO_QgJXE1cJwdgMOy92hn58D0EQrEpTcIdo17Et7GVvWn7Kit8xN3TVVSi6p4Pi_UaJO48Gx_Tk1_twCyxwHInpRvCcWvgq2j5ey7yycDNPPvFpQUEBV-g2cr0cOswWKoVc_TDQQ-VOlCQ5ICFeghdRUDVGar6ZQZxu3vZHVzWq";
    else if (sellCategory === "fertilizer") mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuDHnelH7528LadNGr3qLUaX7MylT5dp1F8srLioA9cLs4kN6qTFKRUwfUvWXnlBENBSInG62TwBITltTjjMdVDXd1cgOZfk-jRNiiqUHCcKztai2FvzVEkTO3D1JtQd8wdh8hyj9TnsEEOCShvSnk84XNL-eQu3REP_RYKcOCD2BV7ds0snXdKXjwrdjg2Gj3ZxCzA6Bg2ewLUxHiF8ZbipxrGVVt5inr8p9wZEErqoOjih3brQJ3wQ4sx4ew4lY91jKkEnNMwicUuv";

    const newProduct: CoffeeProduct = {
      id: `custom-prod-${Date.now()}`,
      title: sellTitle,
      price: priceNum,
      unit: sellUnit,
      location: profile.productionLocation || "Flores Tengah",
      variety: sellVariety,
      stock: stockNum,
      processOrRoast: sellProcess,
      image: mockImg,
      category: sellCategory,
      gradeOrBadge: "FarmerDirect Verified",
      gradeIcon: "compost",
      isCustom: true
    };

    setProducts(prev => [newProduct, ...prev]);
    setShowSellModal(false);
    
    // Clear forms
    setSellTitle("");
    setSellPrice("");
    setSellStock("");
  };

  const handleConfirmPurchase = () => {
    if (!activeCheckoutProduct) return;
    
    setProducts(prev => prev.map(p => {
      if (p.id === activeCheckoutProduct.id) {
        return {
          ...p,
          stock: Math.max(0, p.stock - quantity)
        };
      }
      return p;
    }));

    setShowCheckoutSuccess(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner and Search header */}
      <section className="bg-primary hover:bg-slate-800 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all shadow-sm">
        <div className="max-w-xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            {dict.navMarket === "Pasar" ? "Pasar Langsung WojaKopi" : "WojaKopi Direct Market"}
          </h1>
          <p className="text-slate-200 text-sm leading-relaxed">
            {dict.navMarket === "Pasar" 
              ? "Beli kopi mentah dan hasil olahan langsung dari komunitas petani Flores Bajawa & Manggarai. Bebas tengkulak, terlacak 100%."
              : "Buy raw beans or specialty coffee products directly from actual Flores farmer communities. Standard dry validation trace."}
          </p>
        </div>

        {/* Sell Button if role is farmer */}
        {profile.role === "farmer" && (
          <button
            onClick={() => setShowSellModal(true)}
            className="shrink-0 bg-secondary hover:bg-secondary/90 transition-all font-bold px-6 py-3.5 rounded-full text-xs font-label-caps tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-secondary/20"
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            {dict.navSellButton}
          </button>
        )}
      </section>

      {/* Categories & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-outline-variant/30">
        {/* Category tags */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: dict.navMarket === "Pasar" ? "Semua Pasar" : "All Products" },
            { id: "raw", label: dict.navMarket === "Pasar" ? "Biji Mentah" : "Raw Beans" },
            { id: "roasted", label: dict.navMarket === "Pasar" ? "Biji Sangrai" : "Roasted Beans" },
            { id: "flour", label: dict.navMarket === "Pasar" ? "Tepung Kopi" : "Coffee Flour" },
            { id: "fertilizer", label: dict.navMarket === "Pasar" ? "Pupuk Organik" : "Organic Fertilizer" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-full font-bold text-xs transition-all ${
                selectedCategory === cat.id 
                  ? "bg-secondary text-white shadow-sm" 
                  : "bg-surface-container hover:bg-[#eeeeea] text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full md:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">
            search
          </span>
          <input
            type="text"
            placeholder={dict.navMarket === "Pasar" ? "Cari varietas, daerah tani..." : "Search variety, origin..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-background border border-outline-variant rounded-full pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Impact Indicators Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm text-center">
        <div>
          <p className="text-secondary font-extrabold text-xl sm:text-2xl">450+</p>
          <p className="text-on-surface-variant text-[10px] uppercase font-label-caps tracking-wider">Active Farmers Connected</p>
        </div>
        <div className="border-l border-outline-variant/30">
          <p className="text-secondary font-extrabold text-xl sm:text-2xl">4 Regions</p>
          <p className="text-on-surface-variant text-[10px] uppercase font-label-caps tracking-wider">Flores Volcanic soil</p>
        </div>
        <div className="border-l border-outline-variant/30">
          <p className="text-secondary font-extrabold text-xl sm:text-2xl">Grade AA</p>
          <p className="text-on-surface-variant text-[10px] uppercase font-label-caps tracking-wider">Premium coffee average</p>
        </div>
        <div className="border-l border-outline-variant/30">
          <p className="text-secondary font-extrabold text-xl sm:text-2xl">100% Trace</p>
          <p className="text-on-surface-variant text-[10px] uppercase font-label-caps tracking-wider">Peer-to-peer verification</p>
        </div>
      </div>

      {/* Grid List Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div 
              key={p.id} 
              className="bg-white rounded-2xl border border-outline-variant/30 overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md transition-shadow relative"
            >
              {p.gradeOrBadge && (
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm shadow-sm border border-outline-variant/30 px-2.5 py-1 rounded-full text-[9px] font-extrabold text-secondary flex items-center gap-1 z-10 animate-fade-in">
                  <span className="material-symbols-outlined text-xs">{p.gradeIcon || "verified"}</span>
                  {p.gradeOrBadge}
                </div>
              )}

              {p.isCustom && (
                <div className="absolute top-3 right-3 bg-secondary text-white px-2 py-0.5 rounded text-[8px] font-bold z-10 uppercase font-label-caps">
                  Your Coffee
                </div>
              )}

              {/* Product Photo */}
              <div className="h-44 bg-surface-container relative overflow-hidden shrink-0">
                <img
                  src={p.image}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Details info */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1">
                    {p.location}
                  </div>
                  <h3 className="font-extrabold text-sm text-primary leading-tight line-clamp-1 mb-1">
                    {p.title}
                  </h3>

                  <div className="space-y-1 my-3 text-xs border-t border-b border-outline-variant/10 py-2 text-on-surface-variant select-none">
                    <div className="flex justify-between">
                      <span>{dict.varietyLabel}:</span>
                      <strong className="text-primary">{p.variety}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>{dict.processLabel}:</span>
                      <strong className="text-primary">{p.processOrRoast}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>{dict.stockLabel}:</span>
                      <strong className="text-secondary font-bold">{p.stock} {p.unit}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <div>
                    <span className="text-xs text-on-surface-variant font-semibold">Price:</span>
                    <p className="font-extrabold text-primary text-base">
                      Rp{p.price.toLocaleString("id-ID")}<span className="text-[10px] text-outline font-normal">/{p.unit}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveCheckoutProduct(p);
                      setQuantity(1);
                    }}
                    disabled={p.stock <= 0}
                    className={`font-bold text-xs px-4 py-2.5 rounded-full font-label-caps flex items-center gap-1.5 active:scale-95 transition-all ${
                      p.stock <= 0 
                        ? "bg-surface-container text-outline cursor-not-allowed" 
                        : "bg-secondary hover:bg-secondary/90 text-white"
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">shopping_cart</span>
                    {p.stock <= 0 ? "OUT OF STOCK" : dict.buyNowBtn}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-12 py-16 text-center text-outline">
            <span className="material-symbols-outlined text-5xl mb-3">inventory_2</span>
            <p className="font-extrabold text-primary">No products available corresponding to search filters.</p>
            <p className="text-xs">Try selecting a different criteria or searching with simpler keys.</p>
          </div>
        )}
      </div>

      {/* POPUP Checkout Drawer MODAL */}
      {activeCheckoutProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant relative">
            
            <button
              onClick={() => {
                setActiveCheckoutProduct(null);
                setShowCheckoutSuccess(false);
              }}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {!showCheckoutSuccess ? (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-primary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary">shopping_basket</span>
                  Konfirmasi Pembelian
                </h4>

                <div className="flex gap-4 p-3 bg-surface-container rounded-xl">
                  <img
                    src={activeCheckoutProduct.image}
                    alt={activeCheckoutProduct.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded-lg shrink-0"
                  />
                  <div>
                    <h5 className="font-bold text-sm text-primary leading-tight">{activeCheckoutProduct.title}</h5>
                    <p className="text-xs text-on-surface-variant">{activeCheckoutProduct.location}</p>
                    <p className="text-xs font-bold text-secondary mt-1">Rp {activeCheckoutProduct.price.toLocaleString()}/{activeCheckoutProduct.unit}</p>
                  </div>
                </div>

                {/* Quantity selector */}
                <div className="space-y-1">
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Kuantitas / Jumlah Beli</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 bg-background border border-outline-variant rounded-full font-bold flex items-center justify-center hover:bg-surface-container active:scale-90 transition-all"
                    >
                      -
                    </button>
                    <span className="text-sm font-extrabold text-primary w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(activeCheckoutProduct.stock, q + 1))}
                      className="w-10 h-10 bg-background border border-outline-variant rounded-full font-bold flex items-center justify-center hover:bg-surface-container active:scale-90 transition-all"
                    >
                      +
                    </button>
                    <span className="text-xs text-outline">{activeCheckoutProduct.stock} {activeCheckoutProduct.unit} available</span>
                  </div>
                </div>

                {/* Payment Option connect */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Sumber Dompet Pembayaran</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["OVO", "GoPay", "Dana"].map(prov => (
                      <button
                        key={prov}
                        type="button"
                        onClick={() => setPaymentProvider(prov as any)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                          paymentProvider === prov 
                            ? "bg-secondary text-white border-secondary shadow-sm" 
                            : "bg-background text-primary border-outline-variant hover:bg-surface-container-low"
                        }`}
                      >
                        {prov}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculation breakdown */}
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 space-y-1.5">
                  <div className="flex justify-between text-xs text-on-surface-variant">
                    <span>Subtotal:</span>
                    <span>Rp {(activeCheckoutProduct.price * quantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-on-surface-variant border-b border-outline-variant/10 pb-1.5">
                    <span>Ongkos Kirim Direct-Trade:</span>
                    <span className="text-secondary font-bold">Rp 0 (Subsidi TaniConnect)</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-primary pt-1.5">
                    <span>Total Transaksi:</span>
                    <span className="text-secondary">Rp {(activeCheckoutProduct.price * quantity).toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handleConfirmPurchase}
                  className="w-full bg-secondary hover:bg-secondary/90 text-white py-3.5 rounded-full font-bold text-xs font-label-caps tracking-wider transition-all shadow-lg active:scale-95 mt-4"
                >
                  Bayar & Selesaikan Pembelian
                </button>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4 animate-scale-up">
                <span className="material-symbols-outlined text-6xl text-secondary animate-bounce">
                  check_circle
                </span>
                <h4 className="text-lg font-extrabold text-primary">Pembayaran Sukses Ditransfer!</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed max-w-sm mx-auto">
                  Dana sejumlah <strong>Rp {(activeCheckoutProduct.price * quantity).toLocaleString()}</strong> berhasil dikirim langsung ke dompet penjual di Flores. Pesanan Anda diproses dan siap dikirim melalui dermaga Labuan Bajo.
                </p>

                <div className="bg-surface-container p-3 rounded-xl border border-outline-variant/30 text-left text-[11px] text-on-surface-variant">
                  <div className="flex justify-between font-bold text-primary mb-1">
                    <span>Metode:</span>
                    <span>{paymentProvider} Wallet</span>
                  </div>
                  <div className="flex justify-between font-bold text-primary">
                    <span>Trace Code:</span>
                    <span className="font-mono">WOJA-TR-{(Date.now()).toString().slice(-6)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveCheckoutProduct(null);
                    setShowCheckoutSuccess(false);
                  }}
                  className="bg-primary text-white font-bold text-xs font-label-caps px-6 py-2.5 rounded-full hover:bg-primary/90 transition-all mt-6"
                >
                  Kembali ke Pasar
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* POPUP Jual Kopi form Modal */}
      {showSellModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <form 
            onSubmit={handleCreateListing}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant relative space-y-4"
          >
            <button
              type="button"
              onClick={() => setShowSellModal(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <h4 className="text-lg font-bold text-primary flex items-center gap-1.5 border-b border-outline-variant/10 pb-2">
              <span className="material-symbols-outlined text-secondary">add_circle</span>
              {dict.navSellButton}
            </h4>

            <div className="space-y-3 text-left">
              <div>
                <label className="text-[10px] font-label-caps text-on-surface-variant">Judul Lot Kopi / Produk</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flores Bajawa Honey Micro-Lot"
                  value={sellTitle}
                  onChange={(e) => setSellTitle(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Harga (Rupiah)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 95000"
                    value={sellPrice}
                    onChange={(e) => setSellPrice(e.target.value)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Satuan Ukuran</label>
                  <select
                    value={sellUnit}
                    onChange={(e) => setSellUnit(e.target.value)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  >
                    <option value="kg">kilogram (kg)</option>
                    <option value="500g">500 gram</option>
                    <option value="Pack">Pack</option>
                    <option value="Ton">Ton</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Stok Tersedia</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 500"
                    value={sellStock}
                    onChange={(e) => setSellStock(e.target.value)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant font-bold">Kategori Produk</label>
                  <select
                    value={sellCategory}
                    onChange={(e) => setSellCategory(e.target.value as any)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  >
                    <option value="raw">Biji Mentah</option>
                    <option value="roasted">Biji Sangrai</option>
                    <option value="flour">Tepung Kopi</option>
                    <option value="fertilizer">Pupuk Organik</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Proses Pengolahan</label>
                  <input
                    type="text"
                    placeholder="e.g. Full Wash / Honey"
                    value={sellProcess}
                    onChange={(e) => setSellProcess(e.target.value)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-label-caps text-on-surface-variant">Jenis Varietas</label>
                  <input
                    type="text"
                    placeholder="e.g. Arabica Typica"
                    value={sellVariety}
                    onChange={(e) => setSellVariety(e.target.value)}
                    className="w-full bg-background border border-outline-variant rounded-lg p-2 text-xs focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold text-xs font-label-caps tracking-wider py-3 rounded-full transition-all active:scale-95 mt-4 shadow-md"
            >
              Terbitkan Lapak Pasar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
