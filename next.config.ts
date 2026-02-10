import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Static export for GitHub Pages
  output: "export",
  // Base path for GitHub Pages (repo name)
  basePath: process.env.NODE_ENV === "production" ? "/anara-landing" : "",
  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },
  // Trailing slash for proper routing on GitHub Pages
  trailingSlash: true,
};

export default withNextIntl(nextConfig);
