/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.motor1.com', 'www.autocosmos.com', 'acnews.blob.core.windows.net'],
  },
}

module.exports = nextConfig