// ============================================
// ANARA Configuration Constants
// ============================================

// UPDATE THIS LINE WITH YOUR LOGO PATH
export const LOGO_URI = "/Anara4k.png";

// Site configuration
export const SITE_CONFIG = {
  name: "ANARA",
  nameArabic: "أنارَ",
  tagline: "Your AI Study Companion",
  taglineArabic: "رفيقك الذكي في الدراسة",
  description: "An AI-powered whiteboard for Arabic-speaking students",
  descriptionArabic: "سبورة ذكية تعمل بالذكاء الاصطناعي للطلاب الناطقين بالعربية",
} as const;

// Navigation links
export const NAV_LINKS = [
  { key: "features", href: "#features" },
  { key: "pricing", href: "#pricing" },
] as const;

// Social links (update with your actual URLs)
export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/anara",
  github: "https://github.com/anara",
  linkedin: "https://linkedin.com/company/anara",
} as const;

// Feature configuration for the landing page
export const FEATURES = [
  {
    key: "whiteboard",
    icon: "Paintbrush",
  },
  {
    key: "ocr",
    icon: "ScanText",
  },
  {
    key: "multiplayer",
    icon: "Users",
  },
] as const;
