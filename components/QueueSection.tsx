import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Printer, CheckCircle, X, Terminal, Activity } from 'lucide-react';
import SectionContainer from './ui/SectionContainer';
import { SectionId } from '../types';

interface Job {
    id: string;
    label: string;
    color: string;
    status: string;
    pages: number;
    size: string;
    type: string;
}

const QueueSection: React.FC<{ onInView?: (id: string) => void }> = ({ onInView }) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Simulated live logs
  useEffect(() => {
    const messages = [
        "Encrypting stream...",
        "Spooling job #105...",
        "Handshake verified...",
        "Clearing RAM buffer...",
        "Warming up fuser...",
        "Job #102 complete.",
        "Deleting cache...",
        "Waiting for input..."
    ];
    
    const interval = setInterval(() => {
        const msg = messages[Math.floor(Math.random() * messages.length)];
        const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
        setLogs(prev => [...prev.slice(-4), `[${timestamp}] ${msg}`]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <SectionContainer id={SectionId.QUEUE} onInView={onInView} className="bg-arcade-dark">
        <div className="w-full max-w-6xl flex flex-col items-center">
            <div className="text-center mb-8 md:mb-12">
                <h2 className="text-3xl font-press-start text-arcade-yellow mb-4">THE QUEUE</h2>
                <p className="font-vt323 text-2xl text-gray-400">Real-time Local Processing</p>
            </div>

            {/* Conveyor Belt Visualization */}
            <div className="relative w-full h-80 bg-gray-900 border-y-4 border-gray-700 overflow-hidden flex items-center mb-8 group">
                {/* Background Grid (Moving) */}
                <motion.div 
                    className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '50px 100%' }}
                    animate={{ backgroundPositionX: ["0px", "-50px"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
                />

                {/* Printer Station */}
                <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-800 border-4 border-arcade-yellow pixel-corners flex items-center justify-center relative shadow-[0_0_20px_rgba(255,255,0,0.2)]">
                        <Printer size={48} className="text-arcade-yellow" />
                        <motion.div 
                            className="absolute -top-8 right-0 bg-arcade-green text-black text-[10px] px-2 py-1 font-press-start"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                        >
                            BUSY
                        </motion.div>
                    </div>
                </div>

                {/* Items on Belt */}
                <div className="flex-1 h-full flex items-center relative z-10">
                    <BeltItem 
                        delay={0} 
                        xPos="80%" 
                        onClick={() => setSelectedJob({ id: "102", label: "Report.pdf", color: "text-white", status: "Printing", pages: 12, size: "2.4MB", type: "PDF" })}
                        job={{ id: "102", label: "Report.pdf", color: "text-white", status: "Printing...", pages: 12, size: "2.4MB", type: "PDF" }}
                    />
                    <BeltItem 
                        delay={2} 
                        xPos="50%" 
                        onClick={() => setSelectedJob({ id: "103", label: "Homework.docx", color: "text-arcade-cyan", status: "Queued", pages: 3, size: "450KB", type: "DOCX" })}
                        job={{ id: "103", label: "Homework.docx", color: "text-arcade-cyan", status: "Queued", pages: 3, size: "450KB", type: "DOCX" }}
                    />
                    <BeltItem 
                        delay={4} 
                        xPos="20%" 
                        onClick={() => setSelectedJob({ id: "104", label: "Ticket.png", color: "text-arcade-pink", status: "Waiting", pages: 1, size: "1.2MB", type: "IMG" })}
                        job={{ id: "104", label: "Ticket.png", color: "text-arcade-pink", status: "Waiting", pages: 1, size: "1.2MB", type: "IMG" }}
                    />
                    <BeltItem 
                        delay={6} 
                        xPos="-10%" 
                        onClick={() => setSelectedJob({ id: "105", label: "Resume.pdf", color: "text-arcade-green", status: "Uploading", pages: 2, size: "800KB", type: "PDF" })}
                        job={{ id: "105", label: "Resume.pdf", color: "text-arcade-green", status: "Uploading", pages: 2, size: "800KB", type: "PDF" }}
                    />
                </div>

                {/* Interaction Hint */}
                <div className="absolute bottom-4 left-4 text-gray-500 font-press-start text-[10px] animate-pulse pointer-events-none">
                    CLICK FILE FOR INFO
                </div>
            </div>

            {/* Bottom Dashboard: Stats & Logs */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Live Logs */}
                <div className="bg-black border-2 border-gray-700 p-4 h-40 font-vt323 text-lg overflow-hidden flex flex-col relative">
                    <div className="flex items-center gap-2 text-gray-500 border-b border-gray-800 pb-2 mb-2">
                        <Terminal size={16} /> <span>SYSTEM_LOG</span>
                    </div>
                    <div className="flex-1 overflow-hidden flex flex-col justify-end space-y-1">
                        {logs.map((log, i) => (
                            <motion.div 
                                key={i} 
                                initial={{ opacity: 0, x: -10 }} 
                                animate={{ opacity: 1, x: 0 }}
                                className="text-arcade-green/80 whitespace-nowrap"
                            >
                                {log}
                            </motion.div>
                        ))}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                    <StatBox label="Avg Wait" value="45s" icon={Activity} />
                    <StatBox label="Active Jobs" value="4" icon={FileText} />
                    <StatBox label="Success Rate" value="100%" icon={CheckCircle} />
                    <StatBox label="Secure" value="TRUE" icon={Terminal} />
                </div>
            </div>
        </div>

        {/* Job Details Modal */}
        <AnimatePresence>
            {selectedJob && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto"
                    onClick={() => setSelectedJob(null)}
                >
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                    <div 
                        className="bg-gray-900 border-4 border-white p-6 w-72 md:w-96 relative pixel-corners shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                        onClick={e => e.stopPropagation()}
                    >
                        <button 
                            onClick={() => setSelectedJob(null)} 
                            className="absolute top-2 right-2 text-gray-500 hover:text-white"
                        >
                            <X size={20} />
                        </button>
                        
                        <div className="flex flex-col items-center mb-6">
                            <FileText size={64} className={`${selectedJob.color} mb-4`} />
                            <h3 className="font-press-start text-sm text-white text-center break-all">{selectedJob.label}</h3>
                            <span className="font-vt323 text-xl text-gray-400 mt-1">{selectedJob.id}</span>
                        </div>

                        <div className="space-y-4 font-vt323 text-2xl">
                            <div className="flex justify-between border-b border-gray-700 pb-1">
                                <span className="text-gray-500">STATUS</span>
                                <span className="text-arcade-green">{selectedJob.status}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-700 pb-1">
                                <span className="text-gray-500">SIZE</span>
                                <span className="text-white">{selectedJob.size}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-700 pb-1">
                                <span className="text-gray-500">PAGES</span>
                                <span className="text-white">{selectedJob.pages}</span>
                            </div>
                             <div className="flex justify-between border-b border-gray-700 pb-1">
                                <span className="text-gray-500">TYPE</span>
                                <span className="text-white">{selectedJob.type}</span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                             <div className="inline-block bg-arcade-red/20 text-arcade-red text-[10px] font-press-start px-2 py-1">
                                 AUTO-DELETE SCHEDULED
                             </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </SectionContainer>
  );
};

const BeltItem: React.FC<{ delay: number, job: Job, xPos: string, onClick: () => void }> = ({ delay, job, xPos, onClick }) => (
    <motion.button
        className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group hover:scale-110 transition-transform focus:outline-none"
        initial={{ left: "-20%" }}
        animate={{ left: xPos }}
        transition={{ duration: 2, delay: delay, type: "spring", stiffness: 50 }}
        onClick={onClick}
    >
        <div className="relative">
             <FileText size={48} className={`${job.color} drop-shadow-lg`} />
             <div className="absolute -top-2 -right-2 bg-white text-black text-[8px] font-press-start px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                 INFO
             </div>
        </div>
        <div className="bg-black/80 px-2 py-1 border border-gray-600 text-xs font-vt323 text-white group-hover:border-white transition-colors">
            {job.label}
        </div>
        <div className="text-[10px] font-press-start text-gray-500 uppercase">{job.status}</div>
    </motion.button>
);

const StatBox: React.FC<{ label: string, value: string, icon: any }> = ({ label, value, icon: Icon }) => (
    <div className="bg-gray-800 p-3 border border-gray-700 text-center flex flex-col items-center justify-center hover:bg-gray-700 transition-colors">
        <Icon size={16} className="text-gray-500 mb-2" />
        <div className="text-gray-500 font-press-start text-[8px] mb-1">{label}</div>
        <div className="text-arcade-yellow font-vt323 text-2xl">{value}</div>
    </div>
);

export default QueueSection;