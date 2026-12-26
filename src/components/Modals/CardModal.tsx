import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

export const CardModal: React.FC = () => {
  const { phase, activeCard, resolveCard } = useGameStore();

  if (phase !== 'CARD_MODAL' || !activeCard) return null;

  const isChance = activeCard.deck === 'CHANCE';

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <motion.div
        initial={{ rotateY: 180, opacity: 0, scale: 0.85 }}
        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border-2 border-amber-300 text-center"
      >
        <div className="mx-auto w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-3">
          {isChance ? (
            <Sparkles className="w-6 h-6 text-amber-600" />
          ) : (
            <Gift className="w-6 h-6 text-indigo-600" />
          )}
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">
          {isChance ? 'Thẻ Cơ Hội' : 'Thẻ Khí Vận'}
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">
          {activeCard.title}
        </h2>
        <p className="text-sm text-slate-600 mb-5">{activeCard.description}</p>
        <button
          onClick={resolveCard}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm cursor-pointer"
        >
          Thực hiện
        </button>
      </motion.div>
    </div>
  );
};
