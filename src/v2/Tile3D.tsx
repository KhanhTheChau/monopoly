import React from 'react';
import { Text } from '@react-three/drei';
import type { ColorGroup, Tile } from '../types/game';

interface Tile3DProps {
  tile: Tile;
  ownerColor?: string;
}

const COLOR_HEX: Record<ColorGroup, string> = {
  brown: '#92400e',
  lightblue: '#38bdf8',
  pink: '#ec4899',
  orange: '#f97316',
  red: '#dc2626',
  yellow: '#facc15',
  green: '#059669',
  darkblue: '#1e40af',
};

export const Tile3D: React.FC<Tile3DProps> = ({ tile, ownerColor }) => {
  const x = (tile.col - 5) * 1.15;
  const z = (tile.row - 5) * 1.15;

  const baseColor =
    tile.type === 'RESORT'
      ? '#ccfbf1'
      : tile.type === 'GO'
      ? '#d1fae5'
      : tile.type === 'GO_TO_JAIL'
      ? '#ffe4e6'
      : '#ffffff';

  return (
    <group position={[x, 0, z]}>
      {/* Nền ô đất 3D */}
      <mesh receiveShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[1.05, 0.1, 1.05]} />
        <meshStandardMaterial color={baseColor} roughness={0.6} />
      </mesh>

      {/* Viền màu chủ sở hữu */}
      {ownerColor && (
        <mesh position={[0, 0.11, 0]}>
          <boxGeometry args={[1.06, 0.02, 1.06]} />
          <meshStandardMaterial color={ownerColor} />
        </mesh>
      )}

      {/* Thanh màu nhóm đất */}
      {tile.colorGroup && (
        <mesh position={[0, 0.12, -0.38]}>
          <boxGeometry args={[1.0, 0.04, 0.22]} />
          <meshStandardMaterial color={COLOR_HEX[tile.colorGroup]} />
        </mesh>
      )}

      {/* Tên ô */}
      <Text
        position={[0, 0.13, 0.05]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.11}
        maxWidth={0.95}
        textAlign="center"
        color="#0f172a"
      >
        {tile.name}
      </Text>

      {/* Nhà Cấp 1 */}
      {tile.level === 1 && ownerColor && (
        <mesh position={[0.28, 0.24, 0.28]} castShadow>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial color={ownerColor} />
        </mesh>
      )}

      {/* Biểu tượng Cấp 2 (Landmark) */}
      {tile.level === 2 && ownerColor && (
        <group position={[0.28, 0.35, 0.28]}>
          <mesh castShadow>
            <coneGeometry args={[0.2, 0.5, 4]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.35}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
