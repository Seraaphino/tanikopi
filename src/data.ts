import { 
  CoffeeProduct, 
  PartnerShop, 
  DiscussionThread, 
  EducationClass, 
  NewsItem, 
  TranslationDictionary, 
  LanguageCode 
} from "./types";

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  ID: {
    appName: "TaniConnect • WojaKopi",
    navHome: "Beranda",
    navMarket: "Pasar",
    navEducation: "Edukasi",
    navProfile: "Profil",
    navSellButton: "Jual Kopi",
    landingHeadline: "TaniConnect • WojaKopi",
    landingSlogan: "Dari Biji Kecil Membawa Perubahan Besar",
    btnMasuk: "Masuk",
    btnDaftar: "Daftar",
    btnSaveDraft: "Simpan Draft",
    btnSubmitProfile: "Kirim Profil",
    roleFarmerTitle: "Petani / Penjual",
    roleFarmerDesc: "Saya menanam atau menjual biji kopi secara langsung.",
    roleBuyerTitle: "Pembeli / Konsumen",
    roleBuyerDesc: "Saya mencari biji kopi berkualitas tinggi secara langsung.",
    digitalWalletTitle: "Koneksi Dompet Digital",
    digitalWalletDesc: "Hubungkan OVO, GoPay, atau Dana untuk perdagangan langsung.",
    digitalWalletConnectBtn: "Hubungkan",
    digitalWalletConnected: "Tersambung",
    brandFarmNameLabel: "Nama Brand / Kebun",
    saleLocationLabel: "Lokasi Penjualan / Produksi",
    uploadPhotoLabel: "Unggah Foto Kebun",
    farmLocationPin: "Sematkan Lokasi Kebun",
    missionPolicyTitle: "Misi & Kebijakan",
    acceptPolicyText: "Saya menerima Kebijakan Perdagangan Adil dan berkomitmen untuk mewakili produk kopi saya secara jujur.",
    successSubmitMsg: "Profil Berhasil Dikirim! Mengalihkan ke Beranda...",
    draftSaveMsg: "Draft Anda berhasil disimpan!",
    welcomeBack: "Selamat Datang kembali, Valencia!",
    taglineWelcome: "Wawasan pasar kopi Flores Anda hari ini sudah siap.",
    marketStatus: "Status Pasar",
    marketStatusVal: "Stabil • Flores Barat",
    todayLabel: "Hari Ini",
    dailyPriceReport: "Laporan Harga Kopi Hari Ini",
    varietyLabel: "Variasi",
    stockLabel: "Stok",
    processLabel: "Proses",
    buyNowBtn: "Beli Sekarang",
    aboutUs: "Tentang Kami",
    fairTradePolicy: "Kebijakan Perdagangan Adil",
    communitySupport: "Dukungan Komunitas",
    marketInsights: "Wawasan Pasar",
    footerTagline: "Memberdayakan ekosistem kopi Indonesia melalui transparansi dan teknologi perdagangan langsung."
  },
  EN: {
    appName: "TaniConnect • WojaKopi",
    navHome: "Home",
    navMarket: "Market",
    navEducation: "Education",
    navProfile: "Profile",
    navSellButton: "Sell Coffee",
    landingHeadline: "TaniConnect • WojaKopi",
    landingSlogan: "Small Bean, Big Benefit",
    btnMasuk: "Log In",
    btnDaftar: "Register",
    btnSaveDraft: "Save Draft",
    btnSubmitProfile: "Submit Profile",
    roleFarmerTitle: "Farmer / Seller",
    roleFarmerDesc: "I cultivate or sell coffee beans directly.",
    roleBuyerTitle: "Buyer / Consumer",
    roleBuyerDesc: "I am looking for premium, direct-sourced beans.",
    digitalWalletTitle: "Digital Wallet Connection",
    digitalWalletDesc: "Link OVO, GoPay, or Dana for direct trade.",
    digitalWalletConnectBtn: "Connect",
    digitalWalletConnected: "Connected",
    brandFarmNameLabel: "Brand / Farm Name",
    saleLocationLabel: "Sale / Production Location",
    uploadPhotoLabel: "Upload Farm Photo",
    farmLocationPin: "Farm Location Pin",
    missionPolicyTitle: "Mission & Policy",
    acceptPolicyText: "I accept the Fair Trade Policy and commit to honest representation of my coffee products.",
    successSubmitMsg: "Profile Submitted Successfully! Redirecting to dashboard...",
    draftSaveMsg: "Your draft has been saved successfully!",
    welcomeBack: "Welcome Back, Valencia!",
    taglineWelcome: "Your Flores coffee market insights are ready for today.",
    marketStatus: "Market Status",
    marketStatusVal: "Stable • West Flores",
    todayLabel: "Today",
    dailyPriceReport: "Daily Coffee Price Report",
    varietyLabel: "Type",
    stockLabel: "Stock",
    processLabel: "Process",
    buyNowBtn: "Buy Now",
    aboutUs: "About Us",
    fairTradePolicy: "Fair Trade Policy",
    communitySupport: "Community Support",
    marketInsights: "Market Insights",
    footerTagline: "Empowering Indonesian coffee farmers by cutting middlemen and ensuring fair trade for a sustainable ecosystem."
  },
  DE: {
    appName: "TaniConnect • WojaKopi",
    navHome: "Startseite",
    navMarket: "Marktplatz",
    navEducation: "Bildung",
    navProfile: "Profil",
    navSellButton: "Kaffee Verkaufen",
    landingHeadline: "TaniConnect • WojaKopi",
    landingSlogan: "Kleine Bohne, Großer Nutzen",
    btnMasuk: "Einloggen",
    btnDaftar: "Registrieren",
    btnSaveDraft: "Entwurf speichern",
    btnSubmitProfile: "Profil Absenden",
    roleFarmerTitle: "Kaffeebauer / Verkäufer",
    roleFarmerDesc: "Ich baue Kaffeebohnen an oder verkaufe sie direkt.",
    roleBuyerTitle: "Einkäufer / Verbraucher",
    roleBuyerDesc: "Ich suche erstklassige Kaffeebohnen direkt vom Erzeuger.",
    digitalWalletTitle: "Digitale Geldbörse verbinden",
    digitalWalletDesc: "Verknüpfen Sie OVO, GoPay oder Dana für den Direkthandel.",
    digitalWalletConnectBtn: "Verbinden",
    digitalWalletConnected: "Verbunden",
    brandFarmNameLabel: "Marke / Name der Plantage",
    saleLocationLabel: "Menge / Produktionsstandort",
    uploadPhotoLabel: "Foto Hochladen",
    farmLocationPin: "Plantage Pin",
    missionPolicyTitle: "Mission & Richtlinien",
    acceptPolicyText: "Ich akzeptiere die Fair-Trade-Richtlinie und verpflichte mich zur ehrlichen Darstellung meiner Kaffeeprodukte.",
    successSubmitMsg: "Profil erfolgreich übermittelt! Weiterleitung zum Dashboard...",
    draftSaveMsg: "Entwurf erfolgreich lokal gespeichert!",
    welcomeBack: "Willkommen zurück, Valencia!",
    taglineWelcome: "Ihre heutigen Flores-Kaffeemarktberichte stehen bereit.",
    marketStatus: "Marktstatus",
    marketStatusVal: "Stabil • West Flores",
    todayLabel: "Heute",
    dailyPriceReport: "Täglicher Kaffee-Preisbericht",
    varietyLabel: "Sorte",
    stockLabel: "Bestand",
    processLabel: "Prozess",
    buyNowBtn: "Jetzt Kaufen",
    aboutUs: "Über uns",
    fairTradePolicy: "Fair-Trade-Richtlinie",
    communitySupport: "Gemeinschaft-Hilfe",
    marketInsights: "Markteinblicke",
    footerTagline: "Unterstützung indonesischer Kaffeebauern durch Ausschaltung von Zwischenhändlern und Gewährleistung des fairen Handels."
  }
};

