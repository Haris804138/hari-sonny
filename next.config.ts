// Absolute URL of the Java (Spring Boot) backend. Kept in sync with lib/api.ts.
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://3.218.7.19:8080"
).replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: "",
        pathname: '/**',
      },
    ],
  },
  // Same-origin proxy to the backend. The browser calls "/api-proxy/..." on
  // localhost:3000 and Next forwards it server-side to the backend. This avoids
  // the CORS preflight (the backend rejects anonymous OPTIONS on secured routes
  // with 401, which surfaces as "Failed to fetch") and any http/https
  // mixed-content blocking. See lib/api.ts (CLIENT_PROXY_PREFIX).
  async rewrites() {
    return [
      {
        source: "/api-proxy/:path*",
        destination: `${API_BASE_URL}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;





// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;