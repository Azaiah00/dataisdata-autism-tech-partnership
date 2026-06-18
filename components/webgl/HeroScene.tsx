"use client";

// The cinematic hero scene. It reads a single scroll-driven `progress` value
// (0→1) and morphs the whole picture through three states:
//   0.00  DISCONNECTED — four clusters drift, no links (inertia)
//   0.55  CONNECTED    — threads shoot between nodes; clusters weave into the
//                        DataIsData monogram lattice (the connector closes the loop)
//   1.00  MOMENTUM     — the network lifts into a bridge arc with a gold keystone
// Colour travels platinum → teal across the build; gold accents the keystone.
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import * as THREE from "three";
import { buildHeroData } from "@/lib/heroGeometry";

type ProgressRef = MutableRefObject<{ value: number }>;

const PLATINUM = new THREE.Color("#EEF1F5");
const TEAL = new THREE.Color("#0E9AA3");
const GOLD = new THREE.Color("#E0A82E");

// Smooth, eased 0→1 ramp between two edges.
function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function Lattice({
  progress,
  quality,
  ambient,
}: {
  progress: ProgressRef;
  quality: "high" | "low";
  ambient: boolean;
}) {
  // Build the position keyframes + link graph once.
  const data = useMemo(
    () => buildHeroData(quality === "high" ? 200 : 90),
    [quality]
  );
  const { count, connected, disconnected, momentum, links, linkDelay, keystoneIndex } =
    data;

  const groupRef = useRef<THREE.Group>(null);
  const pointsGeo = useRef<THREE.BufferGeometry>(null);
  const pointsMat = useRef<THREE.PointsMaterial>(null);
  const linksGeo = useRef<THREE.BufferGeometry>(null);
  const linksMat = useRef<THREE.LineBasicMaterial>(null);
  const keystone = useRef<THREE.Mesh>(null);

  // Scratch buffers we mutate every frame (no per-frame allocations).
  const nodePos = useMemo(() => new Float32Array(count * 3), [count]);
  const linkPos = useMemo(
    () => new Float32Array((links.length / 2) * 2 * 3),
    [links]
  );

  // Attach the dynamic position attributes once the geometries exist.
  useEffect(() => {
    pointsGeo.current?.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePos, 3)
    );
    linksGeo.current?.setAttribute(
      "position",
      new THREE.BufferAttribute(linkPos, 3)
    );
  }, [nodePos, linkPos]);

  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const p = progress.current.value;
    const t = ambient ? state.clock.elapsedTime : 0;

    // Phase weights.
    const connect = smoothstep(0.0, 0.55, p); // clusters → lattice
    const lift = smoothstep(0.55, 1.0, p); // lattice → bridge

    // 1) Node positions: disconnected → connected → momentum (+ calming drift).
    const drift = (1 - connect) * 0.18;
    for (let i = 0; i < count; i++) {
      const o = i * 3;
      let x = disconnected[o] + (connected[o] - disconnected[o]) * connect;
      let y = disconnected[o + 1] + (connected[o + 1] - disconnected[o + 1]) * connect;
      let z = disconnected[o + 2] + (connected[o + 2] - disconnected[o + 2]) * connect;
      // gentle drift while still disconnected, fades out as they connect
      x += Math.sin(t * 0.5 + i * 1.3) * drift;
      y += Math.cos(t * 0.4 + i * 0.7) * drift;
      // lift into the bridge arc
      x += (momentum[o] - x) * lift;
      y += (momentum[o + 1] - y) * lift;
      z += (momentum[o + 2] - z) * lift;
      nodePos[o] = x;
      nodePos[o + 1] = y;
      nodePos[o + 2] = z;
    }
    if (pointsGeo.current) pointsGeo.current.attributes.position.needsUpdate = true;

    // 2) Links: each thread "shoots" from one node to its partner as it crosses
    //    its delay threshold — endpoints track the live (moving) node positions.
    const linkCount = links.length / 2;
    for (let k = 0; k < linkCount; k++) {
      const i = links[k * 2];
      const j = links[k * 2 + 1];
      const shoot = smoothstep(linkDelay[k], linkDelay[k] + 0.35, p);
      a.set(nodePos[i * 3], nodePos[i * 3 + 1], nodePos[i * 3 + 2]);
      b.set(nodePos[j * 3], nodePos[j * 3 + 1], nodePos[j * 3 + 2]);
      b.lerpVectors(a, b, shoot); // collapsed to a point until it fires
      const s = k * 6;
      linkPos[s] = a.x;
      linkPos[s + 1] = a.y;
      linkPos[s + 2] = a.z;
      linkPos[s + 3] = b.x;
      linkPos[s + 4] = b.y;
      linkPos[s + 5] = b.z;
    }
    if (linksGeo.current) linksGeo.current.attributes.position.needsUpdate = true;

    // 3) Colour travel + link opacity.
    if (pointsMat.current)
      pointsMat.current.color.copy(PLATINUM).lerp(TEAL, connect * 0.6 + lift * 0.4);
    if (linksMat.current) {
      linksMat.current.color.copy(PLATINUM).lerp(TEAL, 0.4 + connect * 0.6);
      linksMat.current.opacity = Math.min(0.85, 0.55 * connect + 0.45 * lift);
    }

    // 4) Gold keystone: rises and brightens at the apex during momentum.
    if (keystone.current) {
      const o = keystoneIndex * 3;
      keystone.current.position.set(nodePos[o], nodePos[o + 1], nodePos[o + 2]);
      const s = 0.18 * lift;
      keystone.current.scale.setScalar(s);
      (keystone.current.material as THREE.MeshBasicMaterial).opacity = lift;
    }

    // 5) Group life: mouse parallax + a slow breathing rotation.
    if (groupRef.current) {
      const mx = state.pointer.x * 0.22;
      const my = state.pointer.y * 0.16;
      groupRef.current.rotation.y +=
        (mx + (ambient ? Math.sin(t * 0.1) * 0.04 : 0) - groupRef.current.rotation.y) *
        0.05;
      groupRef.current.rotation.x += (-my - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={pointsGeo} />
        <pointsMaterial
          ref={pointsMat}
          size={0.07}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
          color={PLATINUM}
        />
      </points>

      <lineSegments>
        <bufferGeometry ref={linksGeo} />
        <lineBasicMaterial
          ref={linksMat}
          transparent
          opacity={0}
          color={TEAL}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Gold keystone — the realized win at the centre of the bridge. */}
      <mesh ref={keystone}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0} />
      </mesh>
    </group>
  );
}

