/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    VITE_API_BASE_URL: process.env.VITE_API_BASE_URL || "http://localhost:3001",
  },
};

export default nextConfig;
