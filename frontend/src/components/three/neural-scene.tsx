"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import { useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute, Group, IcosahedronGeometry } from "three";

function NeuralNetwork() {
  const group = useRef<Group>(null);
  const geometry = useMemo(() => {
    const base = new IcosahedronGeometry(1.13, 3);
    const vertices = base.getAttribute("position");
    const positions = new Float32Array(vertices.count * 3);
    for (let index = 0; index < vertices.count; index += 1) {
      positions[index * 3] = vertices.getX(index);
      positions[index * 3 + 1] = vertices.getY(index);
      positions[index * 3 + 2] = vertices.getZ(index);
    }
    const points = new BufferGeometry();
    points.setAttribute("position", new Float32BufferAttribute(positions, 3));
    base.dispose();
    return points;
  }, []);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.1;
    group.current.rotation.x += (pointer.y * 0.13 - group.current.rotation.x) * 0.025;
    group.current.rotation.z += (pointer.x * 0.08 - group.current.rotation.z) * 0.025;
  });

  return <group ref={group}>
    <mesh>
      <icosahedronGeometry args={[1.13, 2]} />
      <meshBasicMaterial color="#63d9ff" wireframe transparent opacity={0.23} />
    </mesh>
    <Points geometry={geometry}>
      <pointsMaterial color="#b7f1ff" size={0.025} sizeAttenuation transparent opacity={0.9} />
    </Points>
    <mesh>
      <sphereGeometry args={[0.78, 32, 32]} />
      <meshBasicMaterial color="#315a9a" transparent opacity={0.12} />
    </mesh>
    <pointLight position={[1.8, 1.6, 2]} color="#6fe5ff" intensity={1.2} distance={5} />
  </group>;
}

export default function NeuralScene() {
  return <Canvas camera={{ position: [0, 0, 3.8], fov: 42 }} dpr={[1, 1.4]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={0.55} />
    <NeuralNetwork />
  </Canvas>;
}
