export const properties = [
  {
    id: "kwale-1-acre",
    slug: "prime-land-kwale",
    title: "Prime Land for Sale — Kwale",
    location: "Kwale County",
    price: "KSh 180,000 / acre",
    size: "1+ acre",
    image: "/assets/16acres.jpg",
    type: "Land",
    tag: "Featured",
    description:
      "An opportunity to invest in well-positioned land in Kwale County, suitable for a home, farming, business or long-term investment.",
    features: [
      "Fertile, well-drained land",
      "Reliable road access",
      "Peaceful and secure environment",
      "Suitable for residential, commercial or agricultural use",
      "Ready title deed stated in the supplied property brief"
    ]
  },
  {
    id: "kombani-2-acre",
    slug: "2-acre-land-kombani",
    title: "Prime 2-Acre Land — Kombani",
    location: "Kombani, Kwale",
    price: "KSh 2,500,000",
    size: "2 acres",
    image: "/assets/2acres2.5million.jpg",
    type: "Land",
    tag: "Investment Pick",
    description:
      "A rare 2-acre opportunity in a growing Kombani area, suited to residential development, commercial investment, farming or future subdivision.",
    features: [
      "Flat, well-positioned parcel",
      "Accessible location",
      "Residential or commercial potential",
      "Growing neighbourhood",
      "Ready title deed stated in the supplied property brief"
    ]
  }
];

export const getProperty = (slug) =>
  properties.find((property) => property.slug === slug);
