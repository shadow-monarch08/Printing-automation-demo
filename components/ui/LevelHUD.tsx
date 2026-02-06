import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LevelHUDProps {
  currentLevel: number;
  totalLevels: number;
  label: string;
}

const LevelHUD: React.FC<LevelHUDProps> = ({ currentLevel, totalLevels, label }) => {
  return (
    <div className="fixed top-6 left-6 z-40 pointer-events-none hidden md:block">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
            <div className="bg-arcade-dark border-2 border-arcade-green p-2 pixel-corners">
                <span className="font-press-start text-arcade-green text-xs">
                    LVL {currentLevel}
                </span>
            </div>
            <div className="h-2 w-32 bg-gray-800 border border-gray-600">
                <motion.div 
                    className="h-full bg-arcade-green"
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentLevel / totalLevels) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 50 }}
                />
            </div>
        </div>
        <AnimatePresence mode="wait">
            <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="font-vt323 text-xl text-arcade-cyan uppercase tracking-widest pl-1"
            >
                {label}
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LevelHUD;
