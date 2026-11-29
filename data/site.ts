/**
 * ─────────────────────────────────────────────────────────────
 *  PAVITRAAN FOUNDATION — STATIC SITE CONTENT
 *
 *  Contact details, UPI, registration numbers and the About text are
 *  edited in the Admin → Settings page once the database is set up.
 *  The values in `defaultSettings` below are only used until then.
 * ─────────────────────────────────────────────────────────────
 */
import type { Settings } from "@/lib/types";

export const site = {
  name: "Pavitraan Foundation",
  shortName: "Pavitraan",
  city: "Gorakhpur",
  state: "Uttar Pradesh",

  /** Your live domain (used for SEO, share previews and QR codes on ID cards) */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pavitraan-foundation.vercel.app",

  seo: {
    title: "Pavitraan Foundation | Helping People & Animals in Gorakhpur",
    description:
      "Pavitraan Foundation is a registered NGO in Chauri Chaura, Gorakhpur, Uttar Pradesh, helping people in need and caring for stray animals — food, clothes, rescue, treatment and emergency help.",
  },

  nav: [
    { label: "About", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Events & News", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Documents", href: "/documents" },
    { label: "Join Us", href: "/apply" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    eyebrow: "Chauri Chaura, Gorakhpur",
    headline: "Har zaroorat mein saath — insaan ho ya bezubaan",
    subtext:
      "We stand with anyone who needs help — families struggling to get by, and the animals on our streets who cannot ask for it.",
    /** Put an image in /public (e.g. /hero.jpg) and set its path here. Leave "" to show the designed graphic. */
    /** Muted looping video shown instead of the image (leave "" to use the image) */
    video: "/videos/hero.mp4",
    videoPoster: "/videos/hero-poster.jpg",
    /** Wide (landscape) cut of the same video for desktop backgrounds */
    videoWide: "/videos/hero-wide.mp4",
    videoWidePoster: "/videos/hero-wide-poster.jpg",
    image: "/images/team-feeding-monkeys.jpg",
    imageAlt: "Pavitraan Foundation team feeding bananas to monkeys by a forest road",
    videoLabel: "Video: the Pavitraan Foundation team feeding bananas to monkeys by a forest road",
  },

  aboutImage: "/images/team-feeding-cows.jpg",
  aboutImageAlt: "Pavitraan Foundation team feeding cows along a forest path",

  aboutHighlights: [
    "Based in Chauri Chaura, Gorakhpur",
    "Help for people and animals alike",
    "Newly registered, run by local volunteers",
  ],

  work: [
    {
      icon: "people",
      image: "/images/work-meals.jpg",
      imageAlt: "Volunteers in gloves packing meal boxes",
      title: "Helping People in Need",
      description: "Food, clothes and basic support for families and individuals going through hard times.",
    },
    {
      icon: "animals",
      image: "/images/work-animals.jpg",
      imageAlt: "A hand feeding two street dogs",
      title: "Animal Care",
      description:
        "Feeding, rescue and treatment of stray and injured animals — the bezubaan who cannot speak for themselves.",
    },
    {
      icon: "emergency",
      image: "/images/work-relief.jpg",
      imageAlt: "Volunteers packing relief bags under a tent",
      title: "Emergency Help",
      description: "Standing by anyone in urgent need, whenever a crisis strikes and help cannot wait.",
    },
  ] as const,

  donateNote: "After donating, please share the screenshot on WhatsApp so we can thank you.",
  donateWhatsappMessage: "Namaste Pavitraan Foundation! I have just made a donation. Sharing the screenshot here.",
};

export type WorkIcon = (typeof site.work)[number]["icon"];

export const defaultSettings: Settings = {
  org_name: "Pavitraan Foundation",
  tagline: "Har zaroorat mein saath — insaan ho ya bezubaan.",
  short_about:
    "Pavitraan Foundation is a newly registered NGO in Chauri Chaura, Gorakhpur, helping people in need and caring for stray and injured animals.",
  about: [
    "Every day in and around Gorakhpur, we saw people who needed a little help — a meal, warm clothes, someone to stand by them in a difficult moment. And on the same streets, we saw animals who were hungry, hurt or sick, with no one to turn to and no voice to ask.",
    "We are three friends from Chauri Chaura who decided that seeing this was not enough. We started Pavitraan Foundation with one simple belief: anyone who needs help deserves it — insaan ho ya bezubaan. We do not choose who to help. If someone is in need and we can reach them, we try.",
    "We are a newly registered NGO and just getting started. Our work grows with every volunteer who gives their time and every person who donates. If you share this belief, we would be glad to have you with us.",
  ].join("\n\n"),
  phone: "+91 63061 75978",
  whatsapp: "916306175978",
  email: "Pavitraanfoundation@gmail.com",
  address: "Ward No. 9, Jungle Rasoolpur No. 2, Nauwabari, Chauri Chaura, Gorakhpur, Uttar Pradesh 273203",
  upi_id: "6306175978m@pnb",
  upi_qr_url: "/upi-qr.png",
  pan: "AARCP5218P",
  reg_number: "",
  urn_80g: "AARCP5218PF20261",
  approval_80g_date: "24-09-2026",
  approval_80g_validity: "TY 2026-27 to TY 2028-29",
  reg_12a: "",
  darpan: "",
  signatory_name: "Pawan Yadav",
  signatory_title: "President",
  established_year: "2026",
  receipt_note:
    "Pavitraan Foundation holds provisional approval u/s 354 of the Income-tax Act (Unique Registration No. AARCP5218PF20261, dated 24-09-2026, valid for TY 2026-27 to TY 2028-29). This donation may be eligible for deduction as per applicable law. Cash donations above ₹2,000 are not eligible for deduction.",
  show_80g: true,
  facebook: "",
  instagram: "",
  youtube: "",
  x: "",
};

/** Builds a wa.me link with a prefilled message */
export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** Builds a upi://pay deep link (opens UPI apps on mobile) */
export function upiLink(upiId: string, payeeName: string, amount?: number) {
  const am = amount ? `&am=${amount}` : "";
  return `upi://pay?pa=${upiId.trim()}&pn=${encodeURIComponent(payeeName)}&mc=8398&cu=INR${am}`;
}
