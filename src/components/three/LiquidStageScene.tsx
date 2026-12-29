'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Ultra-smooth 60-120fps 3D Orbital Sculpture (ZERO per-frame vertex math,
 * ZERO transmission double-pass — silky smooth on every laptop and phone!).
 */
function SmoothOrbitalRings({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const beadARef = useRef<THREE.Mesh>(null);
  const beadBRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY = pointer.x * 0.42;
      const targetRotX = -pointer.y * 0.28;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(dt * 4, 1);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(dt * 4, 1);
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.1;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.28;
      ringARef.current.rotation.x = 1.05 + Math.sin(t * 0.45) * 0.12;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.22;
      ringBRef.current.rotation.y = 0.65 + Math.cos(t * 0.4) * 0.14;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x = t * 0.14;
      ringCRef.current.rotation.y = -t * 0.18;
    }
    if (beadARef.current) {
      const a = t * 1.1;
      beadARef.current.position.set(Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0);
    }
    if (beadBRef.current) {
      const b = -t * 0.85 + Math.PI;
      beadBRef.current.position.set(Math.cos(b) * 2.52, Math.sin(b) * 2.52, 0);
    }
  });

  const radial = isMobile ? 48 : 96;

  return (
    <group ref={groupRef}>
      {/* Golden orbital swoosh ring */}
      <group ref={ringARef}>
        <mesh>
          <torusGeometry args={[2.1, 0.022, 12, radial]} />
          <meshStandardMaterial
            color="#E6B85C"
            emissive="#E6B85C"
            emissiveIntensity={1.2}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={beadARef}>
          <sphereGeometry args={[0.068, 12, 12]} />
          <meshBasicMaterial color="#FFF6DC" />
        </mesh>
      </group>

      {/* Electric violet tilted ring */}
      <group ref={ringBRef}>
        <mesh>
          <torusGeometry args={[2.52, 0.016, 10, radial]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={1.35}
            metalness={0.7}
            roughness={0.25}
            transparent
            opacity={0.82}
          />
        </mesh>
        {!isMobile && (
          <mesh ref={beadBRef}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#22E58A" />
          </mesh>
        )}
      </group>

      {/* Subtle outer magenta hairline ring */}
      {!isMobile && (
        <mesh ref={ringCRef}>
          <torusGeometry args={[2.95, 0.009, 8, radial]} />
          <meshStandardMaterial
            color="#E11D8F"
            emissive="#E11D8F"
            emissiveIntensity={1.15}
            transparent
            opacity={0.55}
          />
        </mesh>
      )}
    </group>
  );
}

function SmoothParticles({ isMobile }: { isMobile: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = isMobile ? 90 : 200;

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#E6B85C'),
      new THREE.Color('#A78BFA'),
      new THREE.Color('#22E58A'),
      new THREE.Color('#E11D8F'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2.4 + seededRand(i * 4.3) * 3.8;
      const theta = seededRand(i * 7.9) * Math.PI * 2;
      const y = (seededRand(i * 3.1) - 0.5) * 4.2;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r - 1.2;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={isMobile ? 0.055 : 0.048}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

class WebGLGuard extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function LiquidStageScene() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [canWebGL, setCanWebGL] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl =
        c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
        c.getContext('webgl', { failIfMajorPerformanceCaveat: true });
      if (!gl) {
        setCanWebGL(false);
        return;
      }
    } catch {
      setCanWebGL(false);
      return;
    }

    setIsMobile(window.innerWidth < 768);
    setMounted(true);

    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!mounted || !canWebGL) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="animate-slow-spin h-72 w-72 rounded-full border border-[#E6B85C]/45 sm:h-96 sm:w-96" />
        <div className="animate-slow-spin-reverse absolute h-80 w-80 rounded-full border border-dashed border-violet-400/40 sm:h-[430px] sm:w-[430px]" />
      </div>
    );
  }

  return (
    <WebGLGuard>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 6.9], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'default',
            failIfMajorPerformanceCaveat: true,
          }}
          style={{ pointerEvents: 'none', background: 'transparent' }}
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 5, 5]} intensity={2.2} color="#E6B85C" />
          <pointLight position={[-5, -2, 4]} intensity={2.4} color="#8B5CF6" />
          <SmoothOrbitalRings isMobile={isMobile} />
          <SmoothParticles isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLGuard>
  );
}
