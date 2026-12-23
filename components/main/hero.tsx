import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  return (
    <div className="relative flex flex-col h-full w-full">
      {/* Above the fold, so this one stays eager - it is the first thing you
          see. `playsInline` is required or iOS Safari refuses to autoplay it
          inline and takes over the screen instead. */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="hero-blackhole -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      <HeroContent />
    </div>
  );
};