export const INITIAL_PRODUCTS: CoffeeProduct[] = [
  {
    id: "prod-1",
    title: "Flores Bajawa Raw Beans",
    price: 85000,
    unit: "kg",
    location: "Bajawa, Flores",
    variety: "Arabica",
    stock: 450,
    processOrRoast: "Full Wash",
    category: "raw",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD282mCRpGI-IqpJceHEBS5bnyGNfNPwClZLdvrzGcSstFA4Fv_WiJ8CgRIfw4jdY0pj06M-_rM7iqssHXM_i7Osa95USTdliWNX4jiqzEhhoMN-J709LV_r9nhUvBKaVGF7ICr7332QvKerRmqDswwWd1J2NMDnYEDONkipiqcqs072jw93Xb9T4UIZm_dqv6HchSBglcB4wkFuvohHS982PzzIUN-8yAcNz3ayBL74qZhcg3CkP7Xkly7pT80AGCEvLwkeGpMRz_4",
    gradeOrBadge: "Grade A",
    gradeIcon: "stars"
  },
  {
    id: "prod-2",
    title: "Mangarai Dark Roast",
    price: 120000,
    unit: "kg",
    location: "Mangarai, Flores",
    variety: "Robusta",
    stock: 120,
    processOrRoast: "Medium",
    category: "roasted",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjAPoqQercyn2U9Ir3avFz4D3Kefh7kf5qjHvrS_hmQAUOnZc9s6ti35iqh-Zkg2rWJHG-C19AsC2Y9Y1llZ2QVhJonoP25kPunLvzRio2foNAWU-2SDs3ROqzdBux3plaBxVWrk4vUdM2zt_T7QyzC-sk2vb0iTTiKitqU0ZE3XEtTU582YVcZwdR8eirnUygrWAsC4uZ8ZCDh6jYrHDulgPLgaNJN_3lKdzh060AHmJ2sIqwW1L8A_p_JcWsoQNOTsry6Ggsoy4Y",
    gradeOrBadge: "Premium",
    gradeIcon: "workspace_premium"
  },
  {
    id: "prod-3",
    title: "WojaKopi Flour",
    price: 45000,
    unit: "500g",
    location: "Labuan Bajo, Flores",
    variety: "Specialty",
    stock: 80,
    processOrRoast: "Food Grade",
    category: "flour",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKn9S0fkXY7nET8yjdTVTn2QDMQYiDu4PtposZquZfAyNyb3B5SXZp24GSblhdshVTYiYflk_Rhn1qh-7DR48p7VWU2R5ghHEvEdO_QgJXE1cJwdgMOy92hn58D0EQrEpTcIdo17Et7GVvWn7Kit8xN3TVVSi6p4Pi_UaJO48Gx_Tk1_twCyxwHInpRvCcWvgq2j5ey7yycDNPPvFpQUEBV-g2cr0cOswWKoVc_TDQQ-VOlCQ5ICFeghdRUDVGar6ZQZxu3vZHVzWq",
    gradeOrBadge: "Eco-Product",
    gradeIcon: "eco"
  },
  {
    id: "prod-4",
    title: "Bio-Coffee Compost",
    price: 15000,
    unit: "kg",
    location: "Ruteng, Flores",
    variety: "Skin Waste",
    stock: 2500,
    processOrRoast: "Neutral",
    category: "fertilizer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHnelH7528LadNGr3qLUaX7MylT5dp1F8srLioA9cLs4kN6qTFKRUwfUvWXnlBENBSInG62TwBITltTjjMdVDXd1cgOZfk-jRNiiqUHCcKztai2FvzVEkTO3D1JtQd8wdh8hyj9TnsEEOCShvSnk84XNL-eQu3REP_RYKcOCD2BV7ds0snXdKXjwrdjg2Gj3ZxCzA6Bg2ewLUxHiF8ZbipxrGVVt5inr8p9wZEErqoOjih3brQJ3wQ4sx4ew4lY91jKkEnNMwicUuv",
    gradeOrBadge: "Permit Needed",
    gradeIcon: "gavel"
  }
];

