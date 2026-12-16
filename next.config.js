/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Netlify's image function for Next 13 no longer runs on its current runtimes
  images: process.env.NETLIFY
    ? { loader: "custom", loaderFile: "./netlify-image-loader.js" }
    : {},
}

module.exports = nextConfig
