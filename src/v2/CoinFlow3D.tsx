import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Player, Tile } from '../types/game';

interface CoinFlow3DProps {
  players: Player[];
  tiles: Tile[];
}

interface CoinBurst {
  id: number;
  from: [number, number, number];
  to: [number, number, number];
  progress: number;
}

export const CoinFlow3D: React.FC<CoinFlow3DProps> = ({ players, tiles }) => {
  const prevMoneyRef = useRef<Record<string, number>>({});
  const [bursts, setBursts] = useState<CoinBurst[]>([]);

  useEffect(() => {
    const losers: Player[] = [];
    const gainers: Player[] = [];

    for (const p of players) {
      const prev = prevMoneyRef.current[p.id];
      if (prev !== undefined && prev !== p.money) {
        if (p.money < prev) losers.push(p);
        else gainers.push(p);
      }
      prevMoneyRef.current[p.id] = p.money;
    }

    if (losers.length > 0 || gainers.length > 0) {
      const getPos = (p?: Player): [number, number, number] => {
        if (!p) return [0, 0.5, 0];
        const t = tiles[p.position];
        return [(t.col - 5) * 1.15, 0.5, (t.row - 5) * 1.15];
      };

      const from = getPos(losers[0]);
      const to = getPos(gainers[0]);

      setBursts((old) => [
        ...old.slice(-4),
        { id: Date.now() + Math.random(), from, to, progress: 0 },
      ]);
    }
  }, [players, tiles]);

  useFrame((_, delta) => {
    setBursts((old) =>
      old
        .map((b) => ({ ...b, progress: b.progress + delta * 1.6 }))
        .filter((b) => b.progress < 1)
    );
  });

  return (
    <group>
      {bursts.map((b) => {
        const t = b.progress;
        const x = THREE.MathUtils.lerp(b.from[0], b.to[0], t);
        const z = THREE.MathUtils.lerp(b.from[2], b.to[2], t);
        const y = 0.5 + Math.sin(t * Math.PI) * 1.8;
        return (
          <mesh key={b.id} position={[x, y, z]} rotation={[t * 10, t * 8, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.05, 16]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.6} metalness={0.6} />
          </mesh>
        );
      })}
    </group>
  );
};
