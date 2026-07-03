import type { NextConfig } from "next";

// Two build modes:
//  • default (Vercel / `next build`)   — server-optimised images, best quality.
//  • STATIC_EXPORT=1 (`next build`)     — emits a fully static `out/` folder that
//    can be dropped onto ANY static host (Netlify, GitHub Pages, cPanel, etc.).
//    Used to generate the drag-and-drop copy in the handoff package.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? { output: "export", images: { unoptimized: true } }
  : {};

export default nextConfig;
