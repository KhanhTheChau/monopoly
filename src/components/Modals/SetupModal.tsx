import React, { useState } from 'react';
import { Bot, User, Play } from 'lucide-react';
import type { Player } from '../../types/game';
import { CHARACTERS } from '../../data/charactersData';

interface SetupModalProps {
  onStartGame: (players: Player[]) => void;
}

const DEFAULT_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];
const DEFAULT_AVATARS = ['P1', 'P2', 'P3', 'P4'];

interface PlayerDraft {
  name: string;
  isBot: boolean;
  characterId: string;
}

export const SetupModal: React.FC<SetupModalProps> = ({ onStartGame }) => {
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [drafts, setDrafts] = useState<PlayerDraft[]>([
    { name: 'Bạn', isBot: false, characterId: 'default' },
    { name: 'Bot Minh', isBot: true, characterId: 'merchant' },
    { name: 'Bot Lan', isBot: true, characterId: 'traveler' },
    { name: 'Bot Hùng', isBot: true, characterId: 'default' },
  ]);

  const updateDraft = (index: number, patch: Partial<PlayerDraft>) => {
    setDrafts((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
    );
  };

  const handleStart = () => {
    const players: Player[] = drafts.slice(0, playerCount).map((d, idx) => ({
      id: `player_${idx + 1}`,
      name: d.name.trim() || `Người chơi ${idx + 1}`,
      color: DEFAULT_COLORS[idx],
      avatar: DEFAULT_AVATARS[idx],
      isBot: d.isBot,
      characterId: d.characterId,
      money: 2000,
      position: 0,
      inJail: false,
      jailTurns: 0,
      doubleCount: 0,
      isBankrupt: false,
    }));
    onStartGame(players);
  };

  return (
    <div className="h-screen w-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 border border-slate-200">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-extrabold text-slate-900">
            🎲 Cờ Tỷ Phú Việt Nam
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Thiết lập người chơi & Nhân vật Buff trước khi bắt đầu
          </p>
        </div>

        {/* Chọn số lượng người chơi */}
        <div className="mb-4">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
            Số lượng người chơi
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[2, 3, 4].map((count) => (
              <button
                key={count}
                onClick={() => setPlayerCount(count)}
                className={`py-2 rounded-lg font-bold text-sm border cursor-pointer transition ${
                  playerCount === count
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {count} Người
              </button>
            ))}
          </div>
        </div>

        {/* Danh sách người chơi */}
        <div className="space-y-2.5 mb-6">
          {drafts.slice(0, playerCount).map((draft, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-slate-50"
            >
              <div
                style={{ backgroundColor: DEFAULT_COLORS[idx] }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
              >
                {DEFAULT_AVATARS[idx]}
              </div>

              <input
                type="text"
                value={draft.name}
                onChange={(e) => updateDraft(idx, { name: e.target.value })}
                placeholder={`Người chơi ${idx + 1}`}
                className="flex-1 min-w-0 px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              />

              <button
                type="button"
                onClick={() => updateDraft(idx, { isBot: !draft.isBot })}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer shrink-0 ${
                  draft.isBot
                    ? 'bg-indigo-100 text-indigo-700 border-indigo-200'
                    : 'bg-emerald-100 text-emerald-700 border-emerald-200'
                }`}
              >
                {draft.isBot ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                {draft.isBot ? 'Bot AI' : 'Người'}
              </button>

              <select
                value={draft.characterId}
                onChange={(e) => updateDraft(idx, { characterId: e.target.value })}
                className="px-2 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none cursor-pointer"
              >
                {CHARACTERS.map((char) => (
                  <option key={char.id} value={char.id}>
                    {char.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <button
          onClick={handleStart}
          className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg cursor-pointer transition"
        >
          <Play className="w-5 h-5" />
          Bắt đầu chơi
        </button>
      </div>
    </div>
  );
};
