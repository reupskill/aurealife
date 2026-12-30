import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The paid early place shows on previews and local builds only. Don't open it on the live site until the
  // refund terms, the payment account and the first start month are settled.
  env: { NEXT_PUBLIC_EARLY_PLACE: process.env.VERCEL_ENV === "production" ? "" : "on" },
  cacheComponents: true,
  // Fonts and pictures that the report PDF reads from disk.
  outputFileTracingIncludes: { "/api/report": ["./src/assets/report/**/*"] },
  // PostHog analytics goes through our own domain (EU region) so ad blockers don't drop it.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://eu-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://eu-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://eu.i.posthog.com/:path*" },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
