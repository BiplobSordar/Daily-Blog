/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
   images: {
    domains: ["lh3.googleusercontent.com", "avatars.githubusercontent.com","images.unsplash.com","plus.unsplash.com", "images.unsplash.com"], // add your OAuth image domains
  },
};

export default nextConfig;
