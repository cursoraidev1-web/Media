/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/ui', '@repo/config'],
  images: {
    domains: ['localhost'],
  },
};

module.exports = nextConfig;
