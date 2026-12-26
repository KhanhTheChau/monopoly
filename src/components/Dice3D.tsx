import React from 'react';
import { motion } from 'framer-motion';

interface Dice3DProps {
  dice: [number, number];
  isRolling: boolean;
}

export const Dice3D: React.FC<Dice3DProps> = ({ dice, isRolling }) => {
  return (
    <div className="flex items-center gap-4">
      {dice.map((val, idx) => (
        <motion.div
          key={`${idx}_${val}_${isRolling ? 'roll' : 'idle'}`}
          initial={isRolling ? { rotate: -180, scale: 0.7 } : { scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 220 }}
          className={`w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xl font-black shadow-lg border-2 ${
            dice[0] === dice[1] ? 'border-amber-400 ring-2 ring-amber-300/60' : 'border-slate-700'
          }`}
        >
          {val}
        </motion.div>
      ))}
    </div>
  );
};
