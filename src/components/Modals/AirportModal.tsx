import React from 'react';
import { Plane } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

export const AirportModal: React.FC = () => {
  const { phase, players, tiles, currentPlayerIndex, flyToTile, skipAction } =
    useGameStore();

  if (phase !== 'AIRPORT_SELECT') return null;

  const player = players[currentPlayerIndex];
  const canAfford = player.money >= 50;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 border border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <Plane className="w-6 h-6 text-sky-600" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Sân Bay Quốc Tế (Ô 16)
          </h2>
        </div>

        <p className="text-sm text-slate-600 mb-3">
          {canAfford
            ? 'Chọn 1 ô bất kỳ trên bàn cờ để bay thẳng tới (Phí: $50). Qua ô 0 vẫn nhận +$300.'
            : 'Bạn không đủ $50 phí bay. Vui lòng bấm Bỏ qua để đứng yên.'}
        </p>

        <div className="grid grid-cols-4 gap-1.5 max-h-60 overflow-y-auto p-1 mb-4">
          {tiles
            .filter((t) => t.id !== 16)
            .map((t) => (
              <button
                key={t.id}
                disabled={!canAfford}
                onClick={() => flyToTile(t.id)}
                className={`p-2 rounded-lg border text-left text-xs transition ${
                  canAfford
                    ? 'border-sky-200 bg-sky-50/50 hover:bg-sky-100 cursor-pointer'
                    : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <div className="font-bold text-slate-800 truncate">
                  #{t.id} {t.name}
                </div>
                {t.price && (
                  <div className="text-[10px] text-emerald-700">${t.price}</div>
                )}
              </button>
            ))}
        </div>

        <button
          onClick={skipAction}
          className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 cursor-pointer"
        >
          Bỏ qua (Đứng yên)
        </button>
      </div>
    </div>
  );
};
