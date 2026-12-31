import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface Dice3DSceneProps {
  dice: [number, number];
  isRolling: boolean;
}

const FACE_ROTATIONS: Record<number, [number, number, number]> = {
  1: [0, 0, 0],                   // +Y là mặt 1
  6: [Math.PI, 0, 0],             // -Y là mặt 6
  2: [-Math.PI / 2, 0, 0],        // +Z là mặt 2
  5: [Math.PI / 2, 0, 0],         // -Z là mặt 5
  3: [0, 0, Math.PI / 2],         // +X là mặt 3
  4: [0, 0, -Math.PI / 2],        // -X là mặt 4
};

const PIP_POSITIONS: Record<number, [number, number, number][]> = {
  1: [[0, 0.26, 0]],
  6: [
    [-0.12, -0.26, -0.12], [0.12, -0.26, -0.12],
    [-0.12, -0.26, 0], [0.12, -0.26, 0],
    [-0.12, -0.26, 0.12], [0.12, -0.26, 0.12],
  ],
  2: [[-0.12, 0.12, 0.26], [0.12, -0.12, 0.26]],
  5: [
    [-0.12, 0.12, -0.26], [0.12, 0.12, -0.26],
    [0, 0, -0.26],
    [-0.12, -0.12, -0.26], [0.12, -0.12, -0.26],
  ],
  3: [[0.26, 0.12, -0.12], [0.26, 0, 0], [0.26, -0.12, 0.12]],
  4: [
    [-0.26, 0.12, -0.12], [-0.26, 0.12, 0.12],
    [-0.26, -0.12, -0.12], [-0.26, -0.12, 0.12],
  ],
};

const SingleDie: React.FC<{
  value: number;
  baseX: number;
  isRolling: boolean;
  isDouble: boolean;
}> = ({ value, baseX, isRolling, isDouble }) => {
  const groupRef = useRef<THREE.Group>(null);
  const animProgress = useRef(1);

  useEffect(() => {
    if (isRolling) {
      animProgress.current = 0;
    }
  }, [isRolling, value]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (animProgress.current < 1) {
      animProgress.current = Math.min(1, animProgress.current + delta * 1.8);
      const t = animProgress.current;
      // Nảy 2 nhịp theo Parabol giảm dần
      const bounce = Math.abs(Math.sin(t * Math.PI * 2.5)) * (1 - t) * 1.2;
      groupRef.current.position.y = 0.32 + bounce;
      groupRef.current.rotation.x += delta * 14 * (1 - t);
      groupRef.current.rotation.y += delta * 12 * (1 - t);
    } else {
      const target = FACE_ROTATIONS[value] ?? [0, 0, 0];
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0.32, 0.25);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, target[0], 0.25);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, target[1], 0.25);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, target[2], 0.25);
    }
  });

  return (
    <group ref={groupRef} position={[baseX, 0.32, 0.8]}>
      <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.08} smoothness={4} castShadow>
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.25}
          emissive={isDouble ? '#fbbf24' : '#000000'}
          emissiveIntensity={isDouble ? 0.35 : 0}
        />
      </RoundedBox>
      {(Object.entries(PIP_POSITIONS) as [string, [number, number, number][]][]).map(
        ([face, pips]) =>
          pips.map((pos, idx) => (
            <mesh key={`${face}_${idx}`} position={pos}>
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshStandardMaterial color={face === '1' ? '#ef4444' : '#0f172a'} />
            </mesh>
          ))
      )}
    </group>
  );
};

export const Dice3DScene: React.FC<Dice3DSceneProps> = ({ dice, isRolling }) => {
  const isDouble = dice[0] === dice[1];

  return (
    <group>
      <SingleDie value={dice[0]} baseX={-0.45} isRolling={isRolling} isDouble={isDouble} />
      <SingleDie value={dice[1]} baseX={0.45} isRolling={isRolling} isDouble={isDouble} />
      {isDouble && (
        <mesh position={[0, 0.08, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.85, 1.05, 32]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.75} />
        </mesh>
      )}
    </group>
  );
};
