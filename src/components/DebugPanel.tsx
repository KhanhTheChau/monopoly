import React, { useState } from 'react';
import { Bug } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const DebugPanel: React.FC = () => {
  const { phase, rollDice } = useGameStore();
  const [open, setOpen] = useState(false);
  const [d1, setD1] = useState(1);
  const [d2, setD2] = useState(1);

  if (phase === 'SETUP' || phase === 'GAME_OVER') return null;

  return (
    <div className="fixed bottom-3 right-3 z-40">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-amber-400 text-xs font-bold shadow-lg border border-slate-700 cursor-pointer"
        >
          <Bug className="w-3.5 h-3.5" />
          Debug
        </button>
      ) : (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-2xl border border-slate-700 w-56">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-amber-400">Debug Xúc xắc</span>
            <button
              onClick={() => setOpen(false)}
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Đóng
            </button>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <input
              type="number"
              min={1}
              max={6}
              value={d1}
              onChange={(e) => setD1(Math.min(6, Math.max(1, Number(e.target.value))))}
              className="w-1/2 px-2 py-1 rounded bg-slate-800 border border-slate-600 text-center text-sm"
            />
            <input
              type="number"
              min={1}
              max={6}
              value={d2}
              onChange={(e) => setD2(Math.min(6, Math.max(1, Number(e.target.value))))}
              className="w-1/2 px-2 py-1 rounded bg-slate-800 border border-slate-600 text-center text-sm"
            />
          </div>
          <button
            disabled={phase !== 'ROLL_DICE'}
            onClick={() => rollDice([d1, d2])}
            className="w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold text-xs cursor-pointer"
          >
            Tung ({d1} + {d2})
          </button>
        </div>
      )}
    </div>
  );
};
