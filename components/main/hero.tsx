import { HeroContent } from "@/components/sub/hero-content";

// clip-x because the black hole is sized in vw, and vw counts the scrollbar:
// 100vw is a little wider than the viewport it actually sits in, so without
// this the page can be scrolled sideways by the width of the scrollbar.
export const Hero = () => {
  return (
    <div
      id="about-me"
      className="relative flex flex-col h-full w-full overflow-x-clip"
    >
      {/* Above the fold, so it still autoplays, but metadata rather than auto:
          `auto` had the browser pulling all 172KB of it while the page was
          still fetching what it needed to paint. `playsInline` is required or iOS Safari refuses to autoplay it
          inline and takes over the screen instead. */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="hero-blackhole -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      <HeroContent />
    </div>
  );
};
