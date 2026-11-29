/**
 * ─────────────────────────────────────────────────────────────
 *  PAVITRAAN FOUNDATION — SITE CONTENT
 *  Edit everything on the website from this one file.
 *  Anything in [SQUARE BRACKETS] is a placeholder — replace it.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Pavitraan Foundation",
  shortName: "Pavitraan",
  city: "Gorakhpur",
  state: "Uttar Pradesh",

  /** Your live domain, e.g. "https://pavitraanfoundation.org" (used for SEO / share previews) */
  url: "https://pavitraan-foundation.vercel.app",

  seo: {
    title: "Pavitraan Foundation | Helping People & Animals in Gorakhpur",
    description:
      "Pavitraan Foundation is a registered NGO in Gorakhpur, Uttar Pradesh, helping people in need and caring for stray animals — food, clothes, rescue, treatment and emergency help.",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Our Work", href: "#work" },
    { label: "Team", href: "#team" },
    { label: "Donate", href: "#donate" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Gorakhpur, Uttar Pradesh",
    headline: "Har zaroorat mein saath — insaan ho ya bezubaan",
    subtext:
      "We stand with anyone who needs help — families struggling to get by, and the animals on our streets who cannot ask for it.",
    /** Put an image in /public (e.g. /hero.jpg) and set its path here. Leave "" to show a placeholder. */
    image: "",
    imageAlt: "Pavitraan Foundation volunteers helping in Gorakhpur",
  },

  about: {
    title: "Why we started",
    paragraphs: [
      "Every day in and around Gorakhpur, we saw people who needed a little help — a meal, warm clothes, someone to stand by them in a difficult moment. And on the same streets, we saw animals who were hungry, hurt or sick, with no one to turn to and no voice to ask.",
      "We are three friends from Chauri Chaura who decided that seeing this was not enough. We started Pavitraan Foundation with one simple belief: anyone who needs help deserves it — insaan ho ya bezubaan. We do not choose who to help. If someone is in need and we can reach them, we try.",
      "We are a newly registered NGO and just getting started. Our work grows with every volunteer who gives their time and every person who donates. If you share this belief, we would be glad to have you with us.",
    ],
    highlights: [
      "Based in Chauri Chaura, Gorakhpur",
      "Help for people and animals alike",
      "Newly registered, run by local volunteers",
    ],
  },

  work: {
    title: "Our Work",
    intro: "Three simple ways we show up for those who need it.",
    items: [
      {
        icon: "people",
        title: "Helping People in Need",
        description:
          "Food, clothes and basic support for families and individuals going through hard times.",
      },
      {
        icon: "animals",
        title: "Animal Care",
        description:
          "Feeding, rescue and treatment of stray and injured animals — the bezubaan who cannot speak for themselves.",
      },
      {
        icon: "emergency",
        title: "Emergency Help",
        description:
          "Standing by anyone in urgent need, whenever a crisis strikes and help cannot wait.",
      },
    ] as const,
  },

  team: {
    title: "Our Team",
    intro: "Pavitraan Foundation was started by three friends from Gorakhpur.",
    members: [
      /** Put photos in /public/team and set e.g. photo: "/team/pawan.jpg". Leave "" to show initials. */
      { name: "Pawan Yadav", role: "President", photo: "" },
      { name: "Vikas Yadav", role: "Vice President", photo: "" },
      { name: "Sunil Prajapati", role: "Secretary", photo: "" },
    ],
  },

  donate: {
    title: "Donate",
    intro:
      "Every rupee goes towards food, care and help for people and animals in need. Scan the QR code with any UPI app.",
    /** Replace /public/upi-qr.png with your real UPI QR code image */
    qrImage: "/upi-qr.png",
    upiId: "6306175978m@pnb",
    payeeName: "Pavitraan Foundation",
    note: "After donating, please share the screenshot on WhatsApp so we can thank you.",
    whatsappMessage:
      "Namaste Pavitraan Foundation! I have just made a donation. Sharing the screenshot here.",
  },

  contact: {
    title: "Contact & Volunteer",
    intro:
      "Want to help, need help, or have a question? Reach out — or fill the form below to join as a volunteer.",
    phone: "+91 63061 75978",
    /** WhatsApp number with country code, digits only, e.g. "919876543210" */
    whatsappNumber: "916306175978",
    whatsappDisplay: "+91 63061 75978",
    email: "Pavitraanfoundation@gmail.com",
    address: "Ward No. 9, Jungle Rasoolpur No. 2, Nauwabari, Chauri Chaura, Gorakhpur, Uttar Pradesh 273203",
  },

  footer: {
    tagline: "Har zaroorat mein saath.",
    registration: "Registered NGO · Unique Registration No. AARCP5218PF20261",
    /** Set real profile URLs. Leave "" to hide an icon. */
    social: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
      x: "#",
    },
  },
};

export type WorkIcon = (typeof site.work.items)[number]["icon"];

/** Builds a wa.me link with a prefilled message */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Builds a upi://pay deep link (opens UPI apps on mobile) */
export function upiLink() {
  const { upiId, payeeName } = site.donate;
  return `upi://pay?pa=${upiId.trim()}&pn=${encodeURIComponent(payeeName)}&mc=8398&cu=INR`;
}
