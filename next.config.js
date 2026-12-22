/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first, WebP as the fallback. The source art here is PNG — several
    // megabytes of it — and these two formats are what turn that into tens of
    // kilobytes on the wire. Next picks per request from the Accept header.
    formats: ["image/avif", "image/webp"],
    // The default is 60 seconds, which throws every encode away and makes the
    // server redo the work constantly. A week is the compromise: long enough
    // that the optimiser is not the bottleneck, short enough that replacing a
    // file in public/ does not keep serving the old picture for a year.
    //
    // The cache key is the request path, not the file's contents, so swapping
    // an image for a different one at the SAME path still serves the stale
    // version until this expires. When you replace artwork, either give it a
    // new filename or clear `.next/cache/images` before rebuilding.
    minimumCacheTTL: 604800,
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
