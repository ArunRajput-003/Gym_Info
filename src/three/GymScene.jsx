
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import { useRef } from 'react';

function Dumbbell() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.35;
      group.current.rotation.x =
        Math.sin(state.pointer.y * 0.5) * 0.15;
      group.current.rotation.z =
        Math.sin(state.pointer.x * 0.5) * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={group} rotation={[0.3, 0, -0.25]}>

        {/* Main chrome handle */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.065, 0.065, 1.5, 32]} />
          <meshStandardMaterial
            color="#bcbcbc"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>

        {/* Left weight plate */}
        <mesh position={[-0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.43, 0.43, 0.22, 64]} />
          <meshStandardMaterial
            color="#242424"
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>

        {/* Right weight plate */}
        <mesh position={[0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.43, 0.43, 0.22, 64]} />
          <meshStandardMaterial
            color="#242424"
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>

        {/* Gold inner collars */}
        {[-0.62, 0.62].map((x) => (
          <mesh
            key={x}
            position={[x, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.15, 0.15, 0.04, 48]} />
            <meshStandardMaterial
              color="#d6a64f"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Gold center details */}
        {[-0.9, 0.9].map((x) => (
          <mesh
            key={x}
            position={[x, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.13, 0.13, 0.025, 48]} />
            <meshStandardMaterial
              color="#d6a64f"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function GymScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[3, 4, 5]}
        intensity={3}
        color="#ffffff"
      />

      <pointLight
        position={[-3, 2, 2]}
        intensity={35}
        color="#d6a64f"
      />

      <pointLight
        position={[3, -2, -2]}
        intensity={20}
        color="#ffffff"
      />

      <Dumbbell />

      <ContactShadows
        position={[0, -1.1, 0]}
        opacity={0.35}
        scale={4}
        blur={2}
      />
    </Canvas>
  );
}

