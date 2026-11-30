import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { ArrowUpRight, Compass, Sparkles as SparklesIcon } from 'lucide-react';
import universeData from '../data/universe.json';
import schoolData from '../data/school.json';
import { withBase } from '../lib/url';
import '../styles/universe-hero.css';

type Destination = (typeof universeData.destinations)[number];

/* --------------------------------------------------------------------------
   Sculpted Luminous Golden Flame + Diya Lotus Chalice (आत्म दीपो भवः)
   -------------------------------------------------------------------------- */
function GoldenFlame({ reducedMotion }: { reducedMotion: boolean }) {
  const outerMatRef = useRef<THREE.ShaderMaterial>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const flameGeometry = useMemo(() => {
    // Graceful organic diya flame profile for LatheGeometry
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.16, -0.53),
      new THREE.Vector2(0.32, -0.38),
      new THREE.Vector2(0.38, -0.14),
      new THREE.Vector2(0.33, 0.14),
      new THREE.Vector2(0.22, 0.42),
      new THREE.Vector2(0.11, 0.68),
      new THREE.Vector2(0.035, 0.88),
      new THREE.Vector2(0.0, 0.98),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const innerCoreGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.44),
      new THREE.Vector2(0.14, -0.34),
      new THREE.Vector2(0.21, -0.1),
      new THREE.Vector2(0.16, 0.18),
      new THREE.Vector2(0.08, 0.45),
      new THREE.Vector2(0.0, 0.64),
    ];
    return new THREE.LatheGeometry(pts, 36);
  }, []);

  const diyaChaliceGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.82),
      new THREE.Vector2(0.28, -0.8),
      new THREE.Vector2(0.46, -0.68),
      new THREE.Vector2(0.54, -0.56),
      new THREE.Vector2(0.48, -0.54),
      new THREE.Vector2(0.28, -0.63),
      new THREE.Vector2(0.0, -0.66),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const flameShader = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uColorBottom: { value: new THREE.Color('#C79B56') },
        uColorMid: { value: new THREE.Color('#EAC180') },
        uColorTop: { value: new THREE.Color('#FFF6DC') },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vHeight;

        void main() {
          vec3 pos = position;
          float h = clamp((pos.y + 0.58) / 1.56, 0.0, 1.0);
          vHeight = h;

          // Organic candle-flame sway strongest near the delicate spire tip
          float sway = pow(h, 1.65);
          pos.x += sin(uTime * 2.1 + pos.y * 4.2) * 0.055 * sway;
          pos.z += cos(uTime * 1.7 + pos.y * 3.6) * 0.045 * sway;
          float breathe = 1.0 + sin(uTime * 2.8) * 0.035;
          pos.xz *= breathe;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColorBottom;
        uniform vec3 uColorMid;
        uniform vec3 uColorTop;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vHeight;

        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 1.9);

          vec3 col = mix(uColorBottom, uColorMid, smoothstep(0.0, 0.55, vHeight));
          col = mix(col, uColorTop, smoothstep(0.45, 0.95, vHeight));
          col += uColorTop * fresnel * 0.85;

          float pulse = 1.05 + 0.12 * sin(uTime * 3.2 + vHeight * 5.0);
          float alpha = mix(0.86, 0.96, 1.0 - fresnel * 0.35);
          gl_FragColor = vec4(col * pulse * 1.45, alpha);
        }
      `,
    }),
    []
  );

  useFrame((state) => {
    const t = reducedMotion ? 0.5 : state.clock.getElapsedTime();
    if (outerMatRef.current) {
      outerMatRef.current.uniforms.uTime.value = t;
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 3.1) * (reducedMotion ? 0 : 0.04);
      coreRef.current.scale.set(s, 1 + Math.cos(t * 2.4) * (reducedMotion ? 0 : 0.05), s);
    }
    if (groupRef.current && !reducedMotion) {
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {/* Sculpted Brushed Antique Gold Diya Vessel */}
      <mesh geometry={diyaChaliceGeometry} castShadow>
        <meshPhysicalMaterial
          color="#C79B56"
          metalness={0.92}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          emissive="#5A3912"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Inner Incandescent Core (drives realistic bloom) */}
      <mesh ref={coreRef} geometry={innerCoreGeometry}>
        <meshStandardMaterial
          color="#FFF7E2"
          emissive="#FFE8B0"
          emissiveIntensity={2.35}
          toneMapped={false}
          roughness={0.1}
        />
      </mesh>

      {/* Sculpted Luminous Outer Flame Shell */}
      <mesh geometry={flameGeometry}>
        <shaderMaterial
          ref={outerMatRef}
          args={[flameShader]}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Internal Warm Light radiating out through the Burgundy Sphere */}
      <pointLight color="#EAC180" intensity={18} distance={9} decay={2} position={[0, 0.15, 0]} />
    </group>
  );
}

/* --------------------------------------------------------------------------
   Translucent Burgundy Celestial Sphere (Physical Glass + Fresnel Rim)
   -------------------------------------------------------------------------- */
function BurgundySphere({ reducedMotion }: { reducedMotion: boolean }) {
  const rimRef = useRef<THREE.ShaderMaterial>(null);

  const fresnelShader = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uBurgundy: { value: new THREE.Color('#8E2A42') },
        uGold: { value: new THREE.Color('#EAC180') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uBurgundy;
        uniform vec3 uGold;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.55);
          float shimmer = 0.5 + 0.5 * sin(uTime * 0.9 + n.y * 3.0);
          vec3 color = mix(uBurgundy, uGold, fresnel * 0.58 + shimmer * 0.12);
          float alpha = fresnel * 0.78 + 0.06;
          gl_FragColor = vec4(color * 1.18, alpha);
        }
      `,
    }),
    []
  );

  useFrame((state) => {
    if (rimRef.current && !reducedMotion) {
      rimRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <group>
      {/* Physical Translucent Burgundy Glass Shell */}
      <mesh>
        <sphereGeometry args={[1.58, 64, 64]} />
        <meshPhysicalMaterial
          color="#5E1D2D"
          emissive="#2B0B15"
          emissiveIntensity={0.45}
          transparent
          opacity={0.34}
          roughness={0.1}
          metalness={0.08}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          ior={1.45}
          reflectivity={0.95}
          iridescence={0.45}
          iridescenceIOR={1.32}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Luminous Burgundy-Gold Fresnel Optical Rim */}
      <mesh scale={1.012}>
        <sphereGeometry args={[1.58, 64, 64]} />
        <shaderMaterial
          ref={rimRef}
          args={[fresnelShader]}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   Inclined 3D Orbital Rings & Four Interactive Destination Star-Nodes
   -------------------------------------------------------------------------- */
function OrbitalSystem({
  destinations,
  activeId,
  onSelect,
  reducedMotion,
}: {
  destinations: Destination[];
  activeId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const beadsRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hoveredId]);

  useFrame((_state, delta) => {
    if (reducedMotion) return;
    const d = Math.min(delta, 0.05);
    if (ring1Ref.current) ring1Ref.current.rotation.z += d * 0.14;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= d * 0.1;
    if (ring3Ref.current) ring3Ref.current.rotation.z += d * 0.08;
    if (beadsRef.current) beadsRef.current.rotation.y += d * 0.12;
  });

  return (
    <group>
      {/* Primary Inclined Gold Orbital Ring */}
      <mesh ref={ring1Ref} rotation={[1.18, 0.34, 0.2]}>
        <torusGeometry args={[2.46, 0.02, 24, 160]} />
        <meshPhysicalMaterial
          color="#D6AA64"
          metalness={0.94}
          roughness={0.18}
          clearcoat={0.7}
          emissive="#7A5220"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Secondary Counter-Inclined Fine Ring */}
      <mesh ref={ring2Ref} rotation={[1.92, -0.44, -0.32]}>
        <torusGeometry args={[2.76, 0.012, 20, 160]} />
        <meshStandardMaterial
          color="#C79B56"
          metalness={0.88}
          roughness={0.28}
          emissive="#54232E"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Outer Ethereal Gold Halo Ring */}
      <mesh ref={ring3Ref} rotation={[0.72, -0.22, 0.56]}>
        <torusGeometry args={[3.06, 0.009, 16, 160]} />
        <meshStandardMaterial
          color="#EAC180"
          metalness={0.85}
          roughness={0.24}
          transparent
          opacity={0.72}
          emissive="#C79B56"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Drifting Orbital Pearls */}
      <group ref={beadsRef}>
        {[0, 1.57, 3.14, 4.71].map((angle, i) => (
          <mesh
            key={i}
            position={[
              Math.cos(angle + 0.7) * 2.75,
              Math.sin(angle * 2) * 0.65,
              Math.sin(angle + 0.7) * 2.75,
            ]}
          >
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial
              color="#EAC180"
              emissive="#EAC180"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* Four Interactive Destination Beacons: Learn, Discover, Create, Belong */}
      {destinations.map((dest) => {
        const isActive = dest.id === activeId;
        const isHovered = dest.id === hoveredId;
        const x = Math.cos(dest.orbitAngle) * dest.orbitRadius;
        const z = Math.sin(dest.orbitAngle) * dest.orbitRadius;
        const y = dest.orbitY;
        const scale = isActive ? 1.38 : isHovered ? 1.2 : 1.0;

        return (
          <group
            key={dest.id}
            position={[x, y, z]}
            scale={scale}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(dest.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(dest.id);
            }}
            onPointerOut={() => setHoveredId((prev) => (prev === dest.id ? null : prev))}
          >
            {/* Invisible generous hit sphere for effortless touch & mouse clicks */}
            <mesh visible={false}>
              <sphereGeometry args={[0.38, 12, 12]} />
              <meshBasicMaterial />
            </mesh>

            {/* Glowing Faceted Golden Beacon */}
            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
              <octahedronGeometry args={[0.145, 0]} />
              <meshStandardMaterial
                color={isActive ? '#FFF5DC' : '#EAC180'}
                emissive={isActive ? '#FFE5A8' : '#C79B56'}
                emissiveIntensity={isActive ? 2.4 : isHovered ? 1.65 : 1.05}
                metalness={0.4}
                roughness={0.2}
                toneMapped={false}
              />
            </mesh>

            {/* Delicate Orbital Halo Ring around active/hovered destination */}
            <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
              <torusGeometry args={[0.25, isActive ? 0.014 : 0.008, 12, 48]} />
              <meshStandardMaterial
                color="#EAC180"
                emissive="#EAC180"
                emissiveIntensity={isActive ? 1.8 : 0.6}
                transparent
                opacity={isActive ? 0.95 : 0.45}
                toneMapped={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* --------------------------------------------------------------------------
   Atmospheric Golden Stardust Particles
   -------------------------------------------------------------------------- */
function AtmosphericParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const starTexture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(255, 248, 224, 1)');
      grad.addColorStop(0.28, 'rgba(234, 193, 128, 0.85)');
      grad.addColorStop(0.65, 'rgba(199, 155, 86, 0.22)');
      grad.addColorStop(1, 'rgba(199, 155, 86, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const { positions, colors } = useMemo(() => {
    const count = 280;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cGold = new THREE.Color('#EAC180');
    const cAntique = new THREE.Color('#C79B56');
    const cIvory = new THREE.Color('#F8F3E9');

    // Deterministic seeded distribution for crisp hydration & beauty
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const r = 2.4 + rand() * 5.8;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const pick = rand();
      const chosen = pick > 0.65 ? cGold : pick > 0.25 ? cAntique : cIvory;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.032;
    pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.14) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.11}
        map={starTexture}
        alphaTest={0.01}
        vertexColors
        transparent
        opacity={0.88}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* --------------------------------------------------------------------------
   Smooth Camera Choreography + Pointer & Touch Drag Rotation
   -------------------------------------------------------------------------- */
function UniverseRig({
  activeDest,
  destinations,
  onSelect,
  dragOffsetRef,
  reducedMotion,
  onFirstFrame,
}: {
  activeDest: Destination;
  destinations: Destination[];
  onSelect: (id: string) => void;
  dragOffsetRef: React.RefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  onFirstFrame: () => void;
}) {
  const { camera, size } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));
  const desiredPos = useRef(new THREE.Vector3(...activeDest.cameraPos));
  const desiredTarget = useRef(new THREE.Vector3(...activeDest.cameraTarget));
  const reportedRef = useRef(false);

  const isWideDesktop = size.width >= 1024;

  useEffect(() => {
    // On wide desktop, keep the luminous universe centered smoothly in the middle-right aperture
    const [cx, cy, cz] = activeDest.cameraPos;
    const [tx, ty, tz] = activeDest.cameraTarget;
    desiredPos.current.set(cx * (isWideDesktop ? 1.0 : 0.92), cy, cz * (isWideDesktop ? 1.06 : 1.18));
    desiredTarget.current.set(isWideDesktop ? tx - 0.18 : tx * 0.35, ty, tz);
  }, [activeDest, isWideDesktop]);

  useFrame((state, delta) => {
    if (!reportedRef.current) {
      reportedRef.current = true;
      onFirstFrame();
    }

    const dt = Math.min(delta, 0.05);
    const lerpSpeed = reducedMotion ? 1 : 1 - Math.exp(-3.2 * dt);

    // Subtle pointer parallax blended with smooth camera choreography
    const px = reducedMotion ? 0 : state.pointer.x * 0.42;
    const py = reducedMotion ? 0 : state.pointer.y * 0.26;

    const targetCamPos = new THREE.Vector3(
      desiredPos.current.x + px,
      desiredPos.current.y + py,
      desiredPos.current.z
    );

    camera.position.lerp(targetCamPos, lerpSpeed);
    currentTarget.current.lerp(desiredTarget.current, lerpSpeed);
    camera.lookAt(currentTarget.current);

    if (rigRef.current) {
      const autoSpin = reducedMotion ? 0 : state.clock.getElapsedTime() * 0.085;
      const targetRotY = autoSpin + dragOffsetRef.current.x;
      const targetRotX = THREE.MathUtils.clamp(dragOffsetRef.current.y, -0.55, 0.55);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.08);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.08);
    }
  });

  return (
    <>
      <color attach="background" args={['#170E19']} />
      <fog attach="fog" args={['#170E19', 8.5, 19]} />

      {/* Local Procedural Studio Lighting Environment (Zero External HDR Requests) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#EAC180"
          scale={[6, 6, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#8E2A42"
          scale={[6, 4, 1]}
          position={[-5, -1, 3]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#F8F3E9"
          scale={[4, 6, 1]}
          position={[5, 2, -3]}
          rotation={[0, -Math.PI / 2.4, 0]}
        />
      </Environment>

      <ambientLight intensity={0.42} color="#F8F3E9" />
      <directionalLight position={[4, 6, 5]} intensity={1.85} color="#EAC180" />
      <directionalLight position={[-5, -2, -4]} intensity={1.1} color="#9E314A" />

      <group ref={rigRef}>
        <GoldenFlame reducedMotion={reducedMotion} />
        <BurgundySphere reducedMotion={reducedMotion} />
        <OrbitalSystem
          destinations={destinations}
          activeId={activeDest.id}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      </group>

      <AtmosphericParticles reducedMotion={reducedMotion} />

      <EffectComposer multisampling={0}>
        <Bloom
          luminanceThreshold={0.76}
          mipmapBlur
          intensity={1.08}
          radius={0.62}
        />
      </EffectComposer>
    </>
  );
}

/* --------------------------------------------------------------------------
   WebGL Error Boundary (Graceful Degradation Only If WebGL Fails)
   -------------------------------------------------------------------------- */
class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="universe-fallback" aria-label="The World of MAGS luminous sphere">
          <div className="universe-fallback-orb" />
        </div>
      );
    }
    return this.props.children;
  }
}

