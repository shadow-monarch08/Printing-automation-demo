import React from 'react';
import { motion } from 'framer-motion';
import SectionContainer from './ui/SectionContainer';
import { SectionId, TechItem } from '../types';

const techData: TechItem[] = [
  { label: "HARDWARE", value: "Orange Pi / RPi Zero", color: "text-arcade-green" },
  { label: "OS", value: "Custom Linux Distro", color: "text-arcade-cyan" },
  { label: "BACKEND", value: "Node.js / Go", color: "text-arcade-pink" },
  { label: "PROTOCOL", value: "IPP / CUPS", color: "text-arcade-yellow" },
  { label: "SECURITY", value: "WPA2 + Auto-Wipe", color: "text-arcade-red" },
];

const TechStack: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  return (
    <SectionContainer id={SectionId.TECH} onInView={onInView} className="bg-black">
      <div className="w-full max-w-3xl border-2 border-gray-700 bg-gray-900/50 p-2 rounded">
        {/* Terminal Header */}
        <div className="bg-gray-800 p-2 flex items-center justify-between mb-4 border-b border-gray-700">
             <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"/>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"/>
                 <div className="w-3 h-3 rounded-full bg-green-500"/>
             </div>
             <span className="font-vt323 text-gray-400">root@secure-print:~</span>
             <div className="w-3" />
        </div>

        {/* Terminal Content */}
        <div className="p-4 font-vt323 text-xl md:text-2xl space-y-4 min-h-[400px]">
          <div className="text-gray-400">
             $ ./show_specs.sh --verbose
          </div>
          
          {techData.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3 }}
              className="flex flex-col md:flex-row gap-2 md:gap-8"
            >
              <span className="text-gray-500 w-32 shrink-0">[{item.label}]</span>
              <span className={`${item.color} tracking-wider`}>
                 {'>'} {item.value}
              </span>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-arcade-green pt-8 animate-pulse"
          >
            $ _
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default TechStack;
