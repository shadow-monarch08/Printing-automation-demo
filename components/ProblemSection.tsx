import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Mail, MessageCircle, AlertTriangle, FileWarning, Printer } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

const ProblemSection: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  // Chaotic animation variants
  const chaosVariant: Variants = {
    animate: {
      x: [0, -20, 20, -10, 30, 0],
      y: [0, 15, -15, 20, -20, 0],
      rotate: [0, 10, -10, 5, -5, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut"
      }
    }
  };

  return (
    <SectionContainer id={SectionId.PROBLEM} onInView={onInView} className="bg-red-900/10">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Side */}
        <div className="space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="border-l-4 border-arcade-red pl-6"
          >
            <h2 className="text-3xl md:text-5xl font-press-start text-arcade-red mb-4 leading-tight">
              SYSTEM OVERLOAD
            </h2>
            <p className="font-vt323 text-2xl text-gray-300">
              The current printing workflow is broken.
            </p>
          </motion.div>

          <motion.div 
            className="space-y-4 font-vt323 text-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4 text-arcade-red/80">
              <AlertTriangle className="shrink-0" /> 
              <span>Slow Manual Processing</span>
            </div>
            <div className="flex items-center gap-4 text-arcade-red/80">
              <AlertTriangle className="shrink-0" /> 
              <span>Privacy Risks (WhatsApp/Email)</span>
            </div>
            <div className="flex items-center gap-4 text-arcade-red/80">
              <AlertTriangle className="shrink-0" /> 
              <span>Crowded Queues</span>
            </div>
          </motion.div>
        </div>

        {/* Visual Chaos Side */}
        <div className="relative h-96 w-full bg-black/40 border-2 border-arcade-red rounded-lg overflow-hidden p-8 pixel-corners">
          <div className="absolute inset-0 bg-red-500/5 z-0" />
          
          {/* Central overloaded printer */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <Printer size={64} className="text-arcade-red" />
            </motion.div>
            <span className="font-press-start text-xs text-arcade-red mt-2 animate-pulse">ERROR: JAM</span>
          </div>

          {/* Flying icons */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`mail-${i}`}
              className="absolute text-white/60"
              style={{
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
              }}
              variants={chaosVariant}
              animate="animate"
            >
              <Mail size={32} />
            </motion.div>
          ))}
          
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`wa-${i}`}
              className="absolute text-green-500/60"
              style={{
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
              }}
              variants={chaosVariant}
              animate="animate"
            >
              <MessageCircle size={32} />
            </motion.div>
          ))}

          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`file-${i}`}
              className="absolute text-yellow-500/60"
              style={{
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
              }}
              variants={chaosVariant}
              animate="animate"
            >
              <FileWarning size={32} />
            </motion.div>
          ))}

        </div>
      </div>
    </SectionContainer>
  );
};

export default ProblemSection;