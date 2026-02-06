import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ChevronRight } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import PixelButton from './ui/PixelButton';
import { SectionId } from '../types';

const Hero: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  const scrollToProblem = () => {
    const element = document.getElementById(SectionId.PROBLEM);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionContainer id={SectionId.HERO} onInView={onInView} className="bg-arcade-dark">
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-20" />
      
      <div className="z-10 text-center max-w-4xl space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-arcade-cyan/10 p-4 border-2 border-arcade-cyan pixel-corners inline-flex items-center gap-2 text-arcade-cyan font-vt323 text-xl">
            <Terminal size={24} />
            <span>SYSTEM_READY</span>
          </div>
        </motion.div>

        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-press-start text-white leading-relaxed md:leading-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          SECURE. <span className="text-arcade-green">LOCAL.</span> <br />
          <span className="text-arcade-pink">AUTOMATED.</span>
        </motion.h1>

        <motion.p 
          className="text-arcade-cyan font-vt323 text-2xl md:text-3xl tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          The Next Generation of Printing
          <span className="animate-blink">_</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="pt-12"
        >
          <PixelButton onClick={scrollToProblem}>
            PRESS START <ChevronRight className="inline ml-2" size={16} />
          </PixelButton>
        </motion.div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute bottom-10 left-10 text-arcade-green/40 font-press-start text-xs hidden md:block">
        V 1.0.4 BETA
      </div>
      <div className="absolute bottom-10 right-10 text-arcade-pink/40 font-press-start text-xs hidden md:block">
        INSERT COIN
      </div>
    </SectionContainer>
  );
};

export default Hero;
