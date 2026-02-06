import React from 'react';
import { motion } from 'framer-motion';
import { Box, Wifi, ShieldCheck } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

const SolutionSection: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  return (
    <SectionContainer id={SectionId.SOLUTION} onInView={onInView} className="bg-arcade-dark">
       <div className="absolute inset-0 bg-blue-900/10" />

      <div className="z-10 text-center max-w-4xl space-y-12">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, duration: 1.5 }}
          className="mx-auto w-48 h-48 bg-arcade-dark border-4 border-arcade-green shadow-[0_0_50px_rgba(57,255,20,0.4)] flex items-center justify-center pixel-corners relative"
        >
            <Box size={80} className="text-arcade-green" />
            <div className="absolute -bottom-16 text-arcade-green font-press-start text-sm">THE DEVICE</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-press-start text-white leading-tight mb-8">
            <span className="text-arcade-green">STAGE CLEAR!</span><br/>
            ENTER THE SOLUTION
          </h2>
          <p className="font-vt323 text-2xl text-arcade-cyan max-w-2xl mx-auto">
            A dedicated local print controller. No internet required for file transfer. Complete privacy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <FeatureReveal icon={Wifi} label="Local Network" delay={0.8} />
            <FeatureReveal icon={Box} label="Auto-Process" delay={1.0} />
            <FeatureReveal icon={ShieldCheck} label="Zero Data Storage" delay={1.2} />
        </div>
      </div>
    </SectionContainer>
  );
};

const FeatureReveal: React.FC<{ icon: React.ElementType, label: string, delay: number }> = ({ icon: Icon, label, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="flex flex-col items-center gap-4"
    >
        <div className="p-4 bg-arcade-green/10 rounded-full border border-arcade-green/50">
            <Icon size={32} className="text-arcade-green" />
        </div>
        <span className="font-press-start text-xs text-white">{label}</span>
    </motion.div>
);

export default SolutionSection;
