// All editable site content lives here, so pages stay free of copy.

export const business = {
  name: "Trust Cleaning",
  phone: "020 418 04987",
  area: "Wellington, New Zealand",
  clients: ["Taylor Property Plus", "Wolfbrook", "Harcourts"],
  founded: 2023,
  homesCleaned: "500+",
  // Link to your Google Business reviews (Google Maps > your listing > Share).
  googleReviewsUrl: "https://maps.app.goo.gl/Ms11vvHBmXctmPLF7",
  // Your score on Google. Update by hand when it changes (checked 9 December 2026).
  googleRating: { rating: 5.0, count: 8 },
};

// Header "About us" dropdown. ("Our services" is built from seo.services below.)
export const aboutMenu = [
  { to: "/#about", label: "About us" },
  { to: "/how-it-works", label: "Our process" },
];

// Footer links.
export const footerNav = [
  { to: "/#about", label: "About us" },
  { to: "/services", label: "Our services" },
  { to: "/how-it-works", label: "Our process" },
  { to: "/homeowners", label: "Homeowners" },
  { to: "/property-managers", label: "Property managers" },
  { to: "/#faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

// About us section on the home page (below "Professional Cleaners in Wellington").
// Edit freely: this is a starting draft built from the facts above.
export const about = {
  title: "About us",
  subtitle: "Wellington Cleaners",
  meta: ["Est. 2023 — Wellington", "500+ homes cleaned"],
  tagline: "Done properly, the first time.",
  // Shown beside the heading, with a line on its left.
  intro:
    "Trust Cleaning started in Wellington in 2023 with a simple idea: cleaning should be one less thing to think about. Since then we have looked after more than 500 homes for local families, landlords and property managers.",
  // Two columns of text. The first paragraph is shown in bold.
  columns: [
    [
      "Trust Cleaning is a Wellington cleaning company for homes, rentals and holiday lets, trusted by people who want the job done properly without having to check up on it.",
      "What sets us apart is consistency. You get the same team each visit, so they know your home, your preferences and the details that matter to you.",
    ],
    [
      "You get a clear price before we start, reminders before every visit and one point of contact from the first quote to the final walkthrough.",
      "It is why property managers like Taylor Property Plus, Wolfbrook and Harcourts trust us with their portfolios. Tell us what you need and we will put a quote in writing.",
    ],
  ],
  cta: { label: "Learn more", to: "/how-it-works" },
  // Put a team photo in /public (e.g. public/team.jpg) and set photo: "/team.jpg".
  // Until then the logo is shown in its place.
  photo: null,
  photoCaption: "Trust Cleaning — Wellington",
};

export const trustBadges = [
  { title: "Same team", text: "every visit, not a stranger" },
  { title: "Clear quotes", text: "upfront, before we start" },
  { title: "Same-day", text: "turnover availability" },
];

export const audiences = [
  {
    to: "/contact",
    title: "Get free a quote",
  },
  {
    href: `tel:${business.phone}`,
    title: "Call us",
  },
];

export const homeownerBenefits = [
  { icon: "👥", title: "The same team", text: "You get to know your cleaners and they get to know your home." },
  { icon: "⏰", title: "Reliable attendance", text: "We turn up when we say we will, with reminders beforehand." },
  { icon: "🧾", title: "No surprise pricing", text: "You'll know the price before we start." },
];

export const homeownerServices = [
  { title: "Regular cleans", text: "Weekly, fortnightly or monthly." },
  { title: "Deep cleans", text: "Including bond-back cleans for tenancy inspections." },
  { title: "Short-term rental turnarounds", text: "Recurring changeovers for holiday lets." },
];

export const managerBenefits = [
  { title: "Fast turnaround", text: "Same-day turnover availability between tenancies." },
  { title: "Inspection standards", text: "Cleans done to pass the inspection first time." },
  { title: "Single point of contact", text: "One person who knows your properties." },
  { title: "Clear communication", text: "Updates when you need them, not when you have to ask." },
];

export const managerServices = [
  "Common-area contracts",
  "Scheduled portfolio cleaning",
  "Move-in / move-out and end-of-tenancy turnovers",
];

// "Our process" page (/how-it-works): the four steps, shown as a chart and then described in full.
export const processSteps = [
  {
    title: "Get in touch",
    short: "Call, message or fill in the quick form",
    text: "Give us a call, send a message or fill in the quick form below. Tell us a little about your place and we'll get back to you within a few hours. No pressure and no obligation.",
    icon: "phone",
  },
  {
    title: "Tell us what you need",
    short: "Explain your needs and choose your services",
    text: "Walk us through the job: a regular home clean, a one-off deep clean, an end-of-tenancy clean or something else. We'll help you choose the right service and note anything you'd like extra attention on.",
    icon: "chat",
  },
  {
    title: "Photos or inspection",
    short: "Send us photos, or we come and take a look",
    text: "Snap a few photos of the rooms and send them through. It's the quickest way to a price. Rather we see it in person? We'll arrange a time that suits you to come round and take a look.",
    icon: "camera",
    options: ["Send photos", "We inspect"],
  },
  {
    title: "Get your quote and book",
    short: "A clear price, then pick your date",
    text: "You'll get a clear, upfront quote with no surprises. Happy with it? Choose a date that suits you and we'll lock it in, with a reminder before we arrive.",
    icon: "calendar",
  },
];

// Work guarantee, shown on the "Our process" page.
export const guarantee = {
  title: "Our 24-hour work guarantee",
  text: "If you're not happy with how a spot was cleaned, get in touch within 24 hours and we'll come back and get it done, free of charge.",
};

// Home page SEO section. Written around the phrases people search for
// ("cleaners Wellington", "end of tenancy cleaning Wellington", etc.).
// Keep it natural: stuffing keywords hurts rankings rather than helping.
export const seo = {
  heading: "Professional Cleaners in Wellington",
  intro: [
    "Trust Cleaning is a Wellington cleaning company looking after homes, rental properties and holiday lets across the region. Whether you need a regular house cleaner, a one-off deep clean or a fast end-of-tenancy turnover, you get the same reliable team, a clear quote upfront and a clean done properly the first time.",
    "We work with homeowners who want their weekends back and with property managers who need cleans that pass inspection, so every job is booked, confirmed and delivered without the back and forth.",
  ],
  // Each service gets its own page at /services/<slug>, listed in the "Our services" menu in the header.
  // "included" and "idealFor" are a starting draft: check they match what you actually offer.
  services: [
    {
      slug: "house-cleaning",
      title: "House cleaning in Wellington",
      text: "Regular weekly, fortnightly or monthly home cleaning by the same cleaners each visit: kitchens, bathrooms, floors, dusting and the details that make a house feel looked after.",
      // Service page (/services/house-cleaning)
      intro: "Regular cleaning on a schedule that suits you, by the same cleaners each visit, so your home is looked after the same way every time.",
      included: [
        "Kitchen benches, splashbacks, sink and appliance fronts",
        "Bathrooms and toilets cleaned and sanitised",
        "Floors vacuumed and mopped throughout",
        "Dusting of surfaces, shelves and skirting boards",
        "Mirrors and glass spot-cleaned",
        "Weekly, fortnightly or monthly visits",
      ],
      idealFor: [
        "Busy households and families",
        "Homeowners who want their weekends back",
        "Anyone who wants the same cleaner every visit",
      ],
    },
    {
      slug: "deep-cleaning",
      title: "Deep cleaning",
      text: "A top-to-bottom deep clean for homes that need a reset: inside appliances, skirting boards, cupboards, fixtures and built-up grime in kitchens and bathrooms.",
      // Service page (/services/deep-cleaning)
      intro: "A one-off, top-to-bottom clean for homes that need a proper reset, reaching the places a regular clean does not.",
      included: [
        "Inside the oven, fridge and microwave",
        "Cupboards and drawers inside and out",
        "Skirting boards, door frames and light switches",
        "Built-up grime and soap scum in kitchens and bathrooms",
        "Fixtures, fittings and hard-to-reach spots",
        "Everything in a regular clean as well",
      ],
      idealFor: [
        "Spring cleans and seasonal resets",
        "Homes that have not been professionally cleaned in a while",
        "Getting a home ready before starting regular cleans",
      ],
    },
    {
      slug: "end-of-tenancy",
      title: "End-of-tenancy and bond cleaning",
      text: "Move-out and bond-back cleans done to a property inspection standard, so tenants get their bond back and landlords get a property ready for the next tenancy.",
      // Service page (/services/end-of-tenancy)
      intro: "Move-out cleans done to a property inspection standard, so tenants get their bond back and the property is ready for the next tenancy.",
      included: [
        "Full kitchen clean, including the oven and inside cupboards",
        "Bathrooms descaled and sanitised",
        "Walls spot-cleaned, skirting boards and doors wiped",
        "Window sills and tracks",
        "Floors vacuumed and mopped throughout",
        "Cleaned to an inspection-ready standard",
      ],
      idealFor: [
        "Tenants moving out who want their bond back",
        "Landlords between tenancies",
        "Property managers who need fast turnovers",
      ],
    },
    {
      slug: "airbnb-holiday-rentals",
      title: "Airbnb and holiday rental cleaning",
      text: "Short-term rental turnovers and changeovers between guests, with same-day availability to keep your Airbnb or holiday home ready to book.",
      // Service page (/services/airbnb-holiday-rentals)
      intro: "Fast, reliable turnovers between guests, with same-day availability to keep your listing ready to book.",
      included: [
        "Full clean between every guest",
        "Beds made and linen changed",
        "Kitchen and bathrooms reset for the next stay",
        "Rubbish removed",
        "Any damage or issues reported back to you",
        "Same-day turnover availability",
      ],
      idealFor: [
        "Airbnb hosts",
        "Holiday home owners",
        "Short-stay property managers",
      ],
    },
    {
      slug: "property-management",
      title: "Property management cleaning",
      text: "Scheduled portfolio cleaning, move-in and move-out turnovers and inspection-ready cleans for Wellington property managers, with one point of contact for every property.",
      // Service page (/services/property-management)
      intro: "Scheduled and one-off cleaning across your portfolio, with one point of contact for every property and every booking confirmed.",
      included: [
        "Move-in and move-out turnovers",
        "Scheduled cleans across your portfolio",
        "Inspection-ready cleans",
        "One point of contact for every property",
        "Booking confirmations and reminders",
        "Same-day turnover availability",
      ],
      idealFor: [
        "Property management companies",
        "Landlords with several properties",
        "Real estate agencies",
      ],
    },
    {
      slug: "common-area-contracts",
      title: "Common-area cleaning contracts",
      text: "Ongoing cleaning contracts for shared spaces in apartment buildings and multi-unit properties: entrances, stairwells, hallways and shared facilities kept consistently clean.",
      // Service page (/services/common-area-contracts)
      intro: "Ongoing cleaning contracts that keep shared spaces in apartment buildings and multi-unit properties consistently clean.",
      included: [
        "Entrances and lobbies",
        "Stairwells and hallways",
        "Shared bathrooms, kitchens and laundries",
        "Rubbish and recycling areas",
        "Glass doors and mirrors",
        "Regular scheduled visits on contract",
      ],
      idealFor: [
        "Body corporates",
        "Apartment buildings",
        "Multi-unit properties",
      ],
    },
  ],
};

// 5-star Google reviews, copied from the Google listing on 9 December 2026.
// To add one: copy the name, text and month from Google (put \n\n between paragraphs), and save the reviewer's photo in
// public/reviews/ (leave photo: null to show their initials instead).
export const googleReviews = [
  {
    name: "Abdallah Khaled",
    photo: "/reviews/abdallah-khaled.png",
    date: "November 2026",
    text: "The team at Trust Clean have been amazing help clean and maintain our home. Highly recommend to anyone looking for a professional cleaning crew",
  },
  {
    name: "Amir Raza",
    photo: "/reviews/amir-raza.png",
    date: "November 2026",
    text: "These guys are true professionals! Excellent quality of work, very clean and tidy, and such friendly, respectful behaviour. They did an amazing job, and I couldn’t be happier with the service. Highly recommended!",
  },
  {
    name: "Sam Shea",
    photo: "/reviews/sam-shea.png",
    date: "November 2026",
    text: "Good communication punctual gets the job done",
  },
  {
    name: "Hassan Faili",
    photo: "/reviews/hassan-faili.png",
    date: "October 2026",
    text: "I honestly can’t believe the transformation! Trust Cleaning did an absolutely amazing job — the results were beyond my expectations and truly felt like a miracle.\n\nThey were professional, reliable, incredibly thorough, and paid attention to every little detail. You can immediately see the difference in the quality of their work.",
  },
];

// "Our work" section on the home page. Put the photos in public/work/ and set the paths,
// e.g. "/work/kitchen-before.jpg". Leave a photo as null to show an empty slot.
// workCompare: the one before/after pair, shown large with a slider.
export const workCompare = { title: "Oven deep clean", place: null, before: "/work/oven-deep-clean-before.jpg", after: "/work/oven-deep-clean-after.jpg",
  // The two oven photos were taken from different distances: zoom the after photo so the oven lines up.
  afterAlign: { scale: 1.2, origin: "56% 87%" },
};
// workGallery: finished jobs (after photos). Add or remove lines freely.
export const workGallery = [
  { src: "/work/end-of-tenancy-bathroom.jpg", caption: "End-of-tenancy bathroom" },
  { src: "/work/end-of-tenancy-lounge.jpg", caption: "End-of-tenancy lounge" },
  { src: "/work/shower-deep-clean.jpg", caption: "Shower deep clean" },
  { src: "/work/weekly-cleaning.jpg", caption: "Weekly cleaning" },
];

// Partner companies shown in the "Our partners" section on the home page.
// Logos live in public/partners/.
export const partners = [
  { name: "Taylor Property Plus", logo: "/partners/taylor-property-plus.jpg", url: "https://property-plus.co.nz/" },
  { name: "Wolfbrook", logo: "/partners/wolfbrook.svg", url: "https://www.wolfbrook.co.nz/" },
  { name: "Harcourts", logo: "/partners/harcourts.svg", url: "https://www.harcourts.co.nz/" },
];

// Testimonials from clients, shown in a small section under the Google reviews.
// Replace with the real testimonials from the current site.
export const testimonials = [
  { quote: "Booked in a turnover clean and she just showed up and got it done — no back and forth, no chasing. Made the whole thing easy.", name: "James", role: "Property manager" },
  { quote: "The place looked absolutely amazing when we walked in — thank you! We'll definitely be sending more work your way.", name: "Jontey", role: "Homeowner" },
  { quote: "There's nothing better than coming home to a beautifully clean house. Thank you so much!", name: "Adriana", role: "Homeowner" },
  { quote: "Thanks again for another great cleaning job — always reliable, always thorough.", name: "Jeannie", role: "Homeowner" },
];

//faqs section on the home page, under "Frequently asked questions".
export const faqs = [
  { q: "What if something isn't right after a clean?", a: "Let us know within 24 hours and we'll come back and re-clean the affected areas at no extra cost. Just send us a photo or a quick note, and we'll book a time that suits you, usually within a business day." },
  { q: "How fast can you turn a property around?", a: "For most properties, a standard turnaround clean is done within a day or two, between check-out and check-in. Larger homes or end-of-tenancy cleans may take a full day. If you need us urgently, get in touch and we'll do our best to fit you in, often with 24 hours notice." },
  { q: "Will I get the same cleaner each time?", a: "Yes, wherever we can. We assign a regular cleaner or small team to each client so they get to know your property and how you like it done. If your usual cleaner is away, a trained team member steps in using the same checklist, so the standard stays the same." },
  { q: "Can you handle a large portfolio?", a: "Yes. We work with property managers, Airbnb hosts and landlords who manage multiple properties. You'll get one point of contact, consistent checklists across every property, and simple scheduling, so you're not chasing multiple cleaners." },
  { q: "What areas in Wellington do you cover?", a: "We cover Wellington city and surrounding suburbs and wider region. Outside these areas? Get in touch and we'll let you know if we can help." },
];
