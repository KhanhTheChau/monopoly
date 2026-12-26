import React from 'react';
import { RotateCcw } from 'lucide-react';
import type { Player, Tile as TileType } from '../types/game';
import { CHARACTERS } from '../data/charactersData';
import { Tile } from './Tile';

interface BoardProps {
  tiles: TileType[];
  players: Player[];
  onResetSetup: () => void;
}

export const Board: React.FC<BoardProps> = ({ tiles, players, onResetSetup }) => {
  return (
    <div className="h-screen w-screen bg-slate-900 flex items-center justify-center overflow-hidden p-2">
      <div className="h-[96vh] aspect-square grid grid-cols-9 grid-rows-9 gap-1 bg-slate-200 p-1.5 rounded-xl shadow-2xl">
        {tiles.map((tile) => (
          <Tile
            key={tile.id}
            tile={tile}
            playersHere={players.filter((p) => !p.isBankrupt && p.position === tile.id)}
          />
        ))}

        {/* Trung tâm bàn cờ 7x7 */}
        <div className="col-start-2 col-end-9 row-start-2 row-end-9 bg-slate-50 rounded-lg border border-slate-300 p-4 flex flex-col justify-between">
          {/* Header & Player Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-lg font-extrabold text-slate-800 tracking-tight">
                🎲 Cờ Tỷ Phú Việt Nam
              </h1>
              <button
                onClick={onResetSetup}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-md shadow-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Thiết lập lại
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {players.map((p, idx) => {
                const buff = CHARACTERS.find((c) => c.id === p.characterId);
                return (
                  <div
                    key={p.id}
                    className={`p-2.5 rounded-lg border bg-white shadow-xs flex items-center justify-between ${
                      idx === 0 ? 'border-amber-400 ring-2 ring-amber-200' : 'border-slate-200'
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
                      ${p.money.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Khu vực trung tâm chờ Ticket 02 */}
          <div className="my-auto flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-slate-300 rounded-xl bg-slate-100/70">
            <p className="text-sm font-semibold text-slate-700">
              Bàn cờ 32 ô đã sẵn sàng!
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Khay xúc xắc 3D & State Machine sẽ được tích hợp ở Ticket 02.
            </p>
          </div>

          {/* Action Log Placeholder */}
          <div className="bg-slate-900 text-slate-200 rounded-lg p-2.5 text-xs font-mono h-24 overflow-y-auto">
            <div className="text-emerald-400">[Hệ thống] Khởi tạo bàn cờ 32 ô thành công.</div>
            <div className="text-slate-400">[Hệ thống] Số người chơi: {players.length}.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
