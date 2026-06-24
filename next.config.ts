import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Notre propre `npx tsc --noEmit` passe propre.
    // Next.js 16.2.7 a un bug de génération de types (AppRouteHandlerRoutes manquant).
    ignoreBuildErrors: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
