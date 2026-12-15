/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // pdf.js mencoba require("canvas") untuk Node. Di browser tidak dipakai.
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