/* --------------------------------------------------------------------------
   Exported Hero Component
   -------------------------------------------------------------------------- */
export default function UniverseHero() {
  const destinations = universeData.destinations;
  const [activeId, setActiveId] = useState<string>(destinations[0].id);
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const pointerDownRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activeDest = useMemo(
    () => destinations.find((d) => d.id === activeId) || destinations[0],
    [activeId, destinations]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = { active: true, x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current.active) return;
    const dx = e.clientX - pointerDownRef.current.x;
    const dy = e.clientY - pointerDownRef.current.y;
    pointerDownRef.current.x = e.clientX;
    pointerDownRef.current.y = e.clientY;
    dragOffsetRef.current.x += dx * 0.008;
    dragOffsetRef.current.y += dy * 0.004;
  };

  const handlePointerUp = () => {
    pointerDownRef.current.active = false;
  };

  return (
    <section
      className="universe-hero"
      id="world-of-mags"
      data-webgl-ready={webglReady ? 'true' : 'false'}
      data-active-destination={activeDest.id}
      aria-label="The World of MAGS interactive 3D universe"
    >
      {/* Interactive 3D WebGL Universe */}
      <div
        className="universe-canvas-layer"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        aria-hidden="true"
      >
        {!webglFailed ? (
          <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [3.9, 1.35, 5.5], fov: 40, near: 0.1, far: 45 }}
              gl={{
                antialias: true,
                alpha: false,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
                preserveDrawingBuffer: true,
              }}
              onCreated={({ gl }) => {
                const ctx = gl.getContext();
                if (!ctx) {
                  setWebglFailed(true);
                  return;
                }
                gl.domElement.addEventListener('webglcontextlost', (ev) => {
                  ev.preventDefault();
                });
              }}
            >
              <UniverseRig
                activeDest={activeDest}
                destinations={destinations}
                onSelect={setActiveId}
                dragOffsetRef={dragOffsetRef}
                reducedMotion={reducedMotion}
                onFirstFrame={() => setWebglReady(true)}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          <div className="universe-fallback">
            <div className="universe-fallback-orb" />
          </div>
        )}
      </div>

      <div className="universe-vignette" aria-hidden="true" />

      {/* Editorial Hero Typography + Photographic Discovery Portal */}
      <div className="universe-content">
        <div className="universe-copy">
          <span className="eyebrow">{schoolData.hero.eyebrow}</span>
          <h1 className="universe-headline">
            Every child is a <em>world of possibilities.</em>
          </h1>

          <div className="universe-motto">
            <span className="universe-motto-hi" lang="hi">
              {schoolData.motto.sanskrit}
            </span>
            <span className="universe-motto-en">— {schoolData.motto.english}</span>
          </div>

          <p className="universe-subcopy">{schoolData.hero.subcopy}</p>

          <div className="universe-cta-row">
            <a href={withBase('/admissions/')} className="btn btn--gold">
              <span>Admissions 2027–28</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#audience-journeys" className="btn btn--ghost-light">
              <Compass size={16} aria-hidden="true" />
              <span>Begin the Journey</span>
            </a>
          </div>

          <p className="universe-orbit-hint">
            <SparklesIcon size={13} color="#C79B56" aria-hidden="true" />
            <span>Drag the sphere or choose a star below to orbit MAGS</span>
          </p>
        </div>

        {/* Open central aperture for the sculpted 3D golden flame & burgundy sphere */}
        <div className="universe-spacer" aria-hidden="true" />

        {/* Live Photographic Discovery Portal */}
        <aside className="discovery-portal" aria-live="polite" aria-label="Photographic discovery portal">
          <div className="discovery-portal-media">
            <img
              key={activeDest.id}
              src={withBase(activeDest.image)}
              alt={activeDest.imageAlt}
              width={640}
              height={400}
            />
            <span className="discovery-portal-badge">{activeDest.kicker}</span>
          </div>
          <div className="discovery-portal-body">
            <h2 className="discovery-portal-title">{activeDest.name}</h2>
            <p className="discovery-portal-tagline">{activeDest.tagline}</p>
            <p className="discovery-portal-desc">{activeDest.description}</p>
            <div className="discovery-portal-foot">
              <span className="discovery-portal-chip">{activeDest.highlight}</span>
              <a href={withBase(activeDest.href)} className="editorial-link" style={{ color: 'var(--luminous-gold)', whiteSpace: 'nowrap' }}>
                <span>{activeDest.ctaLabel}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Four Interactive 3D Destination Controls: Learn, Discover, Create, Belong */}
      <div className="universe-rail-wrap">
        <div className="universe-rail" role="group" aria-label="Explore four interactive destinations in the MAGS 3D universe">
          {destinations.map((dest) => {
            const pressed = dest.id === activeDest.id;
            return (
              <button
                key={dest.id}
                type="button"
                className="dest-btn"
                aria-pressed={pressed}
                data-destination-btn={dest.id}
                onClick={() => setActiveId(dest.id)}
              >
                <span>
                  <span className="dest-btn-num">{dest.index}</span>
                  <span className="dest-btn-name">{dest.name}</span>
                </span>
                <span className="dest-btn-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
