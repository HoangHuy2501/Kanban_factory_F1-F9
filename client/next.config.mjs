import { DASHBOARD_API_PATH } from "./src/lib/dashboardEndpoint.mjs";

const apiOrigin = (process.env.DASHBOARD_API_ORIGIN || "http://127.0.0.1:3001").replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: DASHBOARD_API_PATH, destination: `${apiOrigin}${DASHBOARD_API_PATH}` },
    ];
  },
};

export default nextConfig;
