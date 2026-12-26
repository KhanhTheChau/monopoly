import React from 'react';
import { Building2, Home, Zap } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import {
  calculateBuildCost,
  calculateTakeoverCost,
} from '../../utils/rentCalculator';

export const ActionModal: React.FC = () => {
  const {
    phase,
    players,
    tiles,
    currentPlayerIndex,
    buyProperty,
    upgradeProperty,
    takeoverProperty,
    skipAction,
  } = useGameStore();

  if (phase !== 'BUY_OR_UPGRADE' && phase !== 'TAKEOVER_PROMPT') return null;

  const player = players[currentPlayerIndex];
  const tile = tiles[player.position];
  const isTakeover = phase === 'TAKEOVER_PROMPT';
  const isUpgrade = phase === 'BUY_OR_UPGRADE' && tile.ownerId === player.id;

  const cost = isTakeover
    ? calculateTakeoverCost(tile.price ?? 0, player.characterId)
    : calculateBuildCost(tile.price ?? 0, player.characterId);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-5 border border-slate-200">
        <div className="flex items-center gap-2 mb-3">
          {isTakeover ? (
            <Zap className="w-6 h-6 text-amber-500" />
          ) : isUpgrade ? (
            <Building2 className="w-6 h-6 text-indigo-600" />
          ) : (
            <Home className="w-6 h-6 text-emerald-600" />
          )}
          <h2 className="text-lg font-extrabold text-slate-900">
            {isTakeover
              ? 'Mua lại Bất động sản!'
              : isUpgrade
              ? 'Nâng cấp Biểu tượng'
              : 'Mua Bất động sản'}
          </h2>
        </div>

        <p className="text-sm text-slate-600 mb-4">
          {isTakeover ? (
            <>
              Bạn có muốn mua lại <strong className="text-slate-900 font-extrabold">"{tile.name}"</strong> và nâng thẳng lên Biểu tượng (miễn nhiễm mua lại)?
            </>
          ) : isUpgrade ? (
            <>
              Nâng cấp <strong className="text-slate-900 font-extrabold">"{tile.name}"</strong> lên Cấp 2 (Biểu tượng) để tăng phí thuê và khóa bảo vệ.
            </>
          ) : (
            <>
              Bạn có muốn mua <strong className="text-slate-900 font-extrabold">"{tile.name}"</strong> với giá ưu đãi hiện tại?
            </>
          )}
        </p>

        <div className="bg-slate-50 rounded-xl p-3 mb-4 flex items-center justify-between border border-slate-200">
          <span className="text-xs font-semibold text-slate-500 uppercase">Chi phí</span>
          <span className="text-lg font-extrabold text-emerald-600">${cost}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={skipAction}
            className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 cursor-pointer"
          >
            Bỏ qua
          </button>
          <button
            onClick={
              isTakeover
                ? takeoverProperty
                : isUpgrade
                ? upgradeProperty
                : buyProperty
            }
            className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
          >
            Xác nhận (${cost})
          </button>
        </div>
      </div>
    </div>
  );
};
