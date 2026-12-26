import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Dices, Layers, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { Tile3D } from './Tile3D';
import { Token3D } from './Token3D';
import {
  chooseBotAirportTarget,
  shouldBotBuyProperty,
  shouldBotPayJailFine,
  shouldBotTakeoverProperty,
  shouldBotUpgradeProperty,
} from '../utils/botLogic';
import {
  calculateBuildCost,
  calculateTakeoverCost,
} from '../utils/rentCalculator';

interface Board3DProps {
  onSwitchTo2D: () => void;
}

export const Board3D: React.FC<Board3DProps> = ({ onSwitchTo2D }) => {
  const {
    phase,
    players,
    tiles,
    currentPlayerIndex,
    dice,
    rollDice,
    payJailFine,
    completeMove,
    buyProperty,
    upgradeProperty,
    takeoverProperty,
    flyToTile,
    resolveCard,
    skipAction,
    nextTurn,
    resetGame,
  } = useGameStore();

  const currentPlayer = players[currentPlayerIndex];

  useEffect(() => {
    if (phase === 'MOVING') {
      const timer = setTimeout(() => completeMove(), 150);
      return () => clearTimeout(timer);
    }
  }, [phase, completeMove]);

  useEffect(() => {
    if (!currentPlayer || !currentPlayer.isBot || currentPlayer.isBankrupt) return;
    if (phase === 'SETUP' || phase === 'MOVING' || phase === 'GAME_OVER') return;

    const timer = setTimeout(() => {
      if (phase === 'ROLL_DICE') {
        if (currentPlayer.inJail && shouldBotPayJailFine(currentPlayer)) payJailFine();
        else rollDice();
        return;
      }
      if (phase === 'BUY_OR_UPGRADE') {
        const tile = tiles[currentPlayer.position];
        const cost = calculateBuildCost(tile.price ?? 0, currentPlayer.characterId);
        if (!tile.ownerId) {
          if (shouldBotBuyProperty(currentPlayer, tile, tiles, cost)) buyProperty();
          else skipAction();
        } else if (tile.ownerId === currentPlayer.id) {
          if (shouldBotUpgradeProperty(currentPlayer, cost)) upgradeProperty();
          else skipAction();
        }
        return;
      }
      if (phase === 'TAKEOVER_PROMPT') {
        const tile = tiles[currentPlayer.position];
        const cost = calculateTakeoverCost(tile.price ?? 0, currentPlayer.characterId);
        if (shouldBotTakeoverProperty(currentPlayer, tile, tiles, cost)) takeoverProperty();
        else skipAction();
        return;
      }
      if (phase === 'AIRPORT_SELECT') {
        const targetId = chooseBotAirportTarget(currentPlayer, tiles);
        if (targetId !== null) flyToTile(targetId);
        else skipAction();
        return;
      }
      if (phase === 'CARD_MODAL') {
        resolveCard();
        return;
      }
      if (phase === 'END_TURN') nextTurn();
    }, 800);

    return () => clearTimeout(timer);
  }, [
    phase,
    currentPlayer,
    tiles,
    payJailFine,
    rollDice,
    buyProperty,
    upgradeProperty,
    takeoverProperty,
    flyToTile,
    resolveCard,
    skipAction,
    nextTurn,
  ]);

  if (!currentPlayer) return null;

  return (
    <div className="h-screen w-screen bg-slate-950 relative overflow-hidden">
      {/* HUD Top-Left: Chế độ 3D + Chuyển về 2D */}
      <div className="fixed top-4 left-4 z-30 flex items-center gap-2">
        <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-black shadow-lg">
          🎮 v2.0 — FULL 3D
        </span>
        <button
          onClick={onSwitchTo2D}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5" />
          Chế độ 2D (v1)
        </button>
        <button
          onClick={resetGame}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Chơi lại
        </button>
      </div>

      {/* HUD Top-Right: Danh sách người chơi */}
      <div className="fixed top-4 right-4 z-30 flex flex-col gap-1.5 w-60">
        {players.map((p, idx) => (
          <div
            key={p.id}
            className={`px-3 py-2 rounded-xl border flex items-center justify-between text-xs backdrop-blur-md ${
              idx === currentPlayerIndex && !p.isBankrupt
                ? 'bg-slate-800/95 border-amber-400 text-white'
                : 'bg-slate-900/80 border-slate-700 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                style={{ backgroundColor: p.color }}
                className="w-3 h-3 rounded-full inline-block"
              />
              <span className="font-bold">{p.name}</span>
            </div>
            <span className="font-extrabold text-emerald-400">
              {p.isBankrupt ? 'PHÁ SẢN' : `$${p.money.toLocaleString()}`}
            </span>
          </div>
        ))}
      </div>

      {/* HUD Bottom-Center: Xúc xắc & Nút hành động */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-slate-900/90 border border-slate-700 px-5 py-3 rounded-2xl shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2 text-white font-black text-lg">
          <span className="w-9 h-9 rounded-lg bg-white text-slate-900 flex items-center justify-center">
            {dice[0]}
          </span>
          <span className="w-9 h-9 rounded-lg bg-white text-slate-900 flex items-center justify-center">
            {dice[1]}
          </span>
        </div>

        {phase === 'ROLL_DICE' && !currentPlayer.isBot && (
          <button
            onClick={() => rollDice()}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Dices className="w-4 h-4" />
            Tung xúc xắc
          </button>
        )}

        {phase === 'END_TURN' && !currentPlayer.isBot && (
          <button
            onClick={nextTurn}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm cursor-pointer"
          >
            Kết thúc lượt
          </button>
        )}

        {currentPlayer.isBot && (
          <span className="text-xs font-bold text-amber-400">
            🤖 {currentPlayer.name} đang đi...
          </span>
        )}
      </div>

      {/* 3D Canvas */}
      <Canvas shadows camera={{ position: [0, 10, 10], fov: 45 }}>
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[8, 14, 8]} intensity={1.2} castShadow />

        {/* Mặt bàn trung tâm */}
        <mesh receiveShadow position={[0, -0.05, 0]}>
          <boxGeometry args={[10.5, 0.1, 10.5]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>

        {tiles.map((tile) => {
          const owner = tile.ownerId ? players.find((p) => p.id === tile.ownerId) : undefined;
          return <Tile3D key={tile.id} tile={tile} ownerColor={owner?.color} />;
        })}

        {players
          .filter((p) => !p.isBankrupt)
          .map((p, idx) => {
            const tile = tiles[p.position];
            const tileX = (tile.col - 5) * 1.15;
            const tileZ = (tile.row - 5) * 1.15;
            const offsets = [
              [-0.22, -0.22],
              [0.22, -0.22],
              [-0.22, 0.22],
              [0.22, 0.22],
            ];
            const [ox, oz] = offsets[idx % 4];
            return (
              <Token3D
                key={p.id}
                player={p}
                tileX={tileX}
                tileZ={tileZ}
                offsetX={ox}
                offsetZ={oz}
              />
            );
          })}

        <OrbitControls maxPolarAngle={Math.PI / 2.2} minDistance={6} maxDistance={20} />
      </Canvas>
    </div>
  );
};
