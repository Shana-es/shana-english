// Central site config.

// Canonical production origin. Updated to the Vercel URL after first deploy so
// OG/canonical/sitemap always point at the stable production origin.
export const SITE_URL = "https://shana-english.vercel.app";

export const site = {
  name: "IELTS with Shamim",
  teacher: "Shamim Esfandiyar",
  instagram: "ielts_with_shamim",
  instagramUrl: "https://www.instagram.com/ielts_with_shamim/",
} as const;

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};
