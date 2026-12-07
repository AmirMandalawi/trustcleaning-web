// All editable site content lives here, so pages stay free of copy.

export const business = {
  name: "Trust Cleaning",
  phone: "FILL HERE",
  phoneDisplay: "FILL HERE",
  area: "Wellington, New Zealand",
  clients: ["Taylor Property Plus", "Wolfbrook", "Harcourts"],
  founded: 2023,
  homesCleaned: "500+",
  // Link to your Google Business reviews (Google Maps > your listing > Share).
  googleReviewsUrl: "FILL HERE",
  // Shown until the live Google rating is set up (see .env.example), or if it fails.
  // Use your real numbers from Google, e.g. { rating: 4.9, count: 37 }. Leave null to hide the score.
  googleRating: { rating: null, count: null },
};

export const nav = [
  { to: "/homeowners", label: "Homeowners" },
  { to: "/property-managers", label: "Property Managers" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/faq", label: "FAQ" },
];

export const trustBadges = [
  { title: "Same team", text: "every visit, not a stranger" },
  { title: "Clear quotes", text: "upfront, before we start" },
  { title: "Same-day", text: "turnover availability" },
];

export const audiences = [
  {
    to: "/homeowners",
    eyebrow: "For your home",
    title: "I'm a homeowner",
  },
  {
    to: "/property-managers",
    eyebrow: "For your portfolio",
    title: "I'm a property manager",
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

export const steps = [
  { title: "Request", text: "Tell us about your place and what you need." },
  { title: "Schedule", text: "We confirm your booking and send reminders." },
  { title: "Delivered", text: "Your regular team cleans. You enjoy the result." },
];

// Home page SEO section. Written around the phrases people search for
// ("cleaners Wellington", "end of tenancy cleaning Wellington", etc.).
// Keep it natural: stuffing keywords hurts rankings rather than helping.
export const seo = {
  heading: "Professional cleaners in Wellington",
  intro: [
    "Trust Cleaning is a Wellington cleaning company looking after homes, rental properties and holiday lets across the region. Whether you need a regular house cleaner, a one-off deep clean or a fast end-of-tenancy turnover, you get the same reliable team, a clear quote upfront and a clean done properly the first time.",
    "We work with homeowners who want their weekends back and with property managers who need cleans that pass inspection, so every job is booked, confirmed and delivered without the back and forth.",
  ],
  services: [
    {
      title: "House cleaning in Wellington",
      text: "Regular weekly, fortnightly or monthly home cleaning by the same cleaners each visit: kitchens, bathrooms, floors, dusting and the details that make a house feel looked after.",
    },
    {
      title: "Deep cleaning",
      text: "A top-to-bottom deep clean for homes that need a reset: inside appliances, skirting boards, cupboards, fixtures and built-up grime in kitchens and bathrooms.",
    },
    {
      title: "End-of-tenancy and bond cleaning",
      text: "Move-out and bond-back cleans done to a property inspection standard, so tenants get their bond back and landlords get a property ready for the next tenancy.",
    },
    {
      title: "Airbnb and holiday rental cleaning",
      text: "Short-term rental turnovers and changeovers between guests, with same-day availability to keep your Airbnb or holiday home ready to book.",
    },
    {
      title: "Property management cleaning",
      text: "Scheduled portfolio cleaning, move-in and move-out turnovers and inspection-ready cleans for Wellington property managers, with one point of contact for every property.",
    },
    {
      title: "Common-area cleaning contracts",
      text: "Ongoing cleaning contracts for shared spaces in apartment buildings and multi-unit properties: entrances, stairwells, hallways and shared facilities kept consistently clean.",
    },
  ],
};

// Replace with the real testimonials from the current site.
export const testimonials = [
  { quote: "Booked in a turnover clean and she just showed up and got it done — no back and forth, no chasing. Made the whole thing easy.", name: "James", role: "Property manager" },
  { quote: "The place looked absolutely amazing when we walked in — thank you! We'll definitely be sending more work your way.", name: "Jontey", role: "Homeowner" },
  { quote: "There's nothing better than coming home to a beautifully clean house. Thank you so much!", name: "Adriana", role: "Homeowner" },
  { quote: "Thanks again for another great cleaning job — always reliable, always thorough.", name: "Jeannie", role: "Homeowner" },
];

// Replace the answers with the real wording.
export const faqs = [
  { q: "What if something isn't right after a clean?", a: "Your answer on re-cleans." },
  { q: "How fast can you turn a property around?", a: "Your answer on turnaround times." },
  { q: "Will I get the same cleaner each time?", a: "Your answer on cleaner continuity." },
  { q: "Can you handle a large portfolio?", a: "Your answer on capacity." },
  { q: "Where do you work?", a: "Wellington. Add suburbs here." },
];
