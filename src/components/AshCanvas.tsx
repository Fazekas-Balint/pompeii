import { Suspense, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 2500;

function AshParticles({ intensity }: { intensity: number }) {
  const meshRef = useRef<THREE.Points>(null);

  // Initial positions + velocities
  const { positions, velocities } = useMemo(() => {
    const p = new Float32Array(PARTICLE_COUNT * 3);
    const v = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      p[i3]     = (Math.random() - 0.5) * 30;   // x
      p[i3 + 1] =  Math.random() * 20;          // y (starts anywhere above)
      p[i3 + 2] = (Math.random() - 0.5) * 20;   // z
      v[i3]     = (Math.random() - 0.5) * 0.02; // slight horizontal drift
      v[i3 + 1] = -0.02 - Math.random() * 0.04; // falling
      v[i3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    return { positions: p, velocities: v };
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry as THREE.BufferGeometry;
    const attr = geo.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    // Wind picks up with intensity — up to 4× base fall rate.
    const windFactor = 1 + intensity * 3;
    const windX = intensity * 0.02;   // ash blown south-west during the surge

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3]     += (velocities[i3]     + windX) * windFactor * delta * 60;
      arr[i3 + 1] += velocities[i3 + 1]  * windFactor * delta * 60;
      arr[i3 + 2] += velocities[i3 + 2]  * windFactor * delta * 60;

      // Recycle when out of bounds
      if (arr[i3 + 1]! < -10 || arr[i3]! > 20 || arr[i3]! < -20) {
        arr[i3]     = (Math.random() - 0.5) * 30;
        arr[i3 + 1] = 15 + Math.random() * 5;
        arr[i3 + 2] = (Math.random() - 0.5) * 20;
      }
    }
    attr.needsUpdate = true;

    // Fade the whole material with intensity
    const mat = meshRef.current.material as THREE.PointsMaterial;
    mat.opacity = Math.min(0.85, intensity * 1.2 + 0.1);
    mat.size    = 0.05 + intensity * 0.06;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#c4b5a0"
        size={0.08}
        sizeAttenuation
        transparent
        opacity={0.1}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

/**
 * The fixed full-viewport particle canvas. Reads `window.__pompeiiProgress`
 * every frame and computes ember intensity from the current section — most
 * activity between 40% and 75% of the page (the eruption chapters).
 */
export function AshCanvas() {
  const [intensity, setIntensity] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = window.__pompeiiProgress ?? 0;
      // A bell curve peaking around progress 0.55 (the pyroclastic surge)
      const eruptionCurve = Math.max(0, 1 - Math.pow((p - 0.55) / 0.25, 2));
      setIntensity(eruptionCurve);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5]" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <AshParticles intensity={intensity} />
        </Suspense>
      </Canvas>
    </div>
  );
}
