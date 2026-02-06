import React from 'react';
import { WifiOff, DollarSign, Clock, Shield } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

const features = [
  {
    icon: WifiOff,
    title: "No Internet Needed",
    desc: "Works perfectly on a local hotspot. 100% uptime even if the internet is down."
  },
  {
    icon: DollarSign,
    title: "Low Cost Hardware",
    desc: "Runs on affordable ARM boards. No expensive servers needed."
  },
  {
    icon: Clock,
    title: "Rush Hour Ready",
    desc: "Automated queuing handles 50+ students at once without chaos."
  },
  {
    icon: Shield,
    title: "Zero Trust Issues",
    desc: "Files never leave the shop. Auto-deleted immediately after printing."
  }
];

const FeaturesGrid: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  return (
    <SectionContainer id={SectionId.FEATURES} onInView={onInView} className="bg-arcade-dark">
      <div className="max-w-6xl w-full">
         <h2 className="text-3xl md:text-5xl font-press-start text-center text-white mb-16">
            BUILT FOR INDIA <span className="text-arcade-yellow text-2xl">★</span>
         </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
                <div 
                  key={i} 
                  className="bg-gray-900/50 p-6 border-2 border-gray-800 hover:border-arcade-cyan transition-colors group"
                >
                    <div className="mb-4 text-arcade-cyan group-hover:text-arcade-pink transition-colors">
                        <f.icon size={48} />
                    </div>
                    <h3 className="font-press-start text-xs text-white mb-3 leading-relaxed">
                        {f.title}
                    </h3>
                    <p className="font-vt323 text-xl text-gray-400">
                        {f.desc}
                    </p>
                </div>
            ))}
         </div>
      </div>
    </SectionContainer>
  );
};

export default FeaturesGrid;
