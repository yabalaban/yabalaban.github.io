/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // No basePath needed for user GitHub Pages site (yabalaban.github.io)
  basePath: ''
}

module.exports = nextConfig
