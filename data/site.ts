/** Contact details and links as published on almeharlifecare.in. */
export const site = {
  name: "AL MEHAR LIFE CARE",
  url: "https://almeharlifecare.in",
  description:
    "Ayurvedic and herbal products for everyday hair care and wellness from AL MEHAR LIFE CARE, Delhi. Free shipping across India.",
  phone: { display: "+91 98116 83243", href: "tel:+919811683243" },
  email: "info@almeharlifecare.in",
  address: {
    lines: [
      "E-10, Jawahar Park",
      "Near Heera Sweets",
      "Laxmi Nagar, Delhi, India",
    ],
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=E-10+Jawahar+Park+Laxmi+Nagar+Delhi",
  },
  social: [
    { name: "Instagram", href: "https://www.instagram.com/lifecarealmehar/" },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61595488042127",
    },
    { name: "YouTube", href: "https://www.youtube.com/@almeharlifecare" },
    { name: "Pinterest", href: "https://in.pinterest.com/almeharl/_profile/" },
  ],
} as const;

/** Free shipping and COD are both stated on the live product pages. */
export const announcements = [
  "Free shipping across India",
  "Cash on Delivery available",
  "Ayurvedic wellness and hair care",
] as const;

/** Languages offered by the live store. Only English is built here so far. */
export const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "mr", label: "मराठी" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "ur", label: "اردو" },
  { code: "bn", label: "বাংলা" },
] as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  shop: [
    { label: "All products", href: "/shop" },
    { label: "Hair Care", href: "/collections/hair-care" },
    { label: "Health & Wellness", href: "/collections/health-wellness" },
    { label: "Weight Management", href: "/collections/weight-management" },
  ],
  company: [
    { label: "Our Story", href: "/about" },
    { label: "Ingredients", href: "/ingredients" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
  support: [
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Return & Refund Policy", href: "/return-refund-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} as const;
