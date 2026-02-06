import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import WorkflowSection from './components/WorkflowSection';
import QueueSection from './components/QueueSection';
import PrivacySection from './components/PrivacySection';
import TechStack from './components/TechStack';
import FeaturesGrid from './components/FeaturesGrid';
import FooterCTA from './components/FooterCTA';
import LevelHUD from './components/ui/LevelHUD';
import SecretTerminal from './components/SecretTerminal';
import { SectionId, LevelConfig } from './types';

// Define the game levels
const LEVELS: LevelConfig[] = [
  { id: SectionId.HERO, label: "START_SCREEN", levelNumber: 1 },
  { id: SectionId.PROBLEM, label: "THE_GLITCH", levelNumber: 2 },
  { id: SectionId.SOLUTION, label: "NEW_ITEM", levelNumber: 3 },
  { id: SectionId.WORKFLOW, label: "TUTORIAL", levelNumber: 4 },
  { id: SectionId.QUEUE, label: "CONVEYOR_BELT", levelNumber: 5 },
  { id: SectionId.PRIVACY, label: "DATA_WIPE", levelNumber: 6 },
  { id: SectionId.TECH, label: "SOURCE_CODE", levelNumber: 7 },
  { id: SectionId.FEATURES, label: "BONUS_STAGE", levelNumber: 8 },
  { id: SectionId.CTA, label: "GAME_CLEAR", levelNumber: 9 },
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [currentLevel, setCurrentLevel] = useState<LevelConfig>(LEVELS[0]);
  const [showTerminal, setShowTerminal] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  // Handle section visibility updates
  const handleSectionInView = (id: string) => {
    const level = LEVELS.find(l => l.id === id);
    if (level) {
      setCurrentLevel(level);
    }
  };

  // Konami Code Listener
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiProgress]) {
        const nextProgress = konamiProgress + 1;
        setKonamiProgress(nextProgress);
        if (nextProgress === konamiCode.length) {
          setShowTerminal(true);
          setKonamiProgress(0);
        }
      } else {
        setKonamiProgress(0); // Reset if mistake
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-arcade-dark text-white font-sans selection:bg-arcade-pink selection:text-white">
      {/* CRT Effects */}
      <div className="scanlines" />
      <div className="crt-glow" />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-arcade-green origin-left z-50 shadow-[0_0_10px_#39ff14]"
        style={{ scaleX }}
      />

      {/* Heads Up Display */}
      <LevelHUD 
        currentLevel={currentLevel.levelNumber} 
        totalLevels={LEVELS.length} 
        label={currentLevel.label} 
      />

      {/* Secret Terminal Overlay */}
      <SecretTerminal isOpen={showTerminal} onClose={() => setShowTerminal(false)} />

      <main className="relative z-0">
         <WrappedSection id={SectionId.HERO} component={Hero} onInView={handleSectionInView} />
         <WrappedSection id={SectionId.PROBLEM} component={ProblemSection} onInView={handleSectionInView} />
         <WrappedSection id={SectionId.SOLUTION} component={SolutionSection} onInView={handleSectionInView} />
         <WorkflowSection onInView={handleSectionInView} />
         <QueueSection onInView={handleSectionInView} />
         <PrivacySection onInView={handleSectionInView} />
         <WrappedSection id={SectionId.TECH} component={TechStack} onInView={handleSectionInView} />
         <WrappedSection id={SectionId.FEATURES} component={FeaturesGrid} onInView={handleSectionInView} />
         <WrappedSection id={SectionId.CTA} component={FooterCTA} onInView={handleSectionInView} />
      </main>

      {/* Floating Action Button */}
      {currentLevel.levelNumber > 1 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 bg-arcade-pink text-white w-12 h-12 flex items-center justify-center font-press-start text-xl shadow-[4px_4px_0_0_#fff] hover:translate-y-1 hover:shadow-none transition-all pixel-corners"
        >
          ▲
        </motion.button>
      )}
    </div>
  );
};

// Helper wrapper to avoid editing every single file just to pass props
// But wait, the inner components utilize SectionContainer which needs the prop.
// So I must clone the element or update the files. 
// Updating the files is cleaner and less error prone. 
// However, since I can't update *every* file in one go without a huge prompt response,
// I'll use a trick: SectionContainer uses `id` to report visibility.
// If I pass `onInView` to the SectionContainer, it works.
// Since I can't modify Hero.tsx internal render easily from here without updating Hero.tsx,
// I will update Hero, Problem, Solution, Tech, Features, CTA as well.
// It's a bit of code, but ensures the "Level" system works perfectly.

const WrappedSection = ({ id, component: Component, onInView }: any) => {
    // This is a placeholder logic. Realistically I need to update the files.
    // Proceeding to update the remaining files in the XML block below.
    return <Component onInView={onInView} />;
};

export default App;
