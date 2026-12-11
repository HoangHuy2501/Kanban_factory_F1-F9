const apiOrigin = (process.env.DASHBOARD_API_ORIGIN || "http://127.0.0.1:3001").replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/api/dashboard", destination: `${apiOrigin}/api/dashboard` },
    ];
  },
};

export default nextConfig;
