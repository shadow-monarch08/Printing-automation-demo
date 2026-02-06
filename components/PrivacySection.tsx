import React from 'react';
import { motion } from 'framer-motion';
import { FileLock2, Shield, EyeOff } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

const PrivacySection: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  return (
    <SectionContainer id={SectionId.PRIVACY} onInView={onInView} className="bg-arcade-dark">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl md:text-5xl font-press-start text-white leading-tight">
                <span className="text-arcade-red">ZERO</span> TRACE LEFT BEHIND
            </h2>
            <p className="font-vt323 text-2xl text-gray-400">
                Traditional print shops save your files. We don't. The moment paper hits the tray, the data is vaporized.
            </p>
            <ul className="space-y-4 font-vt323 text-xl text-arcade-red">
                <li className="flex items-center gap-3">
                    <EyeOff size={20} /> No Copies Saved
                </li>
                <li className="flex items-center gap-3">
                    <Shield size={20} /> RAM-Only Buffer
                </li>
            </ul>
        </div>

        {/* Visual Metaphor: The Vaporizer */}
        <div className="order-1 md:order-2 relative h-80 bg-black border-2 border-arcade-red pixel-corners overflow-hidden flex flex-col items-center justify-between py-4">
            <div className="text-arcade-red font-press-start text-xs animate-pulse">AUTO-WIPE PROTOCOL ACTIVE</div>
            
            {/* The Beam */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-arcade-red shadow-[0_0_20px_#ff0000] z-20" />

            {/* Falling File */}
            <motion.div
                className="z-10 text-white"
                animate={{ 
                    y: [0, 180], 
                    opacity: [1, 1, 0],
                    scale: [1, 1, 0.5],
                    filter: ["blur(0px)", "blur(0px)", "blur(10px)"]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
                <FileLock2 size={64} />
            </motion.div>

            {/* Particle Debris (Static for now, implies destruction) */}
            <div className="absolute bottom-10 w-full flex justify-center gap-2 opacity-50">
                 {[...Array(5)].map((_, i) => (
                     <motion.div 
                        key={i}
                        className="w-1 h-1 bg-arcade-red"
                        animate={{ y: -20, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                     />
                 ))}
            </div>

            <div className="mt-auto text-gray-600 font-press-start text-[10px]">
                STATUS: PURGED
            </div>
        </div>

      </div>
    </SectionContainer>
  );
};

export default PrivacySection;
