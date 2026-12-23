"use client";

import {
  Points,
  PointMaterial,
  type PointsInstancesProps,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useState, useRef, Suspense, useEffect } from "react";
import type { Points as PointsType } from "three";

export const StarBackground = (props: PointsInstancesProps) => {
  const ref = useRef<PointsType | null>(null);
  // The length MUST be a multiple of 3 - it is read as a flat list of xyz
  // triples. 5000 leaves a trailing partial point whose z is never written,
  // which maath fills with NaN; three then cannot compute a bounding sphere
  // and logs "Computed radius is NaN" on every load. 5001 = 1667 whole points.
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5001), { radius: 1.2 }),
  );

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={new Float32Array(sphere)}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => {
  // This canvas is fixed behind the whole site, so without this it keeps
  // rendering at 60fps in a background tab for as long as the page is open -
  // burning GPU and battery to animate something nobody is looking at.
  const [active, setActive] = useState(true);

  useEffect(() => {
    const sync = () => setActive(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div className="w-full h-auto fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        frameloop={active ? "always" : "never"}
        // Stars are 2px points: past 1.5x the extra pixels cost real fill rate
        // and buy nothing you can see. Uncapped this renders at 3x on a phone.
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <StarBackground />
        </Suspense>
      </Canvas>
    </div>
  );
};
