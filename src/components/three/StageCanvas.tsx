'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Glossy 3D Iridescent Glass Orb + Helix Orbital Rings inspired by the
 * Dribbble 3D Portfolio reference (lilac, violet, mint refraction highlights).
 */
function GlassOrbScene({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const progress = Math.min(scrollY / 900, 1);

    if (groupRef.current) {
      const targetX = pointer.x * 0.48;
      const targetY = -pointer.y * 0.32 + Math.sin(t * 0.7) * 0.12 - progress * 0.65;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * Math.min(dt * 3, 1);
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * Math.min(dt * 3, 1);
      groupRef.current.position.y = Math.sin(t * 0.85) * 0.14;
      const scale = 1 - progress * 0.28;
      groupRef.current.scale.setScalar(scale);
    }

    if (shellRef.current) {
      shellRef.current.rotation.y = t * 0.18;
      shellRef.current.rotation.z = t * 0.09;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.32;
      innerRef.current.rotation.y = t * 0.42;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.2;
      ringARef.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.1;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.16;
      ringBRef.current.rotation.y = 0.7 + Math.cos(t * 0.35) * 0.12;
    }
  });

  const segments = isMobile ? 36 : 72;

  return (
    <group ref={groupRef}>
      {/* Main Glossy Refractive Glass Sphere */}
      <mesh ref={shellRef}>
        <sphereGeometry args={[1.65, segments, segments]} />
        <meshPhysicalMaterial
          color="#C4B5FD"
          roughness={0.08}
          metalness={0.05}
          transmission={isMobile ? 0.55 : 0.88}
          thickness={1.4}
          ior={1.38}
          iridescence={0.85}
          iridescenceIOR={1.3}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Inner sculptural violet/mint liquid wireframe core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.92, isMobile ? 1 : 2]} />
        <meshStandardMaterial
          color="#22E58A"
          emissive="#7C3AED"
          emissiveIntensity={0.95}
          wireframe
          transparent
          opacity={0.38}
        />
      </mesh>

      {/* Crisp orbital ring A */}
      <mesh ref={ringARef}>
        <torusGeometry args={[2.18, 0.015, 14, isMobile ? 64 : 112]} />
        <meshStandardMaterial
          color="#F5F3FF"
          emissive="#C4B5FD"
          emissiveIntensity={1.1}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Crisp orbital ring B (mint micro-accent) */}
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.46, 0.011, 12, isMobile ? 56 : 100]} />
        <meshStandardMaterial
          color="#22E58A"
          emissive="#22E58A"
          emissiveIntensity={1.0}
          transparent
          opacity={0.48}
        />
      </mesh>
    </group>
  );
}

/** Helix Dotted Cosmic Sphere Particles */
function HelixParticles({ isMobile }: { isMobile: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = isMobile ? 120 : 320;

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#C4B5FD'),
      new THREE.Color('#22E58A'),
      new THREE.Color('#E6B85C'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2.6 + seededRand(i * 4.1) * 5.2;
      const theta = seededRand(i * 7.3) * Math.PI * 2;
      const y = (seededRand(i * 3.7) - 0.5) * 5.6;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r - 1.5;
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

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.04;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.05;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={isMobile ? 0.052 : 0.048}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

class SafeWebGLBoundary extends React.Component<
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
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function StageCanvas() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [canWebGL, setCanWebGL] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCanWebGL(false);
      return;
    }

    // Android-safe check: only enable WebGL if browser genuinely creates a healthy context
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
        testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
      if (!gl) {
        setCanWebGL(false);
        return;
      }
    } catch {
      setCanWebGL(false);
      return;
    }

    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    setMounted(true);

    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!mounted || !canWebGL) {
    // Pure CSS glossy 3D orb fallback — ZERO black screen on any Android device!
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      >
        <div className="css-glass-orb animate-orb-float relative h-64 w-64 rounded-full sm:h-80 sm:w-80 lg:h-96 lg:w-96">
          <div className="animate-slow-spin absolute -inset-7 rounded-full border border-white/40" />
          <div className="absolute -inset-12 rounded-full border border-dashed border-[#22E58A]/45" />
        </div>
      </div>
    );
  }

  return (
    <SafeWebGLBoundary>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <Canvas
          camera={{ position: [0, 0, 6.8], fov: 42 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'default',
            failIfMajorPerformanceCaveat: true,
          }}
          style={{ pointerEvents: 'none', background: 'transparent' }}
        >
          <ambientLight intensity={0.95} color="#EDE8FF" />
          <directionalLight position={[5, 6, 6]} intensity={2.4} color="#FFFFFF" />
          <pointLight position={[-5, 2, 4]} intensity={2.8} color="#8B5CF6" />
          <pointLight position={[4, -3, 3]} intensity={2.2} color="#22E58A" />
          <pointLight position={[0, 4, -3]} intensity={1.8} color="#E6B85C" />
          <GlassOrbScene isMobile={isMobile} />
          <HelixParticles isMobile={isMobile} />
        </Canvas>
      </div>
    </SafeWebGLBoundary>
  );
}
