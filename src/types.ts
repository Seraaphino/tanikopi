export type AppView = "landing" | "home" | "market" | "education" | "profile";

export type RoleType = "farmer" | "buyer";

export interface UserProfile {
  fullName: string;
  email: string;
  residentialAddress: string;
  isWalletConnected: boolean;
  walletProvider?: "OVO" | "GoPay" | "Dana" | "";
  brandName: string;
  productionLocation: string;
  farmPhotoUrl?: string; // or mock uploaded state
  isPolicyAccepted: boolean;
  role: RoleType;
  isDraft: boolean;
  isSubmitted: boolean;
}

export interface CoffeeProduct {
  id: string;
  title: string;
  price: number;
  unit: string;
  location: string;
  variety: string;
  stock: number;
  processOrRoast: string;
  image: string;
  category: "raw" | "roasted" | "flour" | "fertilizer";
  gradeOrBadge?: string;
  gradeIcon?: string;
  isCustom?: boolean;
}

export interface PartnerShop {
  id: string;
  name: string;
  distance: string;
  location: string;
  badge: string;
  image: string;
  description: string;
}

export interface DiscussionThread {
  id: string;
  title: string;
  topic: string;
  author: string;
  timeAgo: string;
  excerpt: string;
  likes: number;
  repliesCount: number;
  userLiked?: boolean;
  replies: Array<{
    author: string;
    text: string;
    time: string;
  }>;
}

export interface EducationClass {
  id: string;
  level: "LEVEL 1" | "LEVEL 2" | "ADVANCED";
  modulesCount: number;
  title: string;
  topics: string[];
  image: string;
  progress: number; // 0 to 100
}

export interface NewsItem {
  id: string;
  month: string;
  day: string;
  title: string;
  excerpt: string;
  category: string;
}

export type LanguageCode = "ID" | "EN" | "DE";

export interface TranslationDictionary {
  appName: string;
  navHome: string;
  navMarket: string;
  navEducation: string;
  navProfile: string;
  navSellButton: string;
  landingHeadline: string;
  landingSlogan: string;
  btnMasuk: string;
  btnDaftar: string;
  btnSaveDraft: string;
  btnSubmitProfile: string;
  roleFarmerTitle: string;
  roleFarmerDesc: string;
  roleBuyerTitle: string;
  roleBuyerDesc: string;
  digitalWalletTitle: string;
  digitalWalletDesc: string;
  digitalWalletConnectBtn: string;
  digitalWalletConnected: string;
  brandFarmNameLabel: string;
  saleLocationLabel: string;
  uploadPhotoLabel: string;
  farmLocationPin: string;
  missionPolicyTitle: string;
  acceptPolicyText: string;
  successSubmitMsg: string;
  draftSaveMsg: string;
  welcomeBack: string;
  taglineWelcome: string;
  marketStatus: string;
  marketStatusVal: string;
  todayLabel: string;
  dailyPriceReport: string;
  varietyLabel: string;
  stockLabel: string;
  processLabel: string;
  buyNowBtn: string;
  aboutUs: string;
  fairTradePolicy: string;
  communitySupport: string;
  marketInsights: string;
  footerTagline: string;
}
