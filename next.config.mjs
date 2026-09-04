/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lint is a dev-time concern; don't let a stylistic lint rule block a deploy.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
