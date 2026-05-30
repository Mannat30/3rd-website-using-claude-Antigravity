import React, { useRef, useCallback, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { HoloOrb } from './HoloOrb';
import { OrbitalParticles, StarField, EnergyBeams } from './Particles';
import { SceneEffects } from './Effects';

// ─── Camera rig that follows the mouse ───────────────────────────────────────
function CameraRig({ mouseRef }) {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Gentle auto-drift + mouse offset
    const targetX = mouseRef.current.x * 0.8;
    const targetY = mouseRef.current.y * 0.4 + 0.1;

    camera.position.x += (targetX - camera.position.x) * 0.025;
    camera.position.y += (targetY - camera.position.y) * 0.025;
    // Subtle Z breathing
    camera.position.z = 5.2 + Math.sin(t * 0.3) * 0.08;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Scene-level ambient + directional lights ────────────────────────────────
function Lighting() {
  const dirRef  = useRef();
  const dir2Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (dirRef.current) {
      dirRef.current.position.x = Math.cos(t * 0.2) * 4;
      dirRef.current.position.z = Math.sin(t * 0.2) * 4;
    }
    if (dir2Ref.current) {
      dir2Ref.current.position.x = -Math.cos(t * 0.15) * 3;
      dir2Ref.current.position.z = -Math.sin(t * 0.15) * 3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.05} />
      <directionalLight
        ref={dirRef}
        color="#6366f1"
        intensity={1.2}
        position={[4, 3, 4]}
        castShadow={false}
      />
      <directionalLight
        ref={dir2Ref}
        color="#8b5cf6"
        intensity={0.8}
        position={[-3, -2, -3]}
      />
      {/* Subtle emerald fill from below */}
      <pointLight color="#10b981" intensity={0.6} position={[0, -3, 0]} distance={8} />
      {/* Rim light */}
      <pointLight color="#c084fc" intensity={0.5} position={[3, 2, -4]} distance={10} />
    </>
  );
}

// ─── Main inner scene ─────────────────────────────────────────────────────────
function Scene({ mouseRef }) {
  return (
    <>
      <CameraRig mouseRef={mouseRef} />
      <Lighting />
      <StarField count={1800} />
      <OrbitalParticles count={700} mouseRef={mouseRef} />
      <EnergyBeams />
      <HoloOrb mouseRef={mouseRef} />
      <SceneEffects />
    </>
  );
}

// ─── Exported Canvas wrapper ──────────────────────────────────────────────────
export default function HeroScene() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef();

  const handleMouseMove = useCallback((e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
      y: -((e.clientY - rect.top)  / rect.height - 0.5) * 2,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    // Gently drift back to center
    mouseRef.current = { x: 0, y: 0 };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 50, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        dpr={[1, 1.8]}
        style={{ background: 'transparent' }}
        shadows={false}
      >
        <PerformanceMonitor
          onDecline={() => { /* reduce quality if FPS drops */ }}
        />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <Scene mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
