import React from 'react';
import type { Player } from '../types/game';

interface Token3DProps {
  player: Player;
  offsetX: number;
  offsetZ: number;
  tileX: number;
  tileZ: number;
}

export const Token3D: React.FC<Token3DProps> = ({
  player,
  offsetX,
  offsetZ,
  tileX,
  tileZ,
}) => {
  const isHuman = !player.isBot;

  return (
    <group position={[tileX + offsetX, isHuman ? 0.35 : 0.25, tileZ + offsetZ]}>
      {/* Thân quân cờ */}
      <mesh castShadow>
        <cylinderGeometry args={[isHuman ? 0.14 : 0.1, isHuman ? 0.18 : 0.13, isHuman ? 0.45 : 0.3, 16]} />
        <meshStandardMaterial color={player.color} roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Đầu quân cờ */}
      <mesh position={[0, isHuman ? 0.3 : 0.2, 0]} castShadow>
        <sphereGeometry args={[isHuman ? 0.12 : 0.08, 16, 16]} />
        <meshStandardMaterial
          color={isHuman ? '#fbbf24' : player.color}
          emissive={isHuman ? '#f59e0b' : '#000000'}
          emissiveIntensity={isHuman ? 0.4 : 0}
        />
      </mesh>
    </group>
  );
};