export const MOCK_SHOPS: PartnerShop[] = [
  {
    id: "shop-1",
    name: "Kopi Flores Hub",
    distance: "2.4 km away",
    location: "Jakarta Selatan",
    badge: "Directly from Woja",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKto01JVlKIsCVDVJmaZaJ7vv-V6NEfdy1B01BS2SYwtm0dyyKM4vlg0O3mVVrxV1wiMlnsUnxYTOLhNlGStRcWGCI4r1loRbPVcazF6f7Q4DPXi9iVG50nB45wC6_Z1-rC4S4bB9xxAO3MClTKdRsgp4ffN5d3HfrS_LV21wr-ODfFy9VC3B0SklhWBjC-WYbnSW5O1EK5a_jy4eIrTxRFmPXjIBPBRBbFoGupvFTlegL1fXFV9vv2HgL694vvDbjvbN0zmSIto4-",
    description: "Hub and cafe displaying premium volcanic single origin Flores Bajawa & Manggarai. Directly sourced with digital validation trace."
  },
  {
    id: "shop-2",
    name: "The Beanery",
    distance: "4.1 km away",
    location: "BSD City",
    badge: "Directly from Woja",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjdMb8gJD31S89qeDQH_oXLxlgdAhLKrX9N26u1c7T6P--HPQfXchQl2dPdOSDHi9Ggc4yL2V7ni3An_ZYbYclAAW4aJL07m5uqvJCWbcDJJU_6Q6cY4iqvWM_zis_2YA9r6X158qI_Q517h6wmBc-jXk77Vd7Cbbxt95KyGezoB1_urmn4bjeLddZMWqmby2XpoX2OvIajq5I4pRl41v3573GyQlOoWoLvHTnGIr8CVZLN4iFQW472wEktywRdsF2OL4QsNQvKj5G",
    description: "Industrial style roastery and retail space focused on micro-lots and specialty anaerobic-fermented coffees."
  }
];

