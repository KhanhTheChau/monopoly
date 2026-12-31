import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import type { ColorGroup, Tile } from '../types/game';

interface Tile3DProps {
  tile: Tile;
  ownerColor?: string;
  isCurrentPlayerHere?: boolean;
}

const COLOR_HEX: Record<ColorGroup, string> = {
  brown: '#92400e',
  lightblue: '#38bdf8',
  pink: '#ec4899',
  orange: '#f97316',
  red: '#ef4444',
  yellow: '#facc15',
  green: '#10b981',
  darkblue: '#2563eb',
};

const Building3D: React.FC<{
  level: 1 | 2;
  isResort: boolean;
  ownerColor: string;
}> = ({ level, isResort, ownerColor }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const dropProgress = useRef(0);

  useEffect(() => {
    dropProgress.current = 0;
  }, [level, ownerColor]);

  useFrame((_, delta) => {
    if (groupRef.current && dropProgress.current < 1) {
      dropProgress.current = Math.min(1, dropProgress.current + delta * 3.5);
      const t = dropProgress.current;
      // Hiệu ứng rơi nảy nhẹ (back.out)
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const easeOutBack = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      groupRef.current.position.y = THREE.MathUtils.lerp(1.4, 0.15, easeOutBack);
      groupRef.current.scale.setScalar(Math.max(0.2, easeOutBack));
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.5;
    }
  });

  if (isResort) {
    return (
      <group ref={groupRef} position={[0.28, 0.15, 0.28]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 0.3, 8]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        <mesh position={[0, 0.32, 0]} castShadow>
          <coneGeometry args={[0.2, 0.22, 6]} />
          <meshStandardMaterial color="#10b981" roughness={0.4} />
        </mesh>
      </group>
    );
  }

  if (level === 1) {
    return (
      <group ref={groupRef} position={[0.28, 0.15, 0.28]}>
        <RoundedBox args={[0.24, 0.2, 0.24]} radius={0.03} smoothness={2} position={[0, 0.1, 0]} castShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.27, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.2, 0.18, 4]} />
          <meshStandardMaterial color={ownerColor} roughness={0.35} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[0.28, 0.15, 0.28]}>
      {/* Bệ phát sáng */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.08, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
      {/* Tháp Biểu tượng 2 tầng */}
      <RoundedBox args={[0.24, 0.32, 0.24]} radius={0.03} smoothness={2} position={[0, 0.22, 0]} castShadow>
        <meshStandardMaterial color={ownerColor} roughness={0.25} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.48, 0]} castShadow>
        <coneGeometry args={[0.16, 0.24, 4]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.6} metalness={0.5} />
      </mesh>
      {/* Vòng hào quang xoay */}
      <mesh ref={ringRef} position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.26, 0.32, 24]} />
        <meshBasicMaterial color="#fef08a" transparent opacity={0.85} />
      </mesh>
    </group>
  );
};

export const Tile3D: React.FC<Tile3DProps> = ({
  tile,
  ownerColor,
  isCurrentPlayerHere = false,
}) => {
  const x = (tile.col - 5) * 1.15;
  const z = (tile.row - 5) * 1.15;

  const baseColor =
    tile.type === 'RESORT'
      ? '#ccfbf1'
      : tile.type === 'GO'
      ? '#dcfce7'
      : tile.type === 'GO_TO_JAIL'
      ? '#ffe4e6'
      : tile.type === 'AIRPORT'
      ? '#e0f2fe'
      : tile.type === 'CHANCE'
      ? '#fef3c7'
      : tile.type === 'CHEST'
      ? '#e0e7ff'
      : '#f8fafc';

  return (
    <group position={[x, 0, z]}>
      <RoundedBox args={[1.06, 0.14, 1.06]} radius={0.05} smoothness={4} receiveShadow castShadow position={[0, 0.07, 0]}>
        <meshStandardMaterial
          color={baseColor}
          roughness={0.38}
          metalness={0.05}
          emissive={isCurrentPlayerHere ? '#fbbf24' : ownerColor ?? '#000000'}
          emissiveIntensity={isCurrentPlayerHere ? 0.28 : ownerColor ? 0.12 : 0}
        />
      </RoundedBox>

      {ownerColor && (
        <RoundedBox args={[1.08, 0.04, 1.08]} radius={0.04} smoothness={2} position={[0, 0.13, 0]}>
          <meshStandardMaterial color={ownerColor} emissive={ownerColor} emissiveIntensity={0.35} roughness={0.3} />
        </RoundedBox>
      )}

      {tile.colorGroup && (
        <RoundedBox args={[0.96, 0.05, 0.22]} radius={0.03} smoothness={2} position={[0, 0.15, -0.37]}>
          <meshStandardMaterial color={COLOR_HEX[tile.colorGroup]} roughness={0.35} />
        </RoundedBox>
      )}

      <Text
        position={[0, 0.155, 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.105}
        maxWidth={0.94}
        textAlign="center"
        color="#0f172a"
        fontWeight={700}
      >
        {tile.name}
      </Text>

      {(tile.price || tile.taxAmount) && (
        <Text
          position={[0, 0.155, 0.34]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.1}
          textAlign="center"
          color={tile.taxAmount ? '#e11d48' : '#059669'}
          fontWeight={800}
        >
          {tile.taxAmount ? `-$${tile.taxAmount}` : `$${tile.price}`}
        </Text>
      )}

      {tile.level > 0 && ownerColor && (
        <Building3D
          level={tile.level as 1 | 2}
          isResort={tile.type === 'RESORT'}
          ownerColor={ownerColor}
        />
      )}
    </group>
  );
};
