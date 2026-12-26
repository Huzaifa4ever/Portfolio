"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The starfield.
 *
 * This used to be Three.js, react-three-fiber, drei and maath - a complete
 * WebGL engine and its React bindings - shipped to every visitor in order to
 * draw 1,667 white dots. That was most of the JavaScript on the page, and it
 * had to download, parse and boot a renderer before a single star appeared.
 *
 * It is the same picture on a 2D canvas: the same count, the same sphere, the
 * same 45 degree tilt and the same drift rates, projected by hand. The maths
 * below is just the perspective camera that three was running - kept explicit
 * so the two can be compared rather than taken on trust.
 */

/** Matches the old Float32Array(5001) read as xyz triples. */
const COUNT = 1667;
/** random.inSphere(..., { radius: 1.2 }) */
const RADIUS = 1.2;
/** <Canvas camera={{ position: [0, 0, 1] }} /> */
const CAMERA_Z = 1;
/** three's PerspectiveCamera default. */
const FOV = 75;
/** <PointMaterial size={0.002} sizeAttenuation /> */
const SIZE = 0.002;
/** <group rotation={[0, 0, Math.PI / 4]}> */
const TILT = Math.PI / 4;
/** rotation.x -= delta / 10, rotation.y -= delta / 15 */
const RATE_X = 1 / 10;
const RATE_Y = 1 / 15;

/** Uniform inside the sphere, not on its surface: cube-root the radius. */
function makeStars() {
  const p = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    let x = 0, y = 0, z = 0, d = 2;
    while (d > 1 || d === 0) {
      x = Math.random() * 2 - 1;
      y = Math.random() * 2 - 1;
      z = Math.random() * 2 - 1;
      d = x * x + y * y + z * z;
    }
    const r = RADIUS * Math.cbrt(Math.random()) / Math.sqrt(d);
    p[i * 3] = x * r;
    p[i * 3 + 1] = y * r;
    p[i * 3 + 2] = z * r;
  }
  return p;
}

export const StarsCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // Stars are fixed behind the whole site, so without this they keep painting
  // at 60fps in a background tab for as long as the page is open.
  const [active, setActive] = useState(true);

  useEffect(() => {
    const sync = () => setActive(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const stars = makeStars();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, scale = 1;
    const resize = () => {
      // Dots this small gain nothing past 1.5x, and uncapped this renders at
      // 3x on a phone - the same cap the WebGL version used.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // The perspective divide, folded into one number: three projects y by
      // f and x by f/aspect, so both end up scaled by f * h / 2.
      scale = (h / 2) / Math.tan((FOV / 2) * (Math.PI / 180));
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rx = 0, ry = 0, last = 0, frame = 0;

    const draw = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      if (!still) {
        rx -= dt * RATE_X;
        ry -= dt * RATE_Y;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";

      const sx = Math.sin(rx), cx = Math.cos(rx);
      const sy = Math.sin(ry), cy = Math.cos(ry);
      const st = Math.sin(TILT), ct = Math.cos(TILT);
      const halfW = w / 2, halfH = h / 2;

      for (let i = 0; i < COUNT; i++) {
        const px = stars[i * 3], py = stars[i * 3 + 1], pz = stars[i * 3 + 2];

        // Ry, then Rx - three's default Euler order for this object.
        const ax = px * cy + pz * sy;
        const az = -px * sy + pz * cy;
        const ay = py * cx - az * sx;
        const bz = py * sx + az * cx;

        // Then the group's fixed 45 degree roll about z.
        const wx = ax * ct - ay * st;
        const wy = ax * st + ay * ct;

        // Camera sits at z = CAMERA_Z looking back down -z.
        const depth = CAMERA_Z - bz;
        if (depth <= 0.02) continue;

        const k = scale / depth;
        const x = halfW + wx * k;
        const y = halfH - wy * k;
        if (x < -2 || x > w + 2 || y < -2 || y > h + 2) continue;

        // sizeAttenuation: nearer stars are larger. Below a pixel the dot is
        // drawn at one pixel and faded instead, which is what keeps the far
        // field looking like depth rather than like noise.
        const s = SIZE * k;
        if (s >= 1) {
          ctx.globalAlpha = 1;
          ctx.fillRect(x, y, s, s);
        } else {
          ctx.globalAlpha = Math.max(s, 0.18);
          ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [active]);

  if (!active) return <div className="w-full h-auto fixed inset-0 -z-10" />;

  return (
    <div className="w-full h-auto fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />
    </div>
  );
};
