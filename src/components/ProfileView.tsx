import React, { useState } from "react";
import { UserProfile, LanguageCode, TranslationDictionary } from "../types";

interface ProfileViewProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  dict: TranslationDictionary;
  onSaveDraft: () => void;
  onSubmitProfile: () => void;
}

export default function ProfileView({
  profile,
  setProfile,
  dict,
  onSaveDraft,
  onSubmitProfile
}: ProfileViewProps) {
  const [phone, setPhone] = useState("");
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [selectedPin, setSelectedPin] = useState<{ x: number; y: number; label: string } | null>({
    x: 55,
    y: 62,
    label: "Bajawa, Flores"
  });

  const handleWalletConnect = (provider: "OVO" | "GoPay" | "Dana") => {
    if (!phone) {
      alert("Masukkan nomor telepon dompet digital Anda!");
      return;
    }
    setProfile(prev => ({
      ...prev,
      isWalletConnected: true,
      walletProvider: provider
    }));
    setShowWalletModal(false);
  };

  const mapPins = [
    { x: 25, y: 35, label: "Aceh Tengah, Gayo" },
    { x: 40, y: 75, label: "Manggarai, Flores Barat" },
    { x: 55, y: 62, label: "Bajawa, Flores Tengah" },
    { x: 75, y: 55, label: "Lembata, Nusa Tenggara" }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      {/* Title & Slogan */}
      <section className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary mb-3">
          {dict.navProfile === "Profil" ? "Lengkapi Profil Anda" : "Complete Your Profile"}
        </h1>
        <p className="text-on-surface-variant max-w-2xl text-base leading-relaxed">
          {dict.navProfile === "Profil" 
            ? "Selamat datang di masa depan perkopian Indonesia. Bergabunglah dengan ekosistem kami untuk memotong tengkulak dan mengamankan harga adil."
            : "Welcome to the future of Indonesian coffee. Join our ecosystem to eliminate middlemen and secure fair value for every bean."}
        </p>
      </section>

      <form 
        onSubmit={(e) => {
          e.preventDefault();
          onSubmitProfile();
        }} 
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        {/* Role Selection Block */}
        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-primary mb-1">
              {dict.navProfile === "Profil" ? "Pilih Peran Anda" : "Select Your Role"}
            </h3>
            <p className="text-xs text-on-surface-variant mb-6">
              {dict.navProfile === "Profil" ? "Pilih bagaimana Anda ingin berinteraksi." : "Choose how you wish to engage with the coffee ecosystem."}
            </p>

            <div className="space-y-4">
              {/* Farmer Radio */}
              <label className={`group flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer bg-surface ${
                profile.role === "farmer" ? "border-secondary bg-secondary/5" : "border-outline-variant hover:border-secondary"
              }`}>
                <input 
                  type="radio" 
                  name="role" 
                  checked={profile.role === "farmer"}
                  onChange={() => setProfile(prev => ({ ...prev, role: "farmer" }))}
                  className="sr-only"
                />
                <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors mr-4 ${
                  profile.role === "farmer" ? "bg-secondary text-white" : "bg-surface-container-low text-on-surface-variant"
                }`}>
                  <span className="material-symbols-outlined text-2xl">agriculture</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-primary text-sm">{dict.roleFarmerTitle}</p>
                  <p className="text-xs text-on-surface-variant leading-tight">{dict.roleFarmerDesc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  profile.role === "farmer" ? "border-secondary" : "border-outline"
                }`}>
                  {profile.role === "farmer" && <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-scale-up" />}
                </div>
              </label>

              {/* Buyer Radio */}
              <label className={`group flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer bg-surface ${
                profile.role === "buyer" ? "border-secondary bg-secondary/5" : "border-outline-variant hover:border-secondary"
              }`}>
                <input 
                  type="radio" 
                  name="role" 
                  checked={profile.role === "buyer"}
                  onChange={() => setProfile(prev => ({ ...prev, role: "buyer" }))}
                  className="sr-only"
                />
                <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors mr-4 ${
                  profile.role === "buyer" ? "bg-secondary text-white" : "bg-surface-container-low text-on-surface-variant"
                }`}>
                  <span className="material-symbols-outlined text-2xl">local_cafe</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-primary text-sm">{dict.roleBuyerTitle}</p>
                  <p className="text-xs text-on-surface-variant leading-tight">{dict.roleBuyerDesc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  profile.role === "buyer" ? "border-secondary" : "border-outline"
                }`}>
                  {profile.role === "buyer" && <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-scale-up" />}
                </div>
              </label>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-outline-variant hidden lg:block">
            <p className="text-[11px] text-on-surface-variant font-semibold">TaniConnect Co-op System</p>
            <p className="text-[10px] text-outline">v1.2 • Verified Indonesian Agricultural Platform</p>
          </div>
        </div>

        {/* Identity Information Card */}
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant">
          <h3 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">badge</span>
            {dict.navProfile === "Profil" ? "Identitas Dasar" : "Basic Identity"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5 col-span-1">
              <label className="font-label-caps text-on-surface-variant">{dict.navProfile === "Profil" ? "Nama Lengkap" : "Full Name"}</label>
              <input 
                type="text" 
                required
                value={profile.fullName}
                onChange={(e) => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="e.g. Valencia Hartono"
                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5 col-span-1">
              <label className="font-label-caps text-on-surface-variant">Email Address</label>
              <input 
                type="email" 
                required
                value={profile.email}
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                placeholder="valencia@farmers.com"
                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5 col-span-2">
              <label className="font-label-caps text-on-surface-variant">{dict.navProfile === "Profil" ? "Alamat Tinggal Rumah" : "Residential Address"}</label>
              <textarea 
                rows={2}
                value={profile.residentialAddress}
                onChange={(e) => setProfile(prev => ({ ...prev, residentialAddress: e.target.value }))}
                placeholder="Street name, Village, District, Province..."
                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>

            {/* Digital Wallet Connector */}
            <div className="col-span-2 p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-secondary">account_balance_wallet</span>
                </div>
                <div>
                  <p className="font-bold text-primary text-sm">{dict.digitalWalletTitle}</p>
                  <p className="text-xs text-on-surface-variant leading-tight">{dict.digitalWalletDesc}</p>
                </div>
              </div>

              {profile.isWalletConnected ? (
                <div className="flex items-center gap-2">
                  <span className="bg-secondary/15 text-secondary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    {profile.walletProvider || "OVO"} Connected
                  </span>
                  <button 
                    type="button"
                    onClick={() => setProfile(prev => ({ ...prev, isWalletConnected: false, walletProvider: "" }))}
                    className="text-xs text-error hover:underline"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button 
                  type="button"
                  onClick={() => setShowWalletModal(true)}
                  className="bg-secondary text-white font-label-caps px-5 py-2.5 rounded-full hover:brightness-110 active:scale-95 transition-all w-fit"
                >
                  {dict.digitalWalletConnectBtn}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Farmer Marketplace Details Section */}
        {profile.role === "farmer" && (
          <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant animate-in slide-in-from-bottom duration-300">
            <h3 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">eco</span>
              {dict.navProfile === "Profil" ? "Detail Lapak Tani & Brand" : "Farmer Marketplace Details"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Farm Photo Column */}
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <label className="font-label-caps text-on-surface-variant">{dict.uploadPhotoLabel}</label>
                <div className="border-2 border-dashed border-outline-variant rounded-xl aspect-video md:aspect-square flex flex-col items-center justify-center bg-background hover:bg-surface-container transition-colors relative cursor-pointer overflow-hidden group">
                  {profile.farmPhotoUrl ? (
                    <>
                      <img 
                        src={profile.farmPhotoUrl} 
                        alt="Uploaded farm preview" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-bold">{dict.navProfile === "Profil" ? "Ganti Gambar" : "Change Photo"}</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-4">
                      <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-secondary mb-2">add_a_photo</span>
                      <p className="text-xs text-on-surface-variant">PNG or JPG, up to 5MB</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        const fakeUrl = URL.createObjectURL(file);
                        setProfile(prev => ({ ...prev, farmPhotoUrl: fakeUrl }));
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Brand and Location Fields */}
              <div className="md:col-span-8 flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-on-surface-variant">{dict.brandFarmNameLabel}</label>
                    <input 
                      type="text"
                      value={profile.brandName}
                      onChange={(e) => setProfile(prev => ({ ...prev, brandName: e.target.value }))}
                      placeholder="e.g. Arabica Gayo Sejahtera"
                      className="w-full bg-background border border-outline-variant rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-on-surface-variant">{dict.saleLocationLabel}</label>
                    <input 
                      type="text"
                      value={profile.productionLocation}
                      onChange={(e) => setProfile(prev => ({ ...prev, productionLocation: e.target.value }))}
                      placeholder="e.g. Aceh Tengah, Sumatera"
                      className="w-full bg-background border border-outline-variant rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Topographical Map selector */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="font-label-caps text-on-surface-variant">{dict.farmLocationPin}</label>
                    {selectedPin && (
                      <span className="text-xs text-secondary font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">share_location</span>
                        {selectedPin.label}
                      </span>
                    )}
                  </div>
                  
                  <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden border border-outline-variant group bg-[#ab9083]">
                    {/* Background satellite / topographical map of Indonesian regional coffee beans */}
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDATgLq1Qdj7DQhAiETXQgVBp8PxWBI_83i0DvLtFI9DUqRpLfkIoWTAzgUrNDq0XPROgDFK7J-ZAwHCWBwa_h7Pmx9_DRDPXwAoo7spnuruyyQgxSnzMkbYKeH0w3I8ihGaI-YQr9S1xeytexPm9b8ePX_pks7s_ws-DdzJ5-cyRemq4V1J12tR1mm-d2695M50d9DsdqhWirDblFJB6CC1tcC-naNCtnpZdTPifIT6ChQY0BvOcb_IponUnXEInWpxpNe4D2t7JP-"
                      alt="Indonesian coffee production regions topographical map"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover brightness-95 contrast-105"
                    />
                    
                    {/* Map Pin Overlays */}
                    {mapPins.map((pin) => (
                      <button
                        key={pin.label}
                        type="button"
                        onClick={() => {
                          setSelectedPin(pin);
                          setProfile(prev => ({ ...prev, productionLocation: pin.label }));
                        }}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-10 flex flex-col items-center"
                      >
                        <span className={`material-symbols-outlined ${
                          selectedPin?.label === pin.label 
                            ? "text-secondary font-bold text-3xl animate-bounce" 
                            : "text-primary hover:text-secondary text-2xl"
                        }`}>
                          location_on
                        </span>
                        <span className="absolute top-7 scale-0 group-hover/pin:scale-100 transition-all bg-primary text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap z-20 shadow-md">
                          {pin.label}
                        </span>
                      </button>
                    ))}

                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-primary shadow-sm z-10 border border-outline-variant">
                      Indonesian Volcanic Soil Coffee Hub Map
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Policy Section */}
        <div className="col-span-12 bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-base font-bold text-primary mb-3">
            {dict.missionPolicyTitle}
          </h3>
          <div className="text-sm font-body-sm text-on-surface-variant mb-6 leading-relaxed">
            {dict.navProfile === "Profil" ? (
              <p>
                Dengan bergabung bersama <strong className="text-primary">TaniConnect • WojaKopi</strong>, Anda berkomitmen pada misi transparansi dan keberlanjutan. Kami membangun ekosistem perdagangan langsung demi <strong className="text-secondary font-bold">menghapus tengkulak predator</strong> yang merugikan kesejahteraan petani. Semua transaksi didukung digitalisasi, memastikan petani kopi Indonesia memperoleh kelayakan harga atas karya leluhur mereka.
              </p>
            ) : (
              <p>
                By joining <strong className="text-primary">TaniConnect • WojaKopi</strong>, you commit to our mission of transparency. We are building a sustainable ecosystem that <strong class="text-secondary font-bold">eliminates predatory middlemen</strong> by connecting farmers directly with B2B distributors and B2C consumers. All transactions are peer-to-peer, ensuring Indonesian coffee farmers receive the fair market value for their labor and heritage.
              </p>
            )}
          </div>

          <label className="flex items-start gap-3 cursor-pointer group select-none">
            <input 
              type="checkbox"
              required
              checked={profile.isPolicyAccepted}
              onChange={(e) => setProfile(prev => ({ ...prev, isPolicyAccepted: e.target.checked }))}
              className="mt-1 h-5 w-5 rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer"
            />
            <span className="text-xs text-on-surface group-hover:text-primary transition-colors pr-2">
              {dict.acceptPolicyText}
            </span>
          </label>
        </div>

        {/* Buttons */}
        <div className="col-span-12 flex justify-end gap-3 mt-4 mb-20">
          <button 
            type="button"
            onClick={onSaveDraft}
            className="px-6 py-3 rounded-full border border-primary text-primary font-bold hover:bg-surface-container-low transition-all text-xs"
          >
            {dict.btnSaveDraft}
          </button>
          <button 
            type="submit"
            className="px-8 py-3 rounded-full bg-secondary text-white font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all text-xs"
          >
            {dict.btnSubmitProfile}
          </button>
        </div>
      </form>

      {/* Connection Phone Popover Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-outline-variant relative">
            <button 
              type="button"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
              onClick={() => setShowWalletModal(false)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <h4 className="text-base font-bold text-primary mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary">account_balance_wallet</span>
              Connect Digital Wallet
            </h4>
            <p className="text-xs text-on-surface-variant mb-4">
              Enter your active Indonesian phone number registered with our partner providers below.
            </p>

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-[10px] font-label-caps text-on-surface-variant">Phone Number</label>
                <input 
                  type="text"
                  placeholder="e.g. +62 812-3456-7890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button 
                  type="button"
                  onClick={() => handleWalletConnect("OVO")}
                  className="bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 py-2.5 rounded-lg text-xs font-bold"
                >
                  OVO
                </button>
                <button 
                  type="button"
                  onClick={() => handleWalletConnect("GoPay")}
                  className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 py-2.5 rounded-lg text-xs font-bold"
                >
                  GoPay
                </button>
                <button 
                  type="button"
                  onClick={() => handleWalletConnect("Dana")}
                  className="bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 py-2.5 rounded-lg text-xs font-bold"
                >
                  DANA
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
