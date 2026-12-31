import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, RoundedBox, Text } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Bot, Compass, Dices, Layers, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { Tile3D } from './Tile3D';
import { Token3D } from './Token3D';
import { Dice3DScene } from './Dice3DScene';
import { CoinFlow3D } from './CoinFlow3D';
import { SkillCutIn } from './SkillCutIn';
import { sound } from '../utils/sound';
import { CHARACTERS } from '../data/charactersData';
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
    logs,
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
  const humanPlayer = players.find((p) => !p.isBot) ?? players[0];
  const humanChar = CHARACTERS.find((c) => c.id === humanPlayer?.characterId);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [skillBanner, setSkillBanner] = useState<{
    id: number;
    playerName: string;
    skillName: string;
    color: string;
  } | null>(null);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (phase === 'MOVING') {
      sound.playDiceRoll();
      if (dice[0] === dice[1]) {
        setSkillBanner({
          id: Date.now(),
          playerName: currentPlayer?.name ?? '',
          skillName: 'ĐỔ ĐÔI! +1 LƯỢT',
          color: currentPlayer?.color ?? '#fbbf24',
        });
        setTimeout(() => setSkillBanner(null), 900);
      }
      const timer = setTimeout(() => completeMove(), 150);
      return () => clearTimeout(timer);
    }
    if (phase === 'TAKEOVER_PROMPT') {
      setShake(true);
      setTimeout(() => setShake(false), 300);
    }
    if (phase === 'GAME_OVER') {
      sound.playVictory();
      setShake(true);
      setTimeout(() => setShake(false), 300);
    }
  }, [phase, completeMove, dice, currentPlayer]);

  // Kích hoạt Skill Cut-in khi có log BUFF mới của người chơi
  const lastLogIdRef = useRef<string | null>(null);
  useEffect(() => {
    const lastLog = logs[logs.length - 1];
    if (!lastLog || lastLog.id === lastLogIdRef.current) return;
    lastLogIdRef.current = lastLog.id;

    if (lastLog.type === 'BUFF' && humanPlayer && lastLog.message.includes(humanPlayer.name)) {
      setSkillBanner({
        id: Date.now(),
        playerName: humanPlayer.name,
        skillName: lastLog.message.replace(/^[^\s]+\s/, ''),
        color: humanPlayer.color,
      });
      setTimeout(() => setSkillBanner(null), 1100);
    }
  }, [logs, humanPlayer]);

  useEffect(() => {
    if (!currentPlayer || (!currentPlayer.isBot && !autoPlay) || currentPlayer.isBankrupt) return;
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
    autoPlay,
  ]);

  if (!currentPlayer) return null;

  return (
    <div
      className={`h-screen w-screen bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100 relative overflow-hidden ${
        shake ? 'animate-pulse' : ''
      }`}
    >
      <SkillCutIn banner={skillBanner} />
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
          onClick={() => controlsRef.current?.reset()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-amber-300 hover:text-white text-xs font-bold border border-slate-700 cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5" />
          Reset góc nhìn
        </button>
        <button
          onClick={() => setAutoPlay((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
            autoPlay
              ? 'bg-emerald-600 text-white border-emerald-400'
              : 'bg-slate-800 text-slate-200 hover:text-white border-slate-700'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          Auto: {autoPlay ? 'BẬT' : 'TẮT'}
        </button>
        <button
          onClick={resetGame}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Chơi lại
        </button>
      </div>

      {/* Thẻ Nhân vật & 4 Kỹ năng ở góc trên-trái (dưới thanh công cụ) */}
      {humanPlayer && (
        <div className="hidden lg:flex flex-col gap-2 fixed top-14 left-4 bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 shadow-2xl z-30 w-56 backdrop-blur-md">
          <div className="flex items-center gap-2.5 border-b border-slate-700 pb-2.5">
            <div
              style={{ backgroundColor: humanPlayer.color }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm border-2 border-amber-300 shadow-md shrink-0"
            >
              {humanPlayer.avatar}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-white truncate">{humanPlayer.name}</div>
              <div className="text-[11px] font-bold text-amber-400 truncate">
                ⚡ {humanChar?.name ?? 'Mặc định'}
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-[11px]">
            {[
              { label: '30% về Ô 0 khi xây', active: Boolean(humanChar?.returnToGoOnBuildChance) },
              { label: '30% chỉnh xúc xắc ±1', active: Boolean(humanChar?.diceAdjustChance) },
              { label: '30% đặt keo dính', active: Boolean(humanChar?.stickyTrapChance) },
              { label: '20% tự lên Biểu tượng', active: Boolean(humanChar?.autoLandmarkChance) },
              { label: 'Trộm 10% khi vượt mặt', active: Boolean(humanChar?.stealOnPassPercent) },
            ].map((skill) => (
              <div
                key={skill.label}
                className={`flex items-center justify-between px-2 py-1 rounded-lg ${
                  skill.active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                    : 'bg-slate-950/60 text-slate-400'
                }`}
              >
                <span>{skill.label}</span>
                <span>{skill.active ? '✅' : '⬜'}</span>
              </div>
            ))}
          </div>
        </div>
      )}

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
      <Canvas shadows camera={{ position: [0, 12, 12], fov: 40 }}>
        <hemisphereLight args={['#ffffff', '#bae6fd', 0.7]} />
        <directionalLight
          position={[10, 16, 10]}
          intensity={1.35}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
        />
        <Environment preset="city" environmentIntensity={0.35} />

        {/* Đế bàn cờ bo góc có độ dày */}
        <RoundedBox args={[11.2, 0.4, 11.2]} radius={0.25} smoothness={4} receiveShadow castShadow position={[0, -0.2, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.1} />
        </RoundedBox>

        {/* Mặt trong bàn cờ */}
        <RoundedBox args={[7.7, 0.08, 7.7]} radius={0.15} smoothness={4} receiveShadow position={[0, 0.02, 0]}>
          <meshStandardMaterial color="#0f766e" roughness={0.45} />
        </RoundedBox>

        {/* Logo chữ 3D giữa bàn cờ */}
        <Text
          position={[0, 0.08, 0]}
          rotation={[-Math.PI / 2, 0, -Math.PI / 6]}
          fontSize={0.58}
          color="#fef08a"
          anchorX="center"
          anchorY="middle"
          fontWeight={800}
        >
          CỜ TỶ PHÚ VN
        </Text>

        {/* Chồng thẻ Cơ Hội 3D */}
        <group position={[-1.9, 0.16, -1.9]} rotation={[0, Math.PI / 4, 0]}>
          <RoundedBox args={[1.25, 0.2, 0.85]} radius={0.05} smoothness={3} castShadow>
            <meshStandardMaterial color="#f59e0b" roughness={0.35} />
          </RoundedBox>
          <Text position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.15} color="#ffffff" fontWeight={700}>
            CƠ HỘI
          </Text>
        </group>

        {/* Chồng thẻ Khí Vận 3D */}
        <group position={[1.9, 0.16, 1.9]} rotation={[0, Math.PI / 4, 0]}>
          <RoundedBox args={[1.25, 0.2, 0.85]} radius={0.05} smoothness={3} castShadow>
            <meshStandardMaterial color="#6366f1" roughness={0.35} />
          </RoundedBox>
          <Text position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.15} color="#ffffff" fontWeight={700}>
            KHÍ VẬN
          </Text>
        </group>

        {tiles.map((tile) => {
          const owner = tile.ownerId ? players.find((p) => p.id === tile.ownerId) : undefined;
          return (
            <Tile3D
              key={tile.id}
              tile={tile}
              ownerColor={owner?.color}
              isCurrentPlayerHere={currentPlayer.position === tile.id}
            />
          );
        })}

        <Dice3DScene dice={dice} isRolling={phase === 'MOVING'} />
        <CoinFlow3D players={players} tiles={tiles} />

        {players
          .filter((p) => !p.isBankrupt)
          .map((p, idx) => {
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
                tiles={tiles}
                offsetX={ox}
                offsetZ={oz}
              />
            );
          })}

        <OrbitControls
          ref={controlsRef}
          minPolarAngle={0.3}
          maxPolarAngle={Math.PI / 2.3}
          minDistance={8}
          maxDistance={22}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
};
