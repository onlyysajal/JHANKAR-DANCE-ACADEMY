'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Showstopping Organic Liquid-Chrome + Iridescent Glass Sculpture
 * Real-time sinusoidal vertex displacement reacts smoothly to rhythm time,
 * cursor position, and vertical scroll progress.
 */
function LiquidSculpture({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const blobRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const beadRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const basePositions = useMemo(() => {
    const detail = isMobile ? 3 : 5;
    const g = new THREE.IcosahedronGeometry(1.58, detail);
    const arr = new Float32Array(g.attributes.position.array);
    g.dispose();
    return arr;
  }, [isMobile]);

  const geometry = useMemo(() => {
    const detail = isMobile ? 3 : 5;
    return new THREE.IcosahedronGeometry(1.58, detail);
  }, [isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const progress = Math.min(scrollY / 950, 1);

    // Living harmonic wave morphing on vertices
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const amp = 0.16 + Math.abs(pointer.x) * 0.06 + progress * 0.08;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const bz = basePositions[i + 2];

      const wave =
        Math.sin(bx * 2.2 + t * 1.45) *
          Math.cos(by * 2.0 + t * 1.15) *
          Math.sin(bz * 2.1 - t * 1.25) *
          amp +
        Math.sin((bx + by) * 3.4 - t * 2.1) * (amp * 0.25);

      const scale = 1 + wave;
      arr[i] = bx * scale;
      arr[i + 1] = by * scale;
      arr[i + 2] = bz * scale;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    if (groupRef.current) {
      const targetRotY = pointer.x * 0.6 + t * 0.1;
      const targetRotX = -pointer.y * 0.38 + progress * 0.7;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(dt * 3, 1);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(dt * 3, 1);
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.14 - progress * 0.55;
      const sc = Math.max(0.68, 1 - progress * 0.26);
      groupRef.current.scale.setScalar(sc);
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.22;
      wireRef.current.rotation.z = t * 0.14;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.26;
      ringARef.current.rotation.x = 1.12 + Math.sin(t * 0.45) * 0.16;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.21;
      ringBRef.current.rotation.y = 0.7 + Math.cos(t * 0.38) * 0.14;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x = t * 0.12;
      ringCRef.current.rotation.y = -t * 0.16;
    }
    if (beadRef.current) {
      const a = t * 1.25;
      beadRef.current.position.set(Math.cos(a) * 2.25, Math.sin(a) * 2.25, 0);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Iridescent Liquid-Glass Sphere */}
      <mesh ref={blobRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#C4B5FD"
          roughness={0.07}
          metalness={0.18}
          transmission={isMobile ? 0.45 : 0.78}
          thickness={1.6}
          ior={1.42}
          iridescence={1}
          iridescenceIOR={1.38}
          clearcoat={1}
          clearcoatRoughness={0.04}
          emissive="#4C1D95"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* Delicate floating outer wireframe cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.92, 1]} />
        <meshStandardMaterial
          color="#22E58A"
          emissive="#8B5CF6"
          emissiveIntensity={0.85}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Primary luminous orbital ring with traveling spark bead */}
      <group ref={ringARef}>
        <mesh>
          <torusGeometry args={[2.25, 0.017, 14, isMobile ? 64 : 120]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#E6B85C"
            emissiveIntensity={1.55}
            transparent
            opacity={0.82}
          />
        </mesh>
        <mesh ref={beadRef}>
          <sphereGeometry args={[0.072, 16, 16]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#22E58A" emissiveIntensity={3.0} />
        </mesh>
      </group>

      {/* Secondary violet/mint orbital ring */}
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.62, 0.012, 12, isMobile ? 56 : 110]} />
        <meshStandardMaterial
          color="#22E58A"
          emissive="#22E58A"
          emissiveIntensity={1.25}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Outer neon magenta accent ring */}
      {!isMobile && (
        <mesh ref={ringCRef}>
          <torusGeometry args={[3.05, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#E11D8F"
            emissive="#E11D8F"
            emissiveIntensity={1.4}
            transparent
            opacity={0.45}
          />
        </mesh>
      )}
    </group>
  );
}

/** 3D Depth Starfield Particles drifting softly around the sculpture */
function CosmicDust({ isMobile }: { isMobile: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = isMobile ? 160 : 420;

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#C4B5FD'),
      new THREE.Color('#22E58A'),
      new THREE.Color('#E6B85C'),
      new THREE.Color('#E11D8F'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2.8 + seededRand(i * 4.3) * 6.5;
      const theta = seededRand(i * 7.9) * Math.PI * 2;
      const y = (seededRand(i * 3.1) - 0.5) * 6.2;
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

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.045;
    ref.current.rotation.x = Math.sin(t * 0.14) * 0.07;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={isMobile ? 0.056 : 0.05}
        vertexColors
        transparent
        opacity={0.85}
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      >
        <div className="css-liquid-orb relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[400px] lg:w-[400px]">
          <div className="animate-slow-spin absolute -inset-8 rounded-full border border-white/45" />
          <div className="animate-slow-spin-reverse absolute -inset-14 rounded-full border border-dashed border-[#22E58A]/50" />
        </div>
      </div>
    );
  }

  return (
    <WebGLGuard>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <Canvas
          camera={{ position: [0, 0, 6.7], fov: 44 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'default',
            failIfMajorPerformanceCaveat: true,
          }}
          style={{ pointerEvents: 'none', background: 'transparent' }}
        >
          <ambientLight intensity={1.0} color="#F3EEFF" />
          <directionalLight position={[6, 6, 6]} intensity={2.6} color="#FFFFFF" />
          <pointLight position={[-6, 2, 4]} intensity={3.2} color="#8B5CF6" />
          <pointLight position={[5, -3, 3]} intensity={2.8} color="#22E58A" />
          <pointLight position={[0, 4, -2]} intensity={2.2} color="#E11D8F" />
          <pointLight position={[0, -4, 2]} intensity={2.0} color="#E6B85C" />
          <LiquidSculpture isMobile={isMobile} />
          <CosmicDust isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLGuard>
  );
}
