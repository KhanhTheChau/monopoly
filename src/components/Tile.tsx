import React from 'react';
import {
  Flag,
  Plane,
  Lock,
  Sparkles,
  Gift,
  Coins,
  Palmtree,
  ShieldAlert,
} from 'lucide-react';
import type { ColorGroup, Player, Tile as TileType } from '../types/game';

interface TileProps {
  tile: TileType;
  playersHere: Player[];
  ownerColor?: string;
}

const COLOR_BAR_MAP: Record<ColorGroup, string> = {
  brown: 'bg-amber-800',
  lightblue: 'bg-sky-400',
  pink: 'bg-pink-500',
  orange: 'bg-orange-500',
  red: 'bg-red-600',
  yellow: 'bg-yellow-400',
  green: 'bg-emerald-600',
  darkblue: 'bg-blue-800',
};

export const Tile: React.FC<TileProps> = ({ tile, playersHere, ownerColor }) => {
  const isCorner =
    tile.type === 'GO' ||
    tile.type === 'JAIL' ||
    tile.type === 'AIRPORT' ||
    tile.type === 'GO_TO_JAIL';

  const renderIcon = () => {
    switch (tile.type) {
      case 'GO':
        return <Flag className="w-5 h-5 text-emerald-600" />;
      case 'JAIL':
        return <Lock className="w-5 h-5 text-slate-600" />;
      case 'AIRPORT':
        return <Plane className="w-5 h-5 text-sky-600" />;
      case 'GO_TO_JAIL':
        return <ShieldAlert className="w-5 h-5 text-rose-600" />;
      case 'RESORT':
        return <Palmtree className="w-4 h-4 text-teal-600" />;
      case 'CHANCE':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'CHEST':
        return <Gift className="w-4 h-4 text-indigo-500" />;
      case 'TAX':
        return <Coins className="w-4 h-4 text-rose-500" />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        gridRowStart: tile.row,
        gridColumnStart: tile.col,
        borderColor: ownerColor ?? undefined,
      }}
      className={`relative flex flex-col justify-between border ${
        ownerColor ? 'border-2' : 'border-slate-300'
      } ${
        tile.level === 2
          ? 'bg-gradient-to-b from-amber-50 to-amber-100/80 ring-2 ring-amber-400/70'
          : 'bg-white'
      } select-none overflow-hidden rounded-sm shadow-xs ${
        isCorner ? 'bg-slate-50 font-semibold' : ''
      } ${tile.type === 'RESORT' ? 'bg-teal-50/60' : ''}`}
    >
      {tile.colorGroup && (
        <div className={`h-2.5 w-full ${COLOR_BAR_MAP[tile.colorGroup]}`} />
      )}

      {tile.ownerId && (
        <div
          className={`absolute top-0.5 right-0.5 leading-none drop-shadow-xs ${
            tile.level === 2 ? 'text-base animate-pulse' : 'text-sm'
          }`}
          title={
            tile.level === 2
              ? 'Biểu tượng Cấp 2 (Miễn nhiễm mua lại)'
              : tile.type === 'RESORT'
              ? 'Khu du lịch (Miễn nhiễm mua lại)'
              : 'Nhà Cấp 1'
          }
        >
          {tile.level === 2 ? '🏛️🛡️' : tile.type === 'RESORT' ? '🛡️' : '🏠'}
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-center p-1 text-center leading-tight">
        {renderIcon()}
        <span className="text-[10px] font-medium text-slate-800 line-clamp-2 mt-0.5">
          {tile.name}
        </span>
        {tile.price && (
          <span className="text-[10px] font-bold text-emerald-700 mt-0.5">
            ${tile.price}
          </span>
        )}
        {tile.taxAmount && (
          <span className="text-[10px] font-bold text-rose-600 mt-0.5">
            -${tile.taxAmount}
          </span>
        )}
      </div>

      {playersHere.length > 0 && (
        <div className="absolute inset-x-0 bottom-1 flex items-center justify-center gap-0.5 flex-wrap px-0.5">
          {playersHere.map((p) => (
            <div
              key={p.id}
              title={p.name}
              style={{ backgroundColor: p.color }}
              className={`rounded-full flex items-center justify-center font-extrabold text-white transition-transform ${
                !p.isBot
                  ? 'w-5 h-5 border-2 border-amber-300 ring-2 ring-amber-400/80 shadow-md text-[9px] scale-110 z-10'
                  : 'w-3.5 h-3.5 border border-white/80 opacity-85 text-[7px]'
              }`}
            >
              {p.avatar}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
