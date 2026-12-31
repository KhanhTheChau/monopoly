import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Player, Tile } from '../types/game';

interface Token3DProps {
  player: Player;
  tiles: Tile[];
  offsetX: number;
  offsetZ: number;
}

export const Token3D: React.FC<Token3DProps> = ({
  player,
  tiles,
  offsetX,
  offsetZ,
}) => {
  const isHuman = !player.isBot;
  const groupRef = useRef<THREE.Group>(null);
  const currentPosRef = useRef<number>(player.position);
  const hopProgressRef = useRef<number>(1);
  const fromTileRef = useRef<number>(player.position);
  const toTileRef = useRef<number>(player.position);

  useEffect(() => {
    if (player.position !== currentPosRef.current) {
      fromTileRef.current = currentPosRef.current;
      toTileRef.current = (currentPosRef.current + 1) % 32;
      hopProgressRef.current = 0;
    }
  }, [player.position]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const baseY = isHuman ? 0.35 : 0.25;

    if (currentPosRef.current !== player.position) {
      hopProgressRef.current = Math.min(1, hopProgressRef.current + delta * 5.5);
      const t = hopProgressRef.current;

      const fromTile = tiles[fromTileRef.current];
      const toTile = tiles[toTileRef.current];
      const fx = (fromTile.col - 5) * 1.15 + offsetX;
      const fz = (fromTile.row - 5) * 1.15 + offsetZ;
      const tx = (toTile.col - 5) * 1.15 + offsetX;
      const tz = (toTile.row - 5) * 1.15 + offsetZ;

      groupRef.current.position.x = THREE.MathUtils.lerp(fx, tx, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(fz, tz, t);
      // Nhảy Parabol
      groupRef.current.position.y = baseY + Math.sin(t * Math.PI) * 0.65;

      // Squash & Stretch nhẹ
      const stretch = 1 + Math.sin(t * Math.PI) * 0.18;
      const squash = 1 / Math.sqrt(stretch);
      groupRef.current.scale.set(squash, stretch, squash);

      if (t >= 1) {
        currentPosRef.current = toTileRef.current;
        if (currentPosRef.current !== player.position) {
          fromTileRef.current = currentPosRef.current;
          toTileRef.current = (currentPosRef.current + 1) % 32;
          hopProgressRef.current = 0;
        } else {
          groupRef.current.scale.set(1, 1, 1);
          groupRef.current.position.y = baseY;
        }
      }
    }
  });

  const initTile = tiles[player.position];
  const initX = (initTile.col - 5) * 1.15 + offsetX;
  const initZ = (initTile.row - 5) * 1.15 + offsetZ;

  return (
    <group ref={groupRef} position={[initX, isHuman ? 0.35 : 0.25, initZ]}>
      <mesh castShadow>
        <cylinderGeometry args={[isHuman ? 0.14 : 0.1, isHuman ? 0.18 : 0.13, isHuman ? 0.45 : 0.3, 16]} />
        <meshStandardMaterial color={player.color} roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, isHuman ? 0.3 : 0.2, 0]} castShadow>
        <sphereGeometry args={[isHuman ? 0.12 : 0.08, 16, 16]} />
        <meshStandardMaterial
          color={isHuman ? '#fbbf24' : player.color}
          emissive={isHuman ? '#f59e0b' : '#000000'}
          emissiveIntensity={isHuman ? 0.45 : 0}
        />
      </mesh>
    </group>
  );
};
