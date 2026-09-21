// Initial seed configuration and data for Openland Links Ltd
export const defaultSiteConfig = {
  company: {
    name: "OPENLAND LINKS LTD",
    shortName: "Openland Links",
    tagline: "Your land. Your investment. Your future.",
    description:
      "A professional real estate and land investment company helping clients buy, sell, and invest in verified land with genuine title deeds across Kenya, with a focus on Kwale and the South Coast.",
    logoUrl: "/assets/logo.jpg"
  },
  contact: {
    primaryPhone: "0700 625 682",
    secondaryPhone: "+254 700 625 682",
    whatsappPhone: "+254700625682",
    whatsappPresetMessage:
      "Hello Openland Links Ltd, I am interested in your land opportunities and would like to learn more.",
    primaryEmail: "Tukolinks@gmail.com",
    secondaryEmail: "info@openlandlinks.com",
    address: "Palm Beach Hospital Building, Kombani — Kwa Mzee Hamis",
    city: "Kwale County",
    country: "Kenya",
    googleMapsUrl: "https://maps.google.com/?q=Palm+Beach+Hospital+Building+Kombani",
    officeHours: "Monday - Saturday: 8:00 AM - 5:30 PM (Sunday by appointment)",
    socials: {
      facebook: "https://facebook.com/openlandlinks",
      instagram: "https://instagram.com/openlandlinks",
      whatsapp: "https://wa.me/254700625682",
      linkedin: "",
      twitter: ""
    }
  },
  hero: {
    pill: "LAND • PROPERTY • INVESTMENT",
    headline: "Own land.",
    headlineEm: "Build your future.",
    subheadline:
      "Find genuine land opportunities across Kenya, with local expertise and a simple path from enquiry to ownership.",
    primaryBtnText: "Explore properties",
    primaryBtnLink: "/properties",
    secondaryBtnText: "Talk to us",
    secondaryBtnLink: "/contact",
    bgImage: "/assets/mainhero.jpg",
    spotlightPropertySlug: "prime-land-kwale",
    spotlightTitle: "Prime land in Kwale",
    spotlightPrice: "KSh 180,000 / acre"
  },
  trustStrip: [
    "Genuine opportunities",
    "Prime locations",
    "Flexible options",
    "Professional guidance"
  ],
  reasons: [
    {
      id: "r1",
      title: "Genuine opportunities",
      text: "We focus on clearly presented property opportunities and practical guidance.",
      iconName: "ShieldCheck"
    },
    {
      id: "r2",
      title: "Professional guidance",
      text: "From first enquiry to the ownership journey, we help you understand the next step.",
      iconName: "Handshake"
    },
    {
      id: "r3",
      title: "Transparent process",
      text: "Clear property information and a buyer-first approach help reduce uncertainty.",
      iconName: "FileCheck2"
    },
    {
      id: "r4",
      title: "Built for the Coast",
      text: "Our current portfolio and local presence are rooted in Kwale and the South Coast.",
      iconName: "CheckCircle2"
    }
  ],
  splitCta: {
    eyebrow: "South Coast focus",
    title: "Invest where growth meets opportunity.",
    text: "With a presence in Kombani, Openland Links is positioned to help buyers explore land opportunities around Kwale and the wider South Coast.",
    linkText: "Plan a site visit",
    linkUrl: "/contact",
    image: "/assets/southcoast.jpg"
  },
  about: {
    eyebrow: "Who we are",
    heroTitle: "Property guidance built around trust.",
    heroDescription:
      "Openland Links Ltd is a professional real estate company helping clients buy, sell and invest in land and other properties across Kenya.",
    heroImage: "/assets/aboutphoto.jpg",
    storyEyebrow: "Our story",
    storyTitle: "Helping people move from interest to ownership.",
    storyText:
      "Our approach is simple: present opportunities clearly, help buyers understand the property and make the process more approachable. Our current office presence is in Kombani, Kwale.",
    quote: "“Your land. Your investment. Your future.”",
    mission:
      "Connect buyers with practical property opportunities while providing professional and transparent guidance.",
    vision:
      "Become a trusted property partner for people building homes, businesses and long-term wealth through land.",
    promise:
      "Listen first, communicate clearly and support clients through the steps required to pursue ownership.",
    bannerTitle: "Let's find land that fits your future.",
    bannerEyebrow: "Ready to start?",
    stats: [
      { label: "Verified Plots & Parcels", value: "100%" },
      { label: "Title Deed Ready", value: "Guaranteed" },
      { label: "Local Coastal Expertise", value: "Kombani / Kwale" },
      { label: "Dedicated Support", value: "7 Days/Wk" }
    ]
  },
  services: [
    {
      id: "s1",
      title: "Land & Property Sales",
      description:
        "Verified land parcels for residential, commercial, agricultural and mixed-use development with confirmed title deeds.",
      badge: "Core Service",
      iconName: "Landmark"
    },
    {
      id: "s2",
      title: "Site Visits & Due Diligence",
      description:
        "Guided property tours and transparent documentation verification so you know exactly what you are purchasing.",
      badge: "On-the-ground",
      iconName: "Compass"
    },
    {
      id: "s3",
      title: "Title Deed & Conveyancing Support",
      description:
        "Step-by-step assistance through the legal ownership transfer process, land searches, and official stamp duty clearances.",
      badge: "Guidance",
      iconName: "FileCheck"
    },
    {
      id: "s4",
      title: "Property Consultation",
      description:
        "Strategic advice on land subdivision, future capital appreciation, and best-use planning for buyers and investors.",
      badge: "Advisory",
      iconName: "Users"
    }
  ]
};

