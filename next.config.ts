import type { NextConfig } from "next";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "tdm-reservation", value: "1" },
];
const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // OneDrive can hold open .next/dev vendor chunks on Windows. Keep local development
  // artifacts separate when NEXT_DEV_DIST_DIR is provided.
  distDir: process.env.NEXT_DEV_DIST_DIR || ".next",
  turbopack: { root: __dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" }],
  },
  async redirects() {
    const portal = process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL || "https://portal.blackroid.com";
    const retiredServices = [
      "financial-operations",
      "technology-consulting",
      "strategy-and-advisory",
      "operations-and-performance",
      "systems-integration",
      "cloud-and-infrastructure",
      "technology-transformation",
      "ai-and-automation",
      "artificial-intelligence-and-data",
      "data-engineering-and-analytics",
      "custom-software-development",
      "engineering-and-implementation",
      "enterprise-technology-and-transformation",
      "healthcare-operations",
      "enterprise-engineering",
    ];
    return [
      { source: "/login", destination: portal, permanent: false },
      { source: "/industries", destination: "/services", permanent: true },
      { source: "/business-review", destination: "/contact", permanent: true },
      { source: "/get-started", destination: "/contact", permanent: true },
      { source: "/services/insurance-operations", destination: "/services/claims-administration", permanent: true },
      ...retiredServices.map((slug) => ({ source: "/services/" + slug, destination: "/services", permanent: true })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
export default nextConfig;
