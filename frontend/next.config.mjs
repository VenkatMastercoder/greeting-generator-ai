/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3000";

const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,

  // Proxy /api/* to the Express backend, so the browser never makes a
  // cross-origin request and the backend needs no CORS setup.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