export const defaultProperties = [
  {
    id: "kwale-1-acre",
    slug: "prime-land-kwale",
    title: "Prime Land for Sale — Kwale",
    location: "Kwale County",
    county: "Kwale",
    area: "Kwale Central",
    price: "KSh 180,000 / acre",
    rawPrice: 180000,
    size: "1+ acre",
    type: "Land",
    tag: "Featured",
    status: "Available",
    featured: true,
    titleDeedStatus: "Ready Title Deed",
    titleDeedType: "Freehold",
    image: "/assets/16acres.jpg",
    gallery: [
      "/assets/16acres.jpg",
      "/assets/southcoast.jpg",
      "/assets/mainhero.jpg"
    ],
    description:
      "An opportunity to invest in well-positioned land in Kwale County, suitable for a home, farming, business or long-term investment. Situated in a peaceful, secure area with fertile soil and quick access to major roads.",
    features: [
      "Fertile, well-drained land",
      "Reliable road access",
      "Peaceful and secure environment",
      "Suitable for residential, commercial or agricultural use",
      "Ready title deed stated in the supplied property brief",
      "Water and electricity reachable nearby"
    ],
    googleMapsUrl: "https://maps.google.com/?q=Kwale+County+Kenya"
  },
  {
    id: "kombani-2-acre",
    slug: "2-acre-land-kombani",
    title: "Prime 2-Acre Land — Kombani",
    location: "Kombani, Kwale",
    county: "Kwale",
    area: "Kombani",
    price: "KSh 2,500,000",
    rawPrice: 2500000,
    size: "2 acres",
    type: "Land",
    tag: "Investment Pick",
    status: "Available",
    featured: true,
    titleDeedStatus: "Ready Title Deed",
    titleDeedType: "Freehold",
    image: "/assets/2acres2.5million.jpg",
    gallery: [
      "/assets/2acres2.5million.jpg",
      "/assets/houseforsale.jpg",
      "/assets/aboutphoto.jpg"
    ],
    description:
      "A rare 2-acre opportunity in a growing Kombani area, suited to residential development, commercial investment, farming or future subdivision. High growth corridor close to amenities and transport networks.",
    features: [
      "Flat, well-positioned parcel",
      "Accessible location near Kombani junction",
      "Residential or commercial potential",
      "Growing neighbourhood with rapid value appreciation",
      "Ready title deed stated in the supplied property brief",
      "Electricity and water access within connection reach"
    ],
    googleMapsUrl: "https://maps.google.com/?q=Kombani+Kwale+Kenya"
  }
];

export const defaultInquiries = [
  {
    id: "inq-101",
    name: "James Mwangi",
    phone: "0712 345 678",
    email: "james.mwangi@example.com",
    propertyTitle: "Prime Land for Sale — Kwale",
    propertySlug: "prime-land-kwale",
    message: "Interested in the 1-acre parcel in Kwale. Would like to arrange a site visit this coming Saturday.",
    status: "New",
    date: "2026-09-18T14:30:00.000Z",
    notes: "Customer called once, wants weekend site tour."
  },
  {
    id: "inq-102",
    name: "Amina Hassan",
    phone: "0723 987 654",
    email: "amina.h@example.com",
    propertyTitle: "Prime 2-Acre Land — Kombani",
    propertySlug: "2-acre-land-kombani",
    message: "Can this parcel be subdivided into smaller plots? Also please confirm title deed status.",
    status: "Contacted",
    date: "2026-09-15T09:15:00.000Z",
    notes: "Sent title deed brief via WhatsApp."
  }
];