export const MOCK_THREADS: DiscussionThread[] = [
  {
    id: "thread-1",
    title: "Impact of La Niña on Bajawa Harvests?",
    topic: "HOT TOPIC",
    author: "Pak Wayan Bajawa",
    timeAgo: "2 hours ago",
    excerpt: "Has anyone noticed a difference in acidity levels due to the increased rainfall this season? Our honey process beans are taking twice as long to dry under the sheds.",
    likes: 42,
    repliesCount: 15,
    userLiked: false,
    replies: [
      {
        author: "Ibu Kristina Ngada",
        text: "Yes, Wayan! We had to transition several lots to fully washed because honey processing during continuous rains created high risk of mold. Acidity is a bit brighter though!",
        time: "1 hour ago"
      },
      {
        author: "Budi Hartono",
        text: "Make sure you increase airflow with mechanical ventilation if the humidity stays above 85% in Flores. We use direct air dryers.",
        time: "30 mins ago"
      }
    ]
  },
  {
    id: "thread-2",
    title: "Setting up a standard price for Yellow Caturra raw cherry?",
    topic: "PRICING",
    author: "Ferdinand Manggarai",
    timeAgo: "1 day ago",
    excerpt: "Since Yellow Caturra is a rare find in Flores, should we establish a premium index of at least 25% above general Bajawa Arabica?",
    likes: 28,
    repliesCount: 8,
    userLiked: false,
    replies: [
      {
        author: "Valencia",
        text: "Agreed, the roasting profile yields incredibly complex tropical fruit notes that urban distributors in Jakarta will pay handsomely for.",
        time: "12 hours ago"
      }
    ]
  }
];

