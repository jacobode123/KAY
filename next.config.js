/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cheerio is used only on the server (SEO analyzer). This avoids bundling issues.
  serverExternalPackages: ['cheerio'],
};

module.exports = nextConfig;
