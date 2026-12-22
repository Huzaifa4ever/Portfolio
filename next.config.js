/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first, WebP as the fallback. The source art here is PNG — several
    // megabytes of it — and these two formats are what turn that into tens of
    // kilobytes on the wire. Next picks per request from the Accept header.
    formats: ["image/avif", "image/webp"],
    // Optimised results are content-hashed by source, size and quality, so
    // they can be cached hard. The default is 60 seconds, which throws the
    // encode away and makes the server redo it constantly.
    minimumCacheTTL: 31536000,
  },

  // Drops console.* from the production bundle, keeping errors and warnings.
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

module.exports = nextConfig;
