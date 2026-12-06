import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain static files (GitHub Pages); NEXT_PUBLIC_BASE_PATH is the
// sub-folder the site is served from. Without them the site builds as a normal Next.js app.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
