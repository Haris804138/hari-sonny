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
  // The "/api-proxy/..." backend proxy used to live here as a rewrite. It now
  // lives in app/api-proxy/[...path]/route.ts, because a rewrite replays the
  // browser's headers verbatim and the forwarded `Origin` made the backend
  // answer with "403 Invalid CORS request". See that file for the details.
};

module.exports = nextConfig;





// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;