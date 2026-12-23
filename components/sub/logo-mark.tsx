import { useId, type CSSProperties } from "react";

/**
 * The mark: three inclined shells around a lit core, on a graduated bezel.
 *
 * Inline SVG rather than an exported PNG, for three reasons: it animates, it
 * stays sharp at any size, and the whole thing is about a kilobyte - the flat
 * logo it replaces was thirteen.
 *
 * Depth is carried by draw order and contrast, not by a 3D library. Each ring
 * is split into its far half and its near half with the core painted between
 * them, so the rings genuinely pass behind the sphere; the far halves are
 * thinner and dimmer than the near ones, which is atmospheric perspective and
 * is what stops this reading as three flat hoops. Each near half is a banded
 * surface with a hairline specular down its centre.
 *
 * Every animation is a transform or an offset-distance, so the compositor
 * handles it without waking the main thread, and all of it stops under
 * prefers-reduced-motion (see globals.css).
 */

type LogoMarkProps = {
  /** Rendered size in px. The geometry is a 64-unit square, so it scales freely. */
  size?: number;
  className?: string;
  style?: CSSProperties;
};

export const LogoMark = ({ size = 48, className, style }: LogoMarkProps) => {
  // The mark renders more than once per page (navbar and footer). SVG ids are
  // document-global, so with them hardcoded the second copy's gradients and
  // filters resolved to the first copy's - duplicate ids, and the two can
  // diverge the moment one is sized or animated differently. useId gives each
  // instance its own namespace and matches between server and client.
  const uid = useId().replace(/:/g, "");
  const ref = (n: string) => `hz-${n}-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role="img"
      aria-label="Huzaifa Abid"
    >
      <defs>
        <radialGradient id={ref("body")} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="14%" stopColor="#ede9fe" />
          <stop offset="40%" stopColor="#a78bfa" />
          <stop offset="72%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#2e0a5e" />
        </radialGradient>
        <radialGradient id={ref("halo")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".8" />
          <stop offset="55%" stopColor="#7c3aed" stopOpacity=".22" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ref("atmo")} x1=".2" y1="0" x2=".8" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity=".95" />
          <stop offset="45%" stopColor="#8b5cf6" stopOpacity=".25" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={ref("r1")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity=".08" />
              <stop offset="34%" stopColor="#67e8f9" stopOpacity=".9" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity=".08" />
            </linearGradient>
        <linearGradient id={ref("r2")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a5b4fc" stopOpacity=".08" />
              <stop offset="34%" stopColor="#a5b4fc" stopOpacity=".9" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#a5b4fc" stopOpacity=".08" />
            </linearGradient>
        <linearGradient id={ref("r3")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d8b4fe" stopOpacity=".08" />
              <stop offset="34%" stopColor="#d8b4fe" stopOpacity=".9" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#d8b4fe" stopOpacity=".08" />
            </linearGradient>
        <clipPath id={ref("core")}>
          <circle cx="32" cy="32" r="9" />
        </clipPath>
      </defs>

      <circle
        className="hz-halo"
        cx="32"
        cy="32"
        r="18.5"
        fill={`url(#${ref("halo")})`}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* instrument bezel */}
      <g className="hz-bezel">
          <line x1="59.60" y1="32.00" x2="62.40" y2="32.00" stroke="#a78bfa" strokeOpacity="0.52" strokeWidth="0.85" strokeLinecap="round" />
          <line x1="59.82" y1="39.45" x2="61.17" y2="39.82" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="56.94" y1="46.40" x2="58.15" y2="47.10" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="52.36" y1="52.36" x2="53.35" y2="53.35" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="46.40" y1="56.94" x2="47.10" y2="58.15" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="39.45" y1="59.82" x2="39.82" y2="61.17" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="32.00" y1="59.60" x2="32.00" y2="62.40" stroke="#a78bfa" strokeOpacity="0.52" strokeWidth="0.85" strokeLinecap="round" />
          <line x1="24.55" y1="59.82" x2="24.18" y2="61.17" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="17.60" y1="56.94" x2="16.90" y2="58.15" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="11.64" y1="52.36" x2="10.65" y2="53.35" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="7.06" y1="46.40" x2="5.85" y2="47.10" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="4.18" y1="39.45" x2="2.83" y2="39.82" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="4.40" y1="32.00" x2="1.60" y2="32.00" stroke="#a78bfa" strokeOpacity="0.52" strokeWidth="0.85" strokeLinecap="round" />
          <line x1="4.18" y1="24.55" x2="2.83" y2="24.18" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="7.06" y1="17.60" x2="5.85" y2="16.90" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="11.64" y1="11.64" x2="10.65" y2="10.65" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="17.60" y1="7.06" x2="16.90" y2="5.85" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="24.55" y1="4.18" x2="24.18" y2="2.83" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="32.00" y1="4.40" x2="32.00" y2="1.60" stroke="#a78bfa" strokeOpacity="0.52" strokeWidth="0.85" strokeLinecap="round" />
          <line x1="39.45" y1="4.18" x2="39.82" y2="2.83" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="46.40" y1="7.06" x2="47.10" y2="5.85" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="52.36" y1="11.64" x2="53.35" y2="10.65" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="56.94" y1="17.60" x2="58.15" y2="16.90" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
          <line x1="59.82" y1="24.55" x2="61.17" y2="24.18" stroke="#a78bfa" strokeOpacity="0.24" strokeWidth="0.6" strokeLinecap="round" />
      </g>

      {/* far halves - painted before the core, so the core occludes them */}
      <g transform="rotate(-18 32 32)">
            <path d="M 6.5,32 A 25.5,9.0 0 0 1 57.5,32" fill="none" stroke="#67e8f9"
                  strokeOpacity=".17" strokeWidth="1.5" strokeLinecap="round" />
          </g>
      <g transform="rotate(52 32 32)">
            <path d="M 10.0,32 A 22.0,6.5 0 0 1 54.0,32" fill="none" stroke="#a5b4fc"
                  strokeOpacity=".17" strokeWidth="1.5" strokeLinecap="round" />
          </g>
      <g transform="rotate(115 32 32)">
            <path d="M 5.0,32 A 27.0,11.0 0 0 1 59.0,32" fill="none" stroke="#d8b4fe"
                  strokeOpacity=".17" strokeWidth="1.5" strokeLinecap="round" />
          </g>

      {/* the core */}
      <g className="hz-breathe" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="32" cy="32" r="10.4" fill="none" stroke={`url(#${ref("atmo")})`} strokeWidth="1.5" opacity=".55" />
        <circle cx="32" cy="32" r="9" fill={`url(#${ref("body")})`} />
        <g clipPath={`url(#${ref("core")})`}>
          <ellipse cx="32" cy="26.5" rx="11" ry="2" fill="#ffffff" opacity=".07" />
          <ellipse cx="32" cy="33.5" rx="11" ry="1.4" fill="#ffffff" opacity=".05" />
          <ellipse cx="32" cy="38.5" rx="11" ry="2.4" fill="#2e0a5e" opacity=".3" />
        </g>
        <path d="M 24.4,36.6 A 9,9 0 0 0 38.4,38.1" fill="none" stroke="#c4b5fd"
              strokeOpacity=".8" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M 25.6,26.2 A 9,9 0 0 1 32.6,23.1" fill="none" stroke="#ffffff"
              strokeOpacity=".7" strokeWidth="1.1" strokeLinecap="round" />
        <ellipse cx="28.3" cy="27.6" rx="3" ry="2" fill="#ffffff" opacity=".62"
                 transform="rotate(-28 28.3 27.6)" />
        <ellipse cx="26.8" cy="30.1" rx="1" ry=".7" fill="#ffffff" opacity=".32"
                 transform="rotate(-28 26.8 30.1)" />
      </g>

      {/* near halves and their bodies - painted after, so they cross in front */}
      <g transform="rotate(-18 32 32)">
            <path d="M 57.5,32 A 25.5,9.0 0 0 1 6.5,32" fill="none" stroke={`url(#${ref("r1")})`}
                  strokeWidth="2.9" strokeLinecap="round" />
            <path d="M 57.5,32 A 25.5,9.0 0 0 1 6.5,32" fill="none" stroke="#ffffff"
                  strokeOpacity=".45" strokeWidth="0.7" strokeLinecap="round" />
          </g>
      <g transform="rotate(52 32 32)">
            <path d="M 54.0,32 A 22.0,6.5 0 0 1 10.0,32" fill="none" stroke={`url(#${ref("r2")})`}
                  strokeWidth="2.9" strokeLinecap="round" />
            <path d="M 54.0,32 A 22.0,6.5 0 0 1 10.0,32" fill="none" stroke="#ffffff"
                  strokeOpacity=".45" strokeWidth="0.7" strokeLinecap="round" />
          </g>
      <g transform="rotate(115 32 32)">
            <path d="M 59.0,32 A 27.0,11.0 0 0 1 5.0,32" fill="none" stroke={`url(#${ref("r3")})`}
                  strokeWidth="2.9" strokeLinecap="round" />
            <path d="M 59.0,32 A 27.0,11.0 0 0 1 5.0,32" fill="none" stroke="#ffffff"
                  strokeOpacity=".45" strokeWidth="0.7" strokeLinecap="round" />
          </g>

      <g transform="rotate(-18 32 32)">
            <g className="hz-spin" style={{ offsetPath: "path('M 6.5,32 a 25.5,9.0 0 1,0 51.0,0 a 25.5,9.0 0 1,0 -51.0,0')", animationDuration: "9.0s", animationDelay: "-0.270s" }}>
              <circle className="hz-depth" r="1.1" fill="#22d3ee" opacity="0.22"
                      style={{ animationDuration: "9.0s", animationDelay: "-0.270s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 6.5,32 a 25.5,9.0 0 1,0 51.0,0 a 25.5,9.0 0 1,0 -51.0,0')", animationDuration: "9.0s", animationDelay: "-0.180s" }}>
              <circle className="hz-depth" r="1.8" fill="#22d3ee" opacity="0.42"
                      style={{ animationDuration: "9.0s", animationDelay: "-0.180s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 6.5,32 a 25.5,9.0 0 1,0 51.0,0 a 25.5,9.0 0 1,0 -51.0,0')", animationDuration: "9.0s", animationDelay: "-0.090s" }}>
              <circle className="hz-depth" r="2.5" fill="#22d3ee" opacity="0.68"
                      style={{ animationDuration: "9.0s", animationDelay: "-0.090s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 6.5,32 a 25.5,9.0 0 1,0 51.0,0 a 25.5,9.0 0 1,0 -51.0,0')", animationDuration: "9.0s" }}>
              <g className="hz-depth" style={{ animationDuration: "9.0s" }}>
                <circle r="5.2" fill="#22d3ee" opacity=".24" />
                <circle r="3.3" fill="#ecfeff" />
                <circle r="1.9" fill="#ffffff" />
              </g>
            </g>
          </g>
      <g transform="rotate(52 32 32)">
            <g className="hz-spin" style={{ offsetPath: "path('M 10.0,32 a 22.0,6.5 0 1,0 44.0,0 a 22.0,6.5 0 1,0 -44.0,0')", animationDuration: "13.5s", animationDelay: "-0.405s" }}>
              <circle className="hz-depth" r="1.1" fill="#818cf8" opacity="0.22"
                      style={{ animationDuration: "13.5s", animationDelay: "-0.405s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 10.0,32 a 22.0,6.5 0 1,0 44.0,0 a 22.0,6.5 0 1,0 -44.0,0')", animationDuration: "13.5s", animationDelay: "-0.270s" }}>
              <circle className="hz-depth" r="1.8" fill="#818cf8" opacity="0.42"
                      style={{ animationDuration: "13.5s", animationDelay: "-0.270s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 10.0,32 a 22.0,6.5 0 1,0 44.0,0 a 22.0,6.5 0 1,0 -44.0,0')", animationDuration: "13.5s", animationDelay: "-0.135s" }}>
              <circle className="hz-depth" r="2.5" fill="#818cf8" opacity="0.68"
                      style={{ animationDuration: "13.5s", animationDelay: "-0.135s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 10.0,32 a 22.0,6.5 0 1,0 44.0,0 a 22.0,6.5 0 1,0 -44.0,0')", animationDuration: "13.5s" }}>
              <g className="hz-depth" style={{ animationDuration: "13.5s" }}>
                <circle r="5.2" fill="#818cf8" opacity=".24" />
                <circle r="3.3" fill="#ecfeff" />
                <circle r="1.9" fill="#ffffff" />
              </g>
            </g>
          </g>
      <g transform="rotate(115 32 32)">
            <g className="hz-spin" style={{ offsetPath: "path('M 5.0,32 a 27.0,11.0 0 1,0 54.0,0 a 27.0,11.0 0 1,0 -54.0,0')", animationDuration: "19.0s", animationDelay: "-0.570s" }}>
              <circle className="hz-depth" r="1.1" fill="#c084fc" opacity="0.22"
                      style={{ animationDuration: "19.0s", animationDelay: "-0.570s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 5.0,32 a 27.0,11.0 0 1,0 54.0,0 a 27.0,11.0 0 1,0 -54.0,0')", animationDuration: "19.0s", animationDelay: "-0.380s" }}>
              <circle className="hz-depth" r="1.8" fill="#c084fc" opacity="0.42"
                      style={{ animationDuration: "19.0s", animationDelay: "-0.380s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 5.0,32 a 27.0,11.0 0 1,0 54.0,0 a 27.0,11.0 0 1,0 -54.0,0')", animationDuration: "19.0s", animationDelay: "-0.190s" }}>
              <circle className="hz-depth" r="2.5" fill="#c084fc" opacity="0.68"
                      style={{ animationDuration: "19.0s", animationDelay: "-0.190s" }} />
            </g>
            <g className="hz-spin" style={{ offsetPath: "path('M 5.0,32 a 27.0,11.0 0 1,0 54.0,0 a 27.0,11.0 0 1,0 -54.0,0')", animationDuration: "19.0s" }}>
              <g className="hz-depth" style={{ animationDuration: "19.0s" }}>
                <circle r="5.2" fill="#c084fc" opacity=".24" />
                <circle r="3.3" fill="#ecfeff" />
                <circle r="1.9" fill="#ffffff" />
              </g>
            </g>
          </g>
    </svg>
  );
};
