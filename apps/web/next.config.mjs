/** @type {import('next').NextConfig} */
const nextConfig = {
  // packages/design-system and friends ship TS/TSX source directly (no
  // prebuild step) — Next must transpile them itself.
  transpilePackages: [
    '@acadaim/design-system',
    '@acadaim/types',
    '@acadaim/utils',
    '@acadaim/analytics',
    '@acadaim/auth',
    '@acadaim/db',
  ],
  reactStrictMode: true,
};

export default nextConfig;
