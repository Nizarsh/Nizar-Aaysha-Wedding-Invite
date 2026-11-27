import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";

function Dust({ count, reduce }) {
  const ref = useRef(null);
  const { positions, colors, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    const palette = [[0.84, 0.73, 0.51], [0.85, 0.66, 0.68], [0.78, 0.68, 0.75]];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      const tint = palette[i % palette.length];
      colors.set(tint, i * 3);
      speeds[i] = 0.018 + Math.random() * 0.025;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, colors, speeds, phases };
  }, [count]);

  useFrame(({ clock }, dt) => {
    if (reduce || !ref.current) return;
    const attribute = ref.current.geometry.attributes.position;
    const points = attribute.array;
    const step = Math.min(dt, 0.05);
    const time = clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      const offset = i * 3;
      points[offset + 1] += speeds[i] * step;
      points[offset] += Math.sin(time * 0.18 + phases[i]) * step * 0.018;
      if (points[offset + 1] > 4) points[offset + 1] = -4;
    }
    attribute.needsUpdate = true;
    ref.current.rotation.y = Math.sin(time * 0.08) * 0.035;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial vertexColors size={0.045} sizeAttenuation transparent opacity={0.52} depthWrite={false} />
    </points>
  );
}

export default function Particles() {
  const reduce = useReducedMotion();
  const count = typeof window !== "undefined" && window.innerWidth < 640 ? 28 : 52;
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 5] }} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }} frameloop={reduce ? "demand" : "always"}>
        <Dust count={count} reduce={reduce} />
      </Canvas>
    </div>
  );
}