// Subtle chromatic aberration that tracks scroll velocity (premium polish).
function ScrollAberration({ progress }: { progress: ProgressRef }) {
  const offset = useMemo(() => new THREE.Vector2(0, 0), []);
  const last = useRef(0);
  useFrame((_, delta) => {
    const p = progress.current.value;
    const vel = Math.abs(p - last.current) / Math.max(delta, 0.001);
    last.current = p;
    const amt = Math.min(0.0016, vel * 0.0009);
    offset.lerp(new THREE.Vector2(amt, amt), 0.2);
  });
  return <ChromaticAberration offset={offset} radialModulation={false} modulationOffset={0} />;
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0, 7);
  }, [camera]);
  return null;
}

export default function HeroScene({
  progress,
  quality = "high",
  ambient = true,
}: {
  progress: ProgressRef;
  quality?: "high" | "low";
  ambient?: boolean;
}) {
  const dpr: [number, number] = quality === "high" ? [1, 2] : [1, 1.5];
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={dpr}
      camera={{ position: [0, 0, 7], fov: 45 }}
    >
      <Rig />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 3, 4]} intensity={60} color="#0E9AA3" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#E0A82E" />

      <Lattice progress={progress} quality={quality} ambient={ambient} />

      <EffectComposer>
        <Bloom
          intensity={0.7}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.9}
          radius={0.6}
          mipmapBlur
        />
        <ScrollAberration progress={progress} />
      </EffectComposer>
    </Canvas>
  );
}
