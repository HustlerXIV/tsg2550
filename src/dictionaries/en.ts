// English content for the whole site — edit here and the /en pages update.
// Must match the shape of th.ts (TypeScript will complain if a key is missing).
import type { Dictionary } from "./th";

const en: Dictionary = {
  meta: {
    siteName: "T.S.G. 2550 Security Guard Co., Ltd.",
    titleTemplate: "%s | T.S.G. 2550",
    description:
      "Professional security guard and cleaning services in Bangkok by T.S.G. 2550 Security Guard Co., Ltd.",
    ogLocale: "en_US",
  },

  site: {
    nameMain: "T.S.G. 2550",
    nameSub: "SECURITY GUARD CO.,LTD.",
    legalName: "T.S.G. 2550 Security Guard Co., Ltd.",
    address:
      "23 Soi Ram Inthra 23 Yaek 20, Anusawari, Bang Khen, Bangkok 10220, Thailand",
    managerName: "Mr. Pasin Rungrueang (General Manager)",
    managerShort: "Mr. Pasin",
    accountingName: "Mrs. Pranee Rungrueang (Accounting)",
    hours: "Mon–Sat, 08:00–17:00",
    copyrightYear: "2026",
  },

  nav: {
    home: "Home",
    about: "About Us",
    clients: "Clients",
    news: "News",
    contact: "Contact & Careers",
  },

  header: {
    logoAlt: "T.S.G. 2550 logo",
    quote: "Request a Quote",
    call: "Call",
    menuToggle: "Toggle menu",
    language: "Change language",
  },

  footer: {
    menu: "Menu",
    contact: "Contact",
    tel: "Tel.",
    mobile: "Mobile",
    rights: "All rights reserved.",
  },

  cta: {
    title: "Looking for security guards you can trust?",
    body: "Contact our team for a free quotation and consultation.",
    button: "Contact Us",
  },

  notFound: {
    title: "Page not found",
    back: "Back to Home",
  },

  // ---------- Home ----------
  home: {
    hero: {
      eyebrow: "Established 2007 · Over 19 years of experience",
      titleLine1: "Security services",
      titleLine2: "you can rely on",
      motto: "Order, discipline and integrity — the hallmarks of every T.S.G. guard.",
      body: "Security guard and cleaning staff for office buildings, condominiums, housing estates, factories and commercial buildings — delivered by a team trained to international standards.",
      contact: "Contact Us",
      learnMore: "Learn More About Us",
    },
    stats: [
      { value: "19+", label: "Years of service" },
      { value: "100+", label: "Professional staff" },
      { value: "40+", label: "Sites served" },
      { value: "36+", label: "Trusted clients" },
    ],
    services: {
      eyebrow: "OUR SERVICES",
      title: "Security and Cleaning Services",
      description:
        "Covering every type of site — from office buildings and condominiums to industrial factories.",
      items: [
        {
          title: "Office & Commercial Buildings",
          body: "24-hour security, access control, and close coordination with building management.",
        },
        {
          title: "Condominiums & Housing Estates",
          body: "Carefully selected, specially trained staff who look after juristic persons and residents professionally.",
        },
        {
          title: "Factories & Government Agencies",
          body: "Patrol systems, daily reporting and rigorous safety standards for large sites.",
        },
        {
          title: "Cleaning Services",
          body: "Cleaning for offices, shopping centres and factories to international standards.",
        },
      ],
    },
    whyUs: {
      eyebrow: "WHY CHOOSE US",
      titleLine1: "Managed by a professional team,",
      titleLine2: "transparent and accountable",
      imageAlt: "A supervisor inspecting security guards on duty",
      items: [
        {
          title: "A drug-free “white” organisation",
          body: "We instil good values and build a disciplined, high-quality workforce.",
        },
        {
          title: "Supervisor visits every other day",
          body: "Weekly meetings with clients to hear concerns and keep improving.",
        },
        {
          title: "Monthly performance reviews",
          body: "Client satisfaction surveys every 6 months for continuous improvement.",
        },
        {
          title: "Strict screening & background checks",
          body: "Every candidate is checked through the Criminal Records Division.",
        },
      ],
    },
    clients: {
      eyebrow: "OUR CLIENTS",
      title: "Organisations and projects that trust us",
      featured: [
        "AssetWise",
        "Ocean Commerce",
        "3A Center",
        "Kave Group",
        "Supalai Ville",
        "The Ricco",
      ],
      viewAll: "View all clients →",
    },
  },

  // ---------- About ----------
  about: {
    meta: {
      title: "About Us",
      description:
        "History, vision, management philosophy, leadership team and training standards of T.S.G. 2550 Security Guard Co., Ltd.",
    },
    hero: {
      eyebrow: "ABOUT US",
      title: "Security specialists for over 19 years",
    },
    story: {
      eyebrow: "OUR STORY",
      heading: "Founded to raise the standard of security services",
      imageAlt: "Security guard training session",
      paragraphs: [
        "T.S.G. 2550 Security Guard Co., Ltd. was founded in 2007 (B.E. 2550) and provides security and cleaning services for buildings, condominiums, apartments, housing estates, government agencies, commercial buildings and factories.",
        "We train our security officers to carry out their duties effectively, and we manage our operations to international standards under a philosophy of creating, improving and developing — so we can meet our clients’ needs as fully as possible.",
      ],
    },
    vision: {
      eyebrow: "OUR VISION",
      quote:
        "To provide professional security and cleaning services that create lasting client satisfaction.",
      points: [
        "Recruit staff whose qualifications match each client’s needs",
        "Develop our people systematically",
        "Make every step of our operations as efficient as possible",
        "Adopt new technology to improve our work",
        "Deliver qualified staff on time, as our clients require",
      ],
    },
    philosophy: {
      eyebrow: "MANAGEMENT PHILOSOPHY",
      title: "The principles we stand by",
      items: [
        "Give our clients the very best, with honesty and integrity",
        "Our employees are one family",
        "Manage with fairness and transparency",
        "Develop people who are both good and capable",
        "Today must be better than yesterday, and tomorrow better than today",
        "Support and give back to society",
      ],
    },
    team: {
      eyebrow: "LEADERSHIP",
      title: "Executives and Advisors",
      executives: [
        { name: "Pol. Lt. Dr. Phaithun Rungrueang", role: "Chairman" },
        { name: "Mr. Pasin Rungrueang", role: "General Manager" },
        { name: "Mrs. Pranee Rungrueang", role: "Finance & Accounting Manager" },
        { name: "Mr. Suphadet Chalayonnawin", role: "Operations Manager" },
        { name: "Mr. Chayutphon Chalayonnawin", role: "Marketing Manager" },
        { name: "Mr. Thanawat Jintawa", role: "Training Manager" },
        { name: "Ms. Nattharin Rungrueang", role: "Human Resources" },
        { name: "Pol. Capt. Manoon Ninnamma", role: "Operations / Patrol" },
      ],
      advisorsLabel: "Advisory Board",
      advisors: ["Pol. Lt. Gen. Panurat Lakboon", "Dr. Sangkhom Saithong"],
    },
    training: {
      eyebrow: "TRAINING",
      title: "Training before and after deployment",
      courses: [
        "Basic military drill",
        "Traffic control — hand and whistle signals",
        "Basic firefighting",
        "Basic first aid",
        "Observation and recall",
        "Daily report writing",
        "Two-way radio and radio codes",
        "Self-defence",
        "Basic law",
        "Staff rules and regulations",
        "Public relations",
        "Search etiquette and procedures",
      ],
    },
    recruit: {
      eyebrow: "RECRUITMENT",
      title: "Recruitment standards",
      items: [
        "Thai male, aged 18 or over",
        "Height 160 cm or above, or otherwise suitable",
        "Responsible and willing to follow company rules and discipline",
        "Has completed the security guard training curriculum",
        "Background checked through the Criminal Records Division",
      ],
    },
  },

  // ---------- Clients ----------
  clients: {
    meta: {
      title: "Clients",
      description:
        "Organisations and projects that trust T.S.G. 2550 — more than 40 sites across Bangkok and its vicinity.",
    },
    hero: {
      eyebrow: "CLIENTS",
      title: "Organisations and projects that trust us",
      description:
        "We currently look after more than 40 sites across Bangkok and its vicinity, including office buildings, condominiums and housing estates.",
    },
    groups: [
      {
        category: "Companies & Office Buildings",
        items: [
          "Ocean Commerce Public Company Limited",
          "AssetWise Co., Ltd.",
          "3A Center Co., Ltd.",
          "Tangsapsin Co., Ltd.",
          "TCS Co., Ltd.",
          "Bukkalo Trading Co., Ltd.",
          "Price Property Co., Ltd.",
          "Price Development Co., Ltd.",
          "AssetWise Public Company Limited",
          "Venezia Co., Ltd.",
        ],
      },
      {
        category: "Condominiums & Housing Estates",
        items: [
          "Kave Embryo Khlong Hok",
          "Kave Wonderland Thammasat",
          "Kave Seed Condo",
          "Kave Playground",
          "Kave Ally Chaeng Watthana–Lak Si",
          "Modiz Avant-Garde Thammasat",
          "Modiz Voyage Srinakarin",
          "Atmoz Protrail Si Saman",
          "Atmoz Condo",
          "Nord Lat Phrao",
          "Maroon Ratchada 32",
          "One Atrelia Phahonyothin 34",
          "AHH Mansion Ram Inthra 21",
          "Ban Soi Ram Inthra 22",
          "Your Condo",
          "Prompto Condo",
          "H2 Glass Ram Inthra 21",
          "H2 Glo Ram Inthra 21",
          "H2 Chrome Ram Inthra 21",
          "Prado Village (Satri Witthaya 2)",
          "Thanyakan Village Mailap",
          "Supalai Ville Ekkamai–Ram Inthra",
          "The Ricco Town Ring Road–Hathai Rat",
          "Casa City Ramkhamhaeng 76",
          "Time Home Rama 9–64",
          "Pakpon Garden Massage",
        ],
      },
    ],
    imageAlt: "T.S.G. 2550 guards on site",
    ctaTitle: "Would you like us to look after your site?",
  },

  // ---------- News ----------
  news: {
    meta: {
      title: "News",
      description:
        "News, job openings and staff training activities at T.S.G. 2550.",
    },
    hero: {
      eyebrow: "NEWS & ACTIVITIES",
      title: "Company updates",
      description: "News, job openings and staff training activities.",
    },
    items: [
      {
        icon: "person",
        title: "Now hiring security guards — ongoing recruitment",
        body: "We are recruiting Thai men aged 18 and over to train and join our team of more than 100 people at sites across Bangkok and its vicinity. See details on our ",
        link: { label: "Contact & Careers page", href: "/contact" },
      },
      {
        icon: "shield",
        title: "Every guard is trained before deployment",
        body: "All staff complete a 12-subject training programme — from basic drill, firefighting and first aid to basic law and service etiquette — before starting real duty.",
        link: undefined,
      },
      {
        icon: "check",
        title: "Regular client satisfaction reviews",
        body: "We review staff performance every month and survey client satisfaction every 6 months to keep improving the quality of our service.",
        link: undefined,
      },
    ],
    cta: {
      title: "Stay updated on news and job openings",
      body: "Get in touch directly about news, open positions or business partnerships.",
    },
  },

  // ---------- Contact & Careers ----------
  contact: {
    meta: {
      title: "Contact & Careers",
      description:
        "Request a quotation for security or cleaning services, or ask about job openings at T.S.G. 2550.",
    },
    hero: {
      eyebrow: "CONTACT & CAREERS",
      title: "Ready to advise and serve you",
      description:
        "Request a quotation for security or cleaning services, or ask about job openings.",
    },
    infoTitle: "Contact Information",
    labels: {
      address: "Address",
      phone: "Phone",
      email: "Email",
      line: "LINE",
      hours: "Office hours",
    },
    office: "Office",
    message: {
      title: "Send us a message",
      body: "For quotations, service enquiries or job applications, click below to email us directly.",
      button: "✉ Email Us",
    },
    join: {
      eyebrow: "JOIN OUR TEAM",
      title: "Apply as a security guard",
      intro:
        "We are always recruiting security guards and cleaning staff. Basic requirements:",
      qualifications: [
        "Thai male, aged 18 or over",
        "Height 160 cm or above, or otherwise suitable",
        "Responsible and willing to follow company rules and discipline",
        "No experience needed — full training is provided before you start",
      ],
    },
    apply: {
      title: "Easy to apply — contact our HR team",
      call: "Call",
      email: "Email",
    },
  },
};

export default en;
