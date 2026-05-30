import * as THREE from 'three';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';

// ─── Holographic shader material ───────────────────────────────────────────────
const holoVertexShader = `
  uniform float uTime;
  uniform float uDistortion;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vNoise;

  // Simplex-like smooth noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0,i1.z,i2.z,1.0)) + i.y + vec4(0.0,i1.y,i2.y,1.0)) + i.x + vec4(0.0,i1.x,i2.x,1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);

    vec3 pos = position;
    float noiseVal = snoise(pos * 1.5 + uTime * 0.3);
    vNoise = noiseVal;
    pos += normal * noiseVal * uDistortion;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const holoFragmentShader = `
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform float uOpacity;
  uniform float uFresnelPower;

  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vNoise;

  void main() {
    // Fresnel rim
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnel = 1.0 - max(dot(vNormal, viewDir), 0.0);
    fresnel = pow(fresnel, uFresnelPower);

    // Animated scanlines
    float scanline = sin(vUv.y * 120.0 - uTime * 3.0) * 0.5 + 0.5;
    scanline = pow(scanline, 8.0) * 0.35;

    // Horizontal data bands
    float band = sin(vUv.y * 20.0 + uTime * 0.8) * 0.5 + 0.5;
    band = smoothstep(0.7, 1.0, band) * 0.15;

    // Color gradient: indigo → purple → emerald shift
    float t = sin(uTime * 0.5 + vUv.y * 3.14159) * 0.5 + 0.5;
    float t2 = sin(uTime * 0.3 + vUv.x * 3.14159 + 1.0) * 0.5 + 0.5;
    vec3 col = mix(uColor1, uColor2, t);
    col = mix(col, uColor3, t2 * 0.35);

    // Noise-based shimmer
    float shimmer = vNoise * 0.5 + 0.5;
    col += shimmer * 0.08;

    // Combine
    col += scanline * uColor2;
    col += band;
    float alpha = (fresnel * 0.85 + 0.12 + scanline * 0.3 + band) * uOpacity;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

// ─── Inner Core Shader ─────────────────────────────────────────────────────────
const coreFragmentShader = `
  uniform float uTime;
  uniform vec3 uCoreColor;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vNoise;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnel = 1.0 - max(dot(vNormal, viewDir), 0.0);
    fresnel = pow(fresnel, 1.8);

    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    vec3 col = uCoreColor * (0.8 + pulse * 0.4);
    float alpha = fresnel * 0.6 + 0.4;

    gl_FragColor = vec4(col, alpha);
  }
`;

// ─── HoloOrb Component ──────────────────────────────────────────────────────────
export function HoloOrb({ mouseRef }) {
  const groupRef = useRef();
  const outerRef = useRef();
  const innerRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  const outerMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: holoVertexShader,
    fragmentShader: holoFragmentShader,
    uniforms: {
      uTime:        { value: 0 },
      uDistortion:  { value: 0.06 },
      uColor1:      { value: new THREE.Color('#6366f1') },
      uColor2:      { value: new THREE.Color('#8b5cf6') },
      uColor3:      { value: new THREE.Color('#10b981') },
      uOpacity:     { value: 0.85 },
      uFresnelPower:{ value: 2.8 },
    },
    transparent: true,
    side: THREE.FrontSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  const innerMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: holoVertexShader,
    fragmentShader: holoFragmentShader,
    uniforms: {
      uTime:        { value: 0 },
      uDistortion:  { value: 0.04 },
      uColor1:      { value: new THREE.Color('#818cf8') },
      uColor2:      { value: new THREE.Color('#c084fc') },
      uColor3:      { value: new THREE.Color('#34d399') },
      uOpacity:     { value: 0.65 },
      uFresnelPower:{ value: 3.5 },
    },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  const coreMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: holoVertexShader,
    fragmentShader: coreFragmentShader,
    uniforms: {
      uTime:       { value: 0 },
      uDistortion: { value: 0.02 },
      uCoreColor:  { value: new THREE.Color('#a5b4fc') },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  const ringMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color('#6366f1'),
    transparent: true,
    opacity: 0.35,
    wireframe: false,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const ring2Material = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color('#8b5cf6'),
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  const ring3Material = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color('#10b981'),
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Update shader uniforms
    outerMaterial.uniforms.uTime.value = t;
    innerMaterial.uniforms.uTime.value = t * 1.1;
    coreMaterial.uniforms.uTime.value  = t * 1.5;

    // Floating bob
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
      
      // Smooth mouse-based tilt
      const targetRotX = mouseRef.current.y * 0.35;
      const targetRotY = mouseRef.current.x * 0.45;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04;
    }

    // Slow orbit of outer sphere
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.08;
      outerRef.current.rotation.z = t * 0.04;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.12;
      innerRef.current.rotation.x = t * 0.06;
    }

    // Rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.3;
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.y = t * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.22;
      ring3Ref.current.rotation.z = Math.PI / 3 + t * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core inner glow sphere */}
      <mesh ref={coreRef} material={coreMaterial}>
        <icosahedronGeometry args={[0.55, 6]} />
      </mesh>

      {/* Inner holographic shell */}
      <mesh ref={innerRef} material={innerMaterial}>
        <icosahedronGeometry args={[0.88, 5]} />
      </mesh>

      {/* Outer holographic shell */}
      <mesh ref={outerRef} material={outerMaterial}>
        <icosahedronGeometry args={[1.1, 6]} />
      </mesh>

      {/* Orbit ring 1 — thin equatorial */}
      <mesh ref={ring1Ref} material={ringMaterial}>
        <torusGeometry args={[1.55, 0.008, 16, 160]} />
      </mesh>

      {/* Orbit ring 2 — tilted */}
      <mesh ref={ring2Ref} material={ring2Material} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.85, 0.005, 12, 200]} />
      </mesh>

      {/* Orbit ring 3 — perpendicular */}
      <mesh ref={ring3Ref} material={ring3Material} rotation={[Math.PI / 2, 0, Math.PI / 5]}>
        <torusGeometry args={[2.15, 0.004, 12, 200]} />
      </mesh>

      {/* Point light inside the orb */}
      <pointLight color="#6366f1" intensity={3.5} distance={5} decay={2} />
      <pointLight color="#8b5cf6" intensity={2.0} distance={4} decay={2} position={[0, 1, 0]} />
    </group>
  );
}