export const MOCK_CLASSES: EducationClass[] = [
  {
    id: "class-1",
    level: "LEVEL 1",
    modulesCount: 4,
    title: "Modern Post-Harvest Processing",
    topics: ["Natural vs. Washed processing", "Quality control checkpoints"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd1XSYhVgBBu2aihCJoAri1O5ItL8qpdViVxrGEDaIkcNgNl3qRedhXf7vPpuWZT-bCBPA9H-9dLIhdsVozXuufwqqsvek_TI2TUvT3vBDXH4seIDNFydyEnQ_XsHfUF3zSNMb7xlF7lUAl1Ugkn6eiycpaBFHwgj_0cTWK21qFFkXMWRxWd7y9GfDodM6OXwmOX6mH-L4HJsFgmOEoEMfLUjHYHxNTn49A6pXMCGpogMkAUae3CmRAJnS4gS6iHoYe9CQafftclBV",
    progress: 75
  },
  {
    id: "class-2",
    level: "LEVEL 2",
    modulesCount: 6,
    title: "Supply Chain Transparency",
    topics: ["Direct trade fundamentals", "Digital inventory tracking"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWdccBUkHbAm3js4qdd3UWmCx6W7WUtC-HnbelhonY2uhF5Cd7PhS0VM0LxKwjbEoFTTXSBE-R3oNy-LVUOt7eFDaZRbmVfcrJC7lm-D4JmI9TRd4YpRh8O0OKMsU-SBo95ZNANIc_VxXAesY7EIexUsUIt9jBdY4iUFA7n_8Moy31bsLPgbuXawr9992rnSBqq044-85Y0dEtjlEu7ClVPAc2cnuAf5yIlCf39Du1wV2VlZDaPwLv0E24gCTgeWix8fzhMnrM-z_Z",
    progress: 40
  },
  {
    id: "class-3",
    level: "ADVANCED",
    modulesCount: 3,
    title: "Agri-Tech for Smallholders",
    topics: ["Using IoT for soil moisture", "Climate prediction tools"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmQsVMxiChjG00nEfFe9PeFRJxLCJyHpl9lV1wxahpMx18o9Z5k4funh-f8EzSKnmmVRgzlOYxUbPanMzlQhY2rQScXrW-OHiFHraDtmHAfiK4Yp37hEfcqWj5fC0INZfHDZ3mruFbggks4hledLMmd8UBlNq12thCIqdWIZKXWogeagbo77q6EP-NSmINi7oMYiMOA4rx2ezztkVBfkJbgwsFT_HcH51J1nU8htM_-v5SDoT3SfmhjE53La2vKdzsJiA2yelOGC47",
    progress: 10
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "news-1",
    month: "MAY",
    day: "24",
    title: "Indonesian Arabica Export Prices Hit Record High",
    excerpt: "Strong demand from European markets pushes prices up by 15% due to premium volcanic soil reputation of Flores crops.",
    category: "Market"
  },
  {
    id: "news-2",
    month: "MAY",
    day: "23",
    title: "New Sustainable Farming Certification for Flores Farmers",
    excerpt: "Government launches initiative to support regenerative agriculture in Bajawa, offering subsidized IoT water kits.",
    category: "AgriTech"
  }
];

export const INITIAL_PROFILE_STATE = {
  fullName: "Valencia",
  email: "nenovalencia06@gmail.com",
  residentialAddress: "Jl. Gading Serpong, Blok B1 No. 4, Tangerang, Banten",
  isWalletConnected: true,
  walletProvider: "OVO" as const,
  brandName: "Arabica Gayo Sejahtera",
  productionLocation: "Aceh Tengah, Sumatera",
  farmPhotoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDATgLq1Qdj7DQhAiETXQgVBp8PxWBI_83i0DvLtFI9DUqRpLfkIoWTAzgUrNDq0XPROgDFK7J-ZAwHCWBwa_h7Pmx9_DRDPXwAoo7spnuruyyQgxSnzMkbYKeH0w3I8ihGaI-YQr9S1xeytexPm9b8ePX_pks7s_ws-DdzJ5-cyRemq4V1J12tR1mm-d2695M50d9DsdqhWirDblFJB6CC1tcC-naNCtnpZdTPifIT6ChQY0BvOcb_IponUnXEInWpxpNe4D2t7JP-",
  isPolicyAccepted: true,
  role: "farmer" as const,
  isDraft: false,
  isSubmitted: true
};
