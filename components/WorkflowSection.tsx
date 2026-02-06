import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Printer, Box, FileText, ArrowRight, Store, User, Trash2 } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

const WorkflowSection: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  const [isShopMode, setIsShopMode] = useState(false);

  return (
    <SectionContainer id={SectionId.WORKFLOW} onInView={onInView} className="bg-arcade-dark">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-press-start text-arcade-pink mb-4">HOW IT WORKS</h2>
          
          {/* Toggle Switch */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <span className={`font-press-start text-xs ${!isShopMode ? 'text-arcade-cyan' : 'text-gray-600'}`}>USER</span>
            <button 
                onClick={() => setIsShopMode(!isShopMode)}
                className="relative w-20 h-10 bg-gray-800 rounded-full border-2 border-gray-600 p-1 transition-colors hover:border-white"
            >
                <motion.div 
                    className={`w-7 h-7 rounded-full shadow-lg ${isShopMode ? 'bg-arcade-pink' : 'bg-arcade-cyan'}`}
                    animate={{ x: isShopMode ? 40 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
            </button>
            <span className={`font-press-start text-xs ${isShopMode ? 'text-arcade-pink' : 'text-gray-600'}`}>OWNER</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
            {isShopMode ? (
                 <OwnerWorkflow key="owner" />
            ) : (
                 <UserWorkflow key="user" />
            )}
        </AnimatePresence>

      </div>
    </SectionContainer>
  );
};

const UserWorkflow: React.FC = () => (
    <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="flex flex-col md:flex-row items-center justify-between gap-6 py-10 px-4 md:px-10"
    >
        <Step icon={Smartphone} title="1. Connect" desc="Join Local Wi-Fi" color="text-arcade-cyan" />
        <ArrowRight className="hidden md:block text-gray-600" />
        <Step icon={Smartphone} title="2. Upload" desc="Select File on Phone" color="text-arcade-cyan" />
        <ArrowRight className="hidden md:block text-gray-600" />
        <Step icon={Box} title="3. Done" desc="Collect Print" color="text-arcade-green" />
    </motion.div>
);

const OwnerWorkflow: React.FC = () => (
    <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex flex-col md:flex-row items-center justify-between gap-6 py-10 px-4 md:px-10"
    >
        <Step icon={Store} title="1. Setup" desc="Plug in Device" color="text-arcade-pink" />
        <ArrowRight className="hidden md:block text-gray-600" />
        <Step icon={Box} title="2. Automated" desc="Queue manages itself" color="text-arcade-pink" />
        <ArrowRight className="hidden md:block text-gray-600" />
        <Step icon={Trash2} title="3. Peace" desc="Zero storage liability" color="text-arcade-red" />
    </motion.div>
);

const Step: React.FC<{ icon: any, title: string, desc: string, color: string }> = ({ icon: Icon, title, desc, color }) => (
  <motion.div 
    className="relative z-10 flex flex-col items-center text-center w-full md:w-64 bg-gray-900/50 p-6 border-2 border-gray-800 pixel-corners hover:border-white transition-colors"
  >
    <Icon size={40} className={`mb-4 ${color}`} />
    <h3 className={`font-press-start text-sm mb-2 ${color}`}>{title}</h3>
    <p className="font-vt323 text-xl text-gray-400">{desc}</p>
  </motion.div>
);

export default WorkflowSection;
