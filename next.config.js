/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  pageExtensions: ['ts', 'tsx'],
   images: {
    domains: ["res.cloudinary.com"], 
  },
};

export default nextConfig;
