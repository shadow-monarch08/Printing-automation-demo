import React from 'react';
import { motion } from 'framer-motion';
import SectionContainer from './ui/SectionContainer';
import PixelButton from './ui/PixelButton';
import { SectionId } from '../types';

const FooterCTA: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  return (
    <SectionContainer id={SectionId.CTA} onInView={onInView} className="bg-arcade-dark border-none">
       <div className="text-center space-y-8 z-10">
          <motion.div
             animate={{ 
               textShadow: [
                 "0 0 10px #39ff14",
                 "0 0 20px #39ff14",
                 "0 0 10px #39ff14"
               ]
             }}
             transition={{ duration: 1.5, repeat: Infinity }}
          >
             <h2 className="text-5xl md:text-8xl font-press-start text-arcade-green mb-8">
                 GAME CLEAR
             </h2>
          </motion.div>

          <p className="font-vt323 text-2xl md:text-3xl text-white">
              Ready to modernize your shop?
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
              <PixelButton className="text-lg">
                  TALK TO US
              </PixelButton>
              <PixelButton variant="secondary" className="text-lg">
                  VIEW DEMO
              </PixelButton>
          </div>

          <div className="mt-20 text-gray-600 font-press-start text-[10px]">
              © 2024 PRINT_ARCADE_SYSTEMS. ALL RIGHTS RESERVED.
          </div>
       </div>
    </SectionContainer>
  );
};

export default FooterCTA;
