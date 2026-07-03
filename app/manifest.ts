import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IELTS with Shamim — English & IELTS Coaching",
    short_name: site.name,
    description:
      "English and IELTS coaching by Shamim Esfandiyar — bilingual lessons in English and Persian.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e1b2b",
    theme_color: "#0e1b2b",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
  };
}

export const dynamic = "force-static";
