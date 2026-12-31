import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface SkillCutInProps {
  banner: { id: number; playerName: string; skillName: string; color: string } | null;
}

export const SkillCutIn: React.FC<SkillCutInProps> = ({ banner }) => {
  return (
    <AnimatePresence>
      {banner && (
        <motion.div
          key={banner.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 pointer-events-none bg-black/40 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            initial={{ x: '-100%', skewX: -12 }}
            animate={{ x: '0%', skewX: -12 }}
            exit={{ x: '100%', skewX: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ borderColor: banner.color }}
            className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-y-4 px-12 py-4 shadow-2xl flex items-center gap-4"
          >
            <div
              style={{ backgroundColor: banner.color }}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
            >
              <Zap className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                Kích hoạt kỹ năng!
              </div>
              <div className="text-2xl font-black text-white">
                {banner.playerName} — {banner.skillName}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
