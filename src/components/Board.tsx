import React, { useEffect, useState } from 'react';
import { BookOpen, Dices, Lock, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { CHARACTERS } from '../data/charactersData';
import { sound } from '../utils/sound';
import { QuickRulesModal } from './Modals/QuickRulesModal';
import {
  calculateBuildCost,
  calculateTakeoverCost,
} from '../utils/rentCalculator';
import {
  chooseBotAirportTarget,
  shouldBotBuyProperty,
  shouldBotPayJailFine,
  shouldBotTakeoverProperty,
  shouldBotUpgradeProperty,
} from '../utils/botLogic';
import { Tile } from './Tile';
import { Dice3D } from './Dice3D';

export const Board: React.FC = () => {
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
  const [muted, setMuted] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sound.setMuted(next);
  };

  useEffect(() => {
    if (phase === 'MOVING') {
      sound.playDiceRoll();
      const timer = setTimeout(() => {
        completeMove();
      }, 150);
      return () => clearTimeout(timer);
    }
    if (phase === 'GAME_OVER') {
      sound.playVictory();
    }
  }, [phase, completeMove]);

  // Tự động điều khiển lượt Bot AI với độ trễ 800ms
  useEffect(() => {
    if (!currentPlayer || !currentPlayer.isBot || currentPlayer.isBankrupt) return;
    if (phase === 'SETUP' || phase === 'MOVING' || phase === 'GAME_OVER') return;

    const timer = setTimeout(() => {
      if (phase === 'ROLL_DICE') {
        if (currentPlayer.inJail && shouldBotPayJailFine(currentPlayer)) {
          payJailFine();
        } else {
          rollDice();
        }
        return;
      }

      if (phase === 'BUY_OR_UPGRADE') {
        const tile = tiles[currentPlayer.position];
        const cost = calculateBuildCost(tile.price ?? 0, currentPlayer.characterId);
        if (!tile.ownerId) {
          if (shouldBotBuyProperty(currentPlayer, tile, tiles, cost)) {
            buyProperty();
          } else {
            skipAction();
          }
        } else if (tile.ownerId === currentPlayer.id) {
          if (shouldBotUpgradeProperty(currentPlayer, cost)) {
            upgradeProperty();
          } else {
            skipAction();
          }
        }
        return;
      }

      if (phase === 'TAKEOVER_PROMPT') {
        const tile = tiles[currentPlayer.position];
        const cost = calculateTakeoverCost(tile.price ?? 0, currentPlayer.characterId);
        if (shouldBotTakeoverProperty(currentPlayer, tile, tiles, cost)) {
          takeoverProperty();
        } else {
          skipAction();
        }
        return;
      }

      if (phase === 'AIRPORT_SELECT') {
        const targetId = chooseBotAirportTarget(currentPlayer, tiles);
        if (targetId !== null) {
          flyToTile(targetId);
        } else {
          skipAction();
        }
        return;
      }

      if (phase === 'CARD_MODAL') {
        resolveCard();
        return;
      }

      if (phase === 'END_TURN') {
        nextTurn();
      }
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

  const isLockedThirdJailTurn = currentPlayer.inJail && currentPlayer.jailTurns >= 2;

  return (
    <div className="h-screen w-screen bg-slate-900 flex items-center justify-center overflow-hidden p-2 relative">
      {/* Kết quả xúc xắc ở rìa đen bên ngoài để luôn dễ nhìn */}
      <div className="hidden lg:flex flex-col items-center gap-2 fixed left-5 top-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-700 rounded-2xl p-3.5 shadow-2xl z-30">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Xúc xắc
        </span>
        <div className="flex flex-col gap-2">
          <div className="w-12 h-12 rounded-xl bg-white text-slate-900 flex items-center justify-center text-2xl font-black shadow-md">
            {dice[0]}
          </div>
          <div className="w-12 h-12 rounded-xl bg-white text-slate-900 flex items-center justify-center text-2xl font-black shadow-md">
            {dice[1]}
          </div>
        </div>
        <div className="text-xs font-extrabold text-amber-400 mt-0.5">
          Tổng: {dice[0] + dice[1]}
        </div>
      </div>

      {/* Thông báo nổi bật ở rìa đen bên phải khi tới lượt Người thật */}
      {!currentPlayer.isBot && phase !== 'GAME_OVER' && (
        <div className="hidden lg:flex flex-col items-center gap-1 fixed right-5 top-1/2 -translate-y-1/2 bg-gradient-to-b from-amber-500 to-orange-600 text-white rounded-2xl px-4 py-3 shadow-2xl border-2 border-amber-300 z-30 animate-pulse">
          <span className="text-xs font-bold uppercase tracking-wider opacity-90">
            Đến lượt của bạn
          </span>
          <span className="text-base font-black">{currentPlayer.name}</span>
        </div>
      )}

      {/* Thanh công cụ góc trên-phải */}
      <div className="fixed top-3 right-3 z-40 flex items-center gap-2">
        <button
          onClick={() => setRulesOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-bold shadow-lg border border-slate-700 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
          Luật nhanh
        </button>
        <button
          onClick={toggleMute}
          title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white shadow-lg border border-slate-700 cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>
      </div>

      <QuickRulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />

      <div className="h-[96vh] aspect-square grid grid-cols-9 grid-rows-9 gap-1 bg-slate-200 p-1.5 rounded-xl shadow-2xl">
        {tiles.map((tile) => {
          const owner = tile.ownerId
            ? players.find((p) => p.id === tile.ownerId)
            : undefined;
          return (
            <Tile
              key={tile.id}
              tile={tile}
              ownerColor={owner?.color}
              playersHere={players.filter(
                (p) => !p.isBankrupt && p.position === tile.id
              )}
            />
          );
        })}

        {/* Trung tâm bàn cờ 7x7 */}
        <div className="col-start-2 col-end-9 row-start-2 row-end-9 bg-slate-50 rounded-lg border border-slate-300 p-4 flex flex-col justify-between">
          {/* Header & Player Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-lg font-extrabold text-slate-800 tracking-tight">
                🎲 Cờ Tỷ Phú Việt Nam
              </h1>
              <button
                onClick={resetGame}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-md shadow-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Chơi lại
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {players.map((p, idx) => {
                const buff = CHARACTERS.find((c) => c.id === p.characterId);
                const isTurn = idx === currentPlayerIndex && !p.isBankrupt;
                return (
                  <div
                    key={p.id}
                    className={`p-2.5 rounded-lg border bg-white shadow-xs flex items-center justify-between ${
                      p.isBankrupt
                        ? 'opacity-45 bg-slate-100 border-slate-200'
                        : isTurn
                        ? 'border-amber-400 ring-2 ring-amber-200'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        style={{ backgroundColor: p.color }}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                      >
                        {p.avatar}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-slate-800 truncate">
                            {p.name}
                          </span>
                          {p.inJail && <Lock className="w-3 h-3 text-rose-500" />}
                          {p.isBot && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded font-semibold">
                              BOT
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          ⚡ {buff?.name ?? 'Mặc định'}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-emerald-600 shrink-0 ml-2">
                      {p.isBankrupt ? 'PHÁ SẢN' : `$${p.money.toLocaleString()}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Khay Xúc xắc & Điều khiển lượt */}
          <div className="my-auto flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="mb-3">
              <Dice3D dice={dice} isRolling={phase === 'MOVING'} />
            </div>

            {phase === 'ROLL_DICE' && !currentPlayer.isBot && (
              <div className="flex items-center gap-2">
                {currentPlayer.inJail && (
                  <button
                    onClick={payJailFine}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm cursor-pointer"
                  >
                    Trả $100 ra tù
                  </button>
                )}
                {!isLockedThirdJailTurn && (
                  <button
                    onClick={() => rollDice()}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Dices className="w-4 h-4" />
                    {currentPlayer.inJail ? 'Tung cầu may' : 'Tung xúc xắc'}
                  </button>
                )}
              </div>
            )}

            {phase === 'END_TURN' && !currentPlayer.isBot && (
              <button
                onClick={nextTurn}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
              >
                {currentPlayer.doubleCount > 0 && !currentPlayer.inJail
                  ? 'Tung tiếp (Đổ Đôi!)'
                  : 'Kết thúc lượt'}
              </button>
            )}

            {(currentPlayer.isBot || (phase !== 'ROLL_DICE' && phase !== 'END_TURN')) && (
              <span className="text-xs font-semibold text-slate-500">
                {currentPlayer.isBot
                  ? `🤖 ${currentPlayer.name} đang suy nghĩ...`
                  : `Đang xử lý (${phase})...`}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
