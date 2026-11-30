export interface ProductItem {
  id: string;
  title: string;
  description: string;
  priceDisplay: string;
  checkoutUrl: string;
  mappedCategories: string[];
}

export interface AffiliateProgram {
  name: string;
  disclosureText: string;
}

export const siteConfig = {
  siteName: "PondLedger",

  tagline:
    "Real numbers, water science, and profitable harvests for modern catfish farmers.",

  domain: "pondledger.com",

  url: "https://pondledger.com",

  niche:
    "Small-Scale & Urban Catfish Aquaculture",

  country: "Nigeria",

  locale: "en-NG",

  brandColors: {
    primary: "#0F4C5C",
    secondary: "#1B7A8C",
    accent: "#D97706",
    surface: "#F8FAFC",
  },

  logo: "/images/pondledger-logo.png",

  contactEmail: "TODO_OWNER",

  whatsappNumber: "TODO_OWNER",

  socialLinks: {
    youtube: "TODO_OWNER",
    facebook: "TODO_OWNER",
    x: "TODO_OWNER",
  },

  adsensePublisherId: "TODO_OWNER",

  adsEnabled: false,

  analyticsId: "TODO_OWNER",

  categories: [
    {
      slug: "pond-setup-costs",
      name: "Pond Setup & Costs",
      description:
        "Tarpaulin, concrete block ponds, plumbing, and startup unit economics.",
    },

    {
      slug: "feeding-nutrition",
      name: "Feeding & FCR",
      description:
        "Pellet sizing, feed conversion math, and cutting feed waste.",
    },

    {
      slug: "water-management",
      name: "Water Chemistry",
      description:
        "pH, ammonia control, aeration, and water exchange schedules.",
    },

    {
      slug: "grading-health",
      name: "Grading & Fish Health",
      description:
        "Sorting shooters, stopping cannibalism, and disease prevention.",
    },
  ],

  products: [
    {
      id: "catfish-financial-model",

      title:
        "1,000-Fish Tarpaulin Pond Budget & FCR Tracker (Excel + PDF)",

      description:
        "Calculate exact weekly feed bags, mortality margins, and break-even harvest price before buying fingerlings.",

      priceDisplay: "TODO_OWNER",

      checkoutUrl: "TODO_OWNER",

      mappedCategories: [
        "pond-setup-costs",
        "feeding-nutrition",
      ],
    },
  ] as ProductItem[],

  affiliatePrograms: [
    {
      name: "Aquaculture Gear & Testing Kits",

      disclosureText:
        "Disclosure: PondLedger may earn a small commission at no extra cost to you if you buy testing meters or pumps through our verified links.",
    },
  ] as AffiliateProgram[],
};