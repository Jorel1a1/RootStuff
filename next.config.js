/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['firebasestorage.googleapis.com', 'storage.googleapis.com', 'rootsite.sgp1.cdn.digitaloceanspaces.com']
  }
}

module.exports = nextConfig
