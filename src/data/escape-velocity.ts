/**
 * Robin updates revenue and portfolio details here only.
 */
export const escapeVelocityMetrics = {
  revenueMonthly: null as number | null,
  totalRevenue: null as number | null,
  appsLaunched: null as number | null,
  updated: null as string | null,
};

export type PortfolioItem = {
  name: string;
  description: string;
  href?: string;
  status: string;
};

export const portfolioNow: PortfolioItem[] = [
  {
    name: "AdProphet",
    description:
      "Creative strategy and ad intelligence for D2C brands on Meta.",
    href: "https://adprophet.io",
    status: "Active",
  },
  {
    name: "Ecompadre",
    description: "Ecommerce tooling — in development.",
    status: "In development",
  },
  {
    name: "Generic Excuse",
    description: "Side project — relaunching.",
    status: "Relaunching",
  },
];

export type ArchiveProduct = {
  name: string;
  image?: string;
  link?: string;
  status?: string;
  ctaType?: string;
};

export const archiveMissionsData: {
  name: string;
  period?: string;
  description: string;
  descriptionLinks?: { label: string; href: string }[];
  products: ArchiveProduct[];
}[] = [
  {
    name: "1K Challenge",
    period: undefined,
    description:
      "Ali Abdaal's $1K Challenge — create and scale digital products to $1,000 in revenue each. Focused on rapid product development and market validation.",
    descriptionLinks: [
      { label: "Ali Abdaal's", href: "https://aliabdaal.com" },
    ],
    products: [
      {
        name: "A.S.S.E.T. AI Automation",
        image:
          "https://www.gstatic.com/android/keyboard/emojikitchen/20231113/u1f4da/u1f4da_u1f916.png",
        link: "https://stan.store/robindeneef/p/turn-ai-into-an-asset",
        ctaType: "buy",
      },
      {
        name: "€1 Support Package",
        image:
          "https://www.gstatic.com/android/keyboard/emojikitchen/20250430/u1f4aa/u1f4aa_u1f48c.png",
        link: "https://stan.store/robindeneef/p/support-my-business-for-1-m3tbn671",
        ctaType: "support",
      },
      {
        name: "Ecommerce KPI Kit",
        image:
          "https://www.gstatic.com/android/keyboard/emojikitchen/20231113/u1f5bc-ufe0f/u1f5bc-ufe0f_u1f4c8.png",
        link: "https://stan.store/robindeneef/p/the-kpi-kit-every-ecommerce-founder-needs",
        ctaType: "preorder",
      },
    ],
  },
  {
    name: "RevenueCat Shipathon",
    period: undefined,
    description:
      "RevenueCat mobile app hackathon — building an app based on the 12 week year with AI daily tasks to move the needle toward goals.",
    products: [
      {
        name: "MoveTheNeedle",
        image:
          "https://www.gstatic.com/android/keyboard/emojikitchen/20240530/u1f3c6/u1f3c6_u1faa1.png",
        status: "In Development",
        ctaType: "development",
      },
    ],
  },
];