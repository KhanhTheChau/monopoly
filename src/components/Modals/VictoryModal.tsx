import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import type { WinCondition } from '../../types/game';

const WIN_LABELS: Record<WinCondition, string> = {
  ALL_RESORTS: 'THẮNG 4/4 KHU DU LỊCH!',
  FULL_LINE: 'THẮNG 1 HÀNG 5 Ô!',
  FOUR_COLOR_SETS: 'THẮNG 4 CẶP MÀU!',
  LAST_STANDING: 'THẮNG PHÁ SẢN (NGƯỜI SỐNG SÓT CUỐI CÙNG)!',
};

export const VictoryModal: React.FC = () => {
  const { phase, winner, winCondition, resetGame } = useGameStore();

  useEffect(() => {
    if (phase === 'GAME_OVER' && winner) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  }, [phase, winner]);

  if (phase !== 'GAME_OVER' || !winner) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center border-2 border-amber-400">
        <div className="mx-auto w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
          <Trophy className="w-9 h-9 text-amber-500" />
        </div>
        <div className="text-xs font-extrabold uppercase tracking-widest text-amber-600 mb-1">
          {winCondition ? WIN_LABELS[winCondition] : 'CHIẾN THẮNG!'}
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Chúc mừng {winner.name}!
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Tổng tiền mặt còn lại: <strong className="text-emerald-600">${winner.money.toLocaleString()}</strong>
        </p>
        <button
          onClick={resetGame}
          className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Chơi ván mới
        </button>
      </div>
    </div>
  );
};
