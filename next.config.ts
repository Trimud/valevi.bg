import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: { position: "bottom-right" },
  // Two root layouts (bg, en) leave no single layout for a 404 page.
  experimental: { globalNotFound: true },
};

export default nextConfig;
