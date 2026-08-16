/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Linting is run separately via `npm run lint`.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
