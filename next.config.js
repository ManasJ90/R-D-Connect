/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.KSSEM_PREVIEW ? '.next-preview' : '.next',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

module.exports = nextConfig;
