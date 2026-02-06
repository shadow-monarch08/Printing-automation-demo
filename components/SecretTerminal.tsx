import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Server } from 'lucide-react';

interface SecretTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SecretTerminal: React.FC<SecretTerminalProps> = ({ isOpen, onClose }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setLogs(['> ESTABLISHING SECURE CONNECTION...', '> ACCESS GRANTED: LEVEL 99']);
      let step = 0;
      const interval = setInterval(() => {
        const newLogs = [
            "> SYSTEM_UPTIME: 99.9%",
            "> ACTIVE_NODES: LOCAL_HOST_ONLY",
            "> CLOUD_STATUS: DISCONNECTED",
            "> PENDING_JOBS: 0",
            "> STORAGE_USED: 0KB (AUTO-WIPE ENABLED)",
            "> CHECKING_INTEGRITY... OK",
            "> READY_FOR_COMMAND..."
        ];
        if (step < newLogs.length) {
            setLogs(prev => [...prev, newLogs[step]]);
            step++;
        } else {
            clearInterval(interval);
        }
      }, 600);
      return () => clearInterval(interval);
    } else {
        setLogs([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-2xl bg-black border-4 border-arcade-green shadow-[0_0_50px_rgba(57,255,20,0.3)] pixel-corners relative overflow-hidden">
            {/* Header */}
            <div className="bg-arcade-green p-2 flex justify-between items-center">
                <div className="flex items-center gap-2 text-black font-press-start text-xs">
                    <Server size={14} />
                    <span>SYSTEM_ADMIN_CONSOLE</span>
                </div>
                <button onClick={onClose} className="text-black hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Terminal Body */}
            <div 
                ref={scrollRef}
                className="h-80 overflow-y-auto p-4 font-vt323 text-xl text-arcade-green space-y-1 scrollbar-hide"
            >
                {logs.map((log, i) => (
                    <div key={i} className="opacity-90">{log}</div>
                ))}
                <div className="animate-blink">_</div>
            </div>

            <div className="absolute bottom-4 right-4 text-arcade-green/30 font-press-start text-[10px]">
                CONFIDENTIAL
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SecretTerminal;
