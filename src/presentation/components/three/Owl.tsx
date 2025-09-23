import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface OwlProps {
  position?: [number, number, number];
}

export function Owl({ position = [0, 0, 0] }: OwlProps) {
  const ref = useRef<Mesh>(null);

  useFrame(state => {
    if (ref.current) {
      // Subtle floating animation
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      // Gentle head rotation
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Body */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color='#8b5a2b' />
      </mesh>

      {/* Eyes */}
      <mesh position={[0.25, 0.15, 0.7]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color='#000' />
      </mesh>
      <mesh position={[-0.25, 0.15, 0.7]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color='#000' />
      </mesh>

      {/* Beak */}
      <mesh position={[0, -0.1, 0.7]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.08, 0.2, 16]} />
        <meshStandardMaterial color='#ffd700' />
      </mesh>

      {/* Wings */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.4, 0.1, 0.8]} />
        <meshStandardMaterial color='#6b4c2b' />
      </mesh>
      <mesh position={[-0.5, 0, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.4, 0.1, 0.8]} />
        <meshStandardMaterial color='#6b4c2b' />
      </mesh>
    </group>
  );
}
