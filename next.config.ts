import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: [
    "**.run.app",
    "**.google.com",
    "**.usercontent.goog",
    ...(process.env.NG_ALLOWED_HOSTS
      ? process.env.NG_ALLOWED_HOSTS.split(",").map((host) => host.trim()).filter(Boolean)
      : []),
  ],
};

export default nextConfig;
