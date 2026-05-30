import * as THREE from 'three';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

// ─── Particle system: layered star field + orbiting dust ──────────────────────
export function OrbitalParticles({ count = 800, mouseRef }) {
  const meshRef = useRef();

  const { positions, colors, sizes, speeds, radii, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);
    const sizes     = new Float32Array(count);
    const speeds    = new Float32Array(count);
    const radii     = new Float32Array(count);
    const phases    = new Float32Array(count);

    const c1 = new THREE.Color('#6366f1'); // indigo
    const c2 = new THREE.Color('#8b5cf6'); // purple
    const c3 = new THREE.Color('#10b981'); // emerald
    const c4 = new THREE.Color('#c084fc'); // violet
    const palette = [c1, c2, c3, c4];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Distribute in a torus-like shell around the orb
      const theta = Math.random() * Math.PI * 2;
      const phi   = (Math.random() - 0.5) * Math.PI * 0.7;
      const r     = 1.8 + Math.random() * 3.2;

      positions[i3]     = r * Math.cos(theta) * Math.cos(phi);
      positions[i3 + 1] = r * Math.sin(phi) * (Math.random() > 0.5 ? 1 : 0.4);
      positions[i3 + 2] = r * Math.sin(theta) * Math.cos(phi);

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i3]     = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;

      sizes[i]  = Math.random() * 3.5 + 0.5;
      speeds[i] = (Math.random() * 0.004 + 0.001) * (Math.random() > 0.5 ? 1 : -1);
      radii[i]  = r;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, colors, sizes, speeds, radii, phases };
  }, [count]);

  // Keep mutable copy of positions for animation
  const posRef = useRef(positions.slice());

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posRef.current, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [colors, sizes]);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.035,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  }), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = posRef.current;

    for (let i = 0; i < count; i++) {
      const i3    = i * 3;
      const speed = speeds[i];
      const phase = phases[i];
      const r     = radii[i];
      const angle = t * speed * 0.8 + phase;

      // Orbit around Y axis with slight wobble
      pos[i3]     = r * Math.cos(angle);
      pos[i3 + 2] = r * Math.sin(angle);
      // Gentle vertical oscillation
      pos[i3 + 1] = positions[i * 3 + 1] + Math.sin(t * 0.4 + phase) * 0.25;
    }

    geometry.attributes.position.needsUpdate = true;

    // Whole group rotates slowly
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.03;
      // Mouse parallax
      meshRef.current.rotation.x = mouseRef.current.y * 0.12;
    }
  });

  return <points ref={meshRef} geometry={geometry} material={material} />;
}

// ─── Background star field ────────────────────────────────────────────────────
export function StarField({ count = 2000 }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);
    const sizes     = new Float32Array(count);

    const c1 = new THREE.Color('#6366f1');
    const c2 = new THREE.Color('#a5b4fc');
    const c3 = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Random sphere shell, far away
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 10 + Math.random() * 20;

      positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);

      const t   = Math.random();
      const col = t < 0.3 ? c1 : t < 0.6 ? c2 : c3;
      colors[i3]     = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;

      sizes[i] = Math.random() * 1.5 + 0.2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  }), []);

  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.006;
      ref.current.rotation.x = clock.getElapsedTime() * 0.002;
    }
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}

// ─── Energy beams / light pillars ─────────────────────────────────────────────
export function EnergyBeams() {
  const beams = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      radius: 2.2 + (i % 2) * 0.4,
      height: 0.8 + Math.random() * 1.2,
      speed: 0.15 + Math.random() * 0.1,
      phase: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#8b5cf6' : '#10b981',
    }));
  }, []);

  const refs = useRef(beams.map(() => null));

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    beams.forEach((b, i) => {
      const mesh = refs.current[i];
      if (!mesh) return;
      const angle = b.angle + t * b.speed;
      mesh.position.x = Math.cos(angle) * b.radius;
      mesh.position.z = Math.sin(angle) * b.radius;
      mesh.position.y = Math.sin(t * 0.5 + b.phase) * 0.3;
      mesh.rotation.y = -angle;
      const s = 0.7 + Math.sin(t * 1.2 + b.phase) * 0.3;
      mesh.scale.set(s, s, s);
    });
  });

  return (
    <>
      {beams.map((b, i) => (
        <mesh
          key={i}
          ref={el => (refs.current[i] = el)}
          position={[Math.cos(b.angle) * b.radius, 0, Math.sin(b.angle) * b.radius]}
        >
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial
            color={b.color}
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}
