import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Environment,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const ACCENT = "#7dffb2";
const ACCENT_DEEP = "#0e2a1f";

function Core() {
  const matRef = useRef<any>(null);
  const inner = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const lat = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.distort =
        0.22 + Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y += delta * 0.08;
      inner.current.rotation.x += delta * 0.04;
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.06;
    }
    if (lat.current) {
      lat.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <Float speed={0.6} rotationIntensity={0.12} floatIntensity={0.5}>
      {/* solid distorted core (very dim) */}
      <mesh ref={inner} scale={1.0}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          ref={matRef}
          color={ACCENT_DEEP}
          emissive={ACCENT}
          emissiveIntensity={0.08}
          roughness={0.55}
          metalness={0.85}
          distort={0.22}
          speed={1.4}
        />
      </mesh>
      {/* tessellated wireframe */}
      <mesh ref={wire} scale={1.06}>
        <icosahedronGeometry args={[1, 6]} />
        <meshBasicMaterial wireframe color={ACCENT} transparent opacity={0.18} />
      </mesh>
      {/* lat-long lines for instrument feel */}
      <group ref={lat}>
        <mesh>
          <sphereGeometry args={[1.12, 24, 16]} />
          <meshBasicMaterial wireframe color={ACCENT} transparent opacity={0.06} />
        </mesh>
      </group>
    </Float>
  );
}

function ThinRing({
  radius,
  tilt = 0,
  opacity = 0.3,
  thickness = 0.005,
}: {
  radius: number;
  tilt?: number;
  opacity?: number;
  thickness?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.04;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, thickness, 16, 240]} />
      <meshBasicMaterial
        color={ACCENT}
        transparent
        opacity={opacity}
        toneMapped={false}
      />
    </mesh>
  );
}

function MarkerOnSurface({
  phi,
  theta,
  radius = 1.06,
}: {
  phi: number;
  theta: number;
  radius?: number;
}) {
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.6 + phi * 6) * 0.25;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={[x, y, z]}>
      <sphereGeometry args={[0.022, 12, 12]} />
      <meshBasicMaterial color={ACCENT} toneMapped={false} />
    </mesh>
  );
}

function OrbitDot({
  radius,
  speed,
  offset,
  size = 0.04,
}: {
  radius: number;
  speed: number;
  offset: number;
  size?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 1.1 + offset) * 0.18;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={ACCENT} toneMapped={false} />
    </mesh>
  );
}

function Markers() {
  // Deterministic surface points so it doesn't feel chaotic
  const points = useMemo(
    () => [
      { phi: 1.1, theta: 0.4 },
      { phi: 0.7, theta: 2.2 },
      { phi: 1.6, theta: 4.6 },
      { phi: 2.0, theta: 1.2 },
      { phi: 1.3, theta: 5.4 },
      { phi: 0.4, theta: 3.1 },
      { phi: 2.4, theta: 2.8 },
    ],
    [],
  );
  return (
    <group>
      {points.map((p, i) => (
        <MarkerOnSurface key={i} phi={p.phi} theta={p.theta} />
      ))}
    </group>
  );
}

export default function CoreScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 9], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#03040a"]} />
      <fog attach="fog" args={["#03040a", 5, 14]} />

      <ambientLight intensity={0.12} />
      <pointLight position={[5, 4, 6]} color={ACCENT} intensity={0.55} />
      <pointLight position={[-5, -2, 3]} color={"#9fbcff"} intensity={0.18} />

      <group position={[0, -0.05, 0]}>
        <Core />
        <Markers />

        <ThinRing radius={1.7} opacity={0.28} />
        <ThinRing radius={2.2} tilt={Math.PI / 6} opacity={0.16} />
        <ThinRing radius={2.7} tilt={-Math.PI / 9} opacity={0.1} />

        <OrbitDot radius={1.7} speed={0.45} offset={0} size={0.04} />
        <OrbitDot radius={1.7} speed={0.45} offset={Math.PI} size={0.025} />
        <OrbitDot radius={2.2} speed={-0.32} offset={1.2} size={0.03} />
        <OrbitDot radius={2.7} speed={0.22} offset={2.4} size={0.025} />
      </group>

      <Sparkles
        count={60}
        scale={[12, 7, 6]}
        size={1.1}
        speed={0.18}
        color={"#ffffff"}
        opacity={0.25}
      />

      <Environment preset="night" />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.35}
          luminanceThreshold={0.65}
          luminanceSmoothing={0.7}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
