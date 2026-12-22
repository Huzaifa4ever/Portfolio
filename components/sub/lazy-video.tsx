"use client";

import { useInView } from "react-intersection-observer";

type LazyVideoProps = {
  src: string;
  type?: string;
  className?: string;
  /**
   * When to start fetching, as an IntersectionObserver rootMargin. The
   * default is negative on purpose: these sections are tall enough that their
   * top edge can clip the first screen by a few pixels while the content is
   * still an entire scroll away, which would pull the video into the initial
   * load for no one's benefit. Waiting until the section is meaningfully in
   * view is invisible on a decorative background and saves the download.
   */
  rootMargin?: string;
};

/**
 * A background video that does not exist until it is nearly on screen.
 *
 * The <source> is only rendered once the wrapper comes into view, so the
 * browser has nothing to fetch before then. Mounting the <video> with a src
 * and relying on `preload` does not work here: `preload="false"` is not a
 * valid value (the attribute takes "none" | "metadata" | "auto"), and an
 * invalid value is treated as "auto" — which is how two full-screen
 * background videos end up downloading during first paint while sitting
 * several screens below the fold.
 *
 * `triggerOnce` keeps it mounted afterwards, so scrolling back up does not
 * restart the download.
 */
export const LazyVideo = ({
  src,
  type = "video/webm",
  className,
  rootMargin = "-15% 0px",
}: LazyVideoProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin });

  return (
    <div ref={ref} className={className}>
      <video
        className="w-full h-auto"
        preload="none"
        playsInline
        loop
        muted
        autoPlay
      >
        {inView ? <source src={src} type={type} /> : null}
      </video>
    </div>
  );
};
