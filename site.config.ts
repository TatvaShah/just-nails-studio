import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Just Nails Studio",
  tagline: "Bio gel nails, nail art and tooth gems in Toronto and Brampton.",
  category: "Bio gel nails and nail art",
  schemaType: "BeautySalon",
  area: "Toronto and Brampton, ON",
  siteUrl: "https://just-nails-studio-ca.vercel.app",

  theme: {
    preset: "salon-chic",
  },

  hero: {
    eyebrow: "Nails in Toronto and Brampton",
    headline: "Bio gel nails and nail art",
    subhead: "Just Nails Studio is a bio gel technician and nail artist serving Toronto and Brampton, also offering tooth gems, as listed in the bio. Posted sets include ombre, cat eye, animal prints and freestyle art. Send an Instagram message to book.",
    images: [
      { src: "/images/post-2.jpg", alt: "A pink long nail set with art from Just Nails Studio", width: 1080, height: 1440 },
      { src: "/images/post-4.jpg", alt: "A classic ombre almond nail set from Just Nails Studio", width: 1080, height: 1440 },
      { src: "/images/post-9.jpg", alt: "A pink nail set from Just Nails Studio", width: 1080, height: 1920 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Bio gel nails",
    "Nail art, cat eye and ombre sets",
    "Tooth gems",
    "Toronto and Brampton",
  ],

  about: {
    title: "Welcome to Just Nails Studio",
    body: [
      "Just Nails Studio is a bio gel technician and nail artist serving Toronto and Brampton. The bio also lists tooth gems. Recent posts include tortoise, cat eye, zebra and leopard print sets, a classic ombre set, a freestyle set and butter yellow ladybug nails.",
      "Booking is by Instagram message. The exact studio location is not posted, so ask when you message.",
    ],
    image: { src: "/images/post-2.jpg", alt: "A pink long nail set with art from Just Nails Studio", width: 1080, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Nail services",
    variant: "list",
    showPrices: false,
    priceNote: "Prices were not listed on Instagram. Send an Instagram message for details.",
    groups: [
      {
        title: "Services",
        items: [
          { name: "Bio gel nails", description: "Listed in the Instagram bio." },
          { name: "Nail art", description: "Posted sets include tortoise, purple cat eye, zebra and leopard prints, ombre and freestyle sets." },
          { name: "Tooth gems", description: "Listed in the Instagram bio." },
        ],
      },
    ],
    footnote: "Serving Toronto and Brampton. Send an Instagram message to book.",
  },

  gallery: {
    title: "Recent sets",
    items: [
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A pink long nail set with art from Just Nails Studio", caption: "A pink nail art set", href: "https://www.instagram.com/p/DfqLMprmBQq/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1440, alt: "A classic ombre almond nail set from Just Nails Studio", caption: "A classic ombre set", href: "https://www.instagram.com/p/DfRBGiZER2t/" },
      { src: "/images/post-7.jpg", width: 640, height: 640, alt: "A purple cat eye nail set from Just Nails Studio", caption: "Purple cat eye", href: "https://www.instagram.com/p/DeQYfolxUBO/" },
      { src: "/images/post-10.jpg", width: 1080, height: 1341, alt: "A floral pink nail set from Just Nails Studio", caption: "A vacation inspired set", href: "https://www.instagram.com/p/DbM-PAMOm0J/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1440, alt: "A nail set photographed in front of the Eiffel Tower from Just Nails Studio", caption: "A client set in Paris", href: "https://www.instagram.com/p/DZQUvkLRTnF/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1440, alt: "A butter yellow ladybug nail set from Just Nails Studio", caption: "Butter yellow ladybug nails", href: "https://www.instagram.com/p/DWRsB3DEeKn/" },
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A tortoise nail set from Just Nails Studio", caption: "A tortoise set", href: "https://www.instagram.com/reel/Df0UG1phTMb/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1920, alt: "A pink nail set from Just Nails Studio", caption: "A Pinterest board set", href: "https://www.instagram.com/reel/DbWJ_0pRRti/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "justnailsstudioo",
    embeds: ["https://www.instagram.com/reel/Df0UG1phTMb/", "https://www.instagram.com/p/DfqLMprmBQq/", "https://www.instagram.com/p/DfRBGiZER2t/"],
  },

  order: {
    label: "How to book",
    title: "Book by Instagram DM",
    intro: "Send an Instagram message to book. Just Nails Studio serves Toronto and Brampton.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Just Nails Studio! I would like to book.\nPreferred day and time:\nSet or design idea:",
    links: [
      { label: "Book by Instagram DM", href: "https://ig.me/m/justnailsstudioo" },
    ],
    note: "Serving Toronto and Brampton.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Send an Instagram message. The bio does not list a booking link." },
    { q: "Where do you work?", a: "The bio lists Toronto and Brampton. The exact studio location is not posted." },
    { q: "Do you offer tooth gems?", a: "Yes, the bio lists tooth gem technician." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/justnailsstudioo/" },
      { label: "TikTok", href: "https://www.tiktok.com/@justnailsstudioo" },
    ],
  },

  seo: {
    title: "Just Nails Studio | Bio gel nails in Toronto and Brampton",
    description: "Bio gel technician and nail artist serving Toronto and Brampton, with nail art and tooth gems. Book by Instagram DM.",
    keywords: ["Just Nails Studio", "Toronto bio gel nails", "Brampton nail artist", "tooth gems Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
