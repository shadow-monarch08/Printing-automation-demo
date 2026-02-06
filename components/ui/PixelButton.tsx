import React from 'react';
import { motion } from 'framer-motion';

interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  fullWidth?: boolean;
}

const PixelButton: React.FC<PixelButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  fullWidth = false
}) => {
  const getColors = () => {
    switch (variant) {
      case 'primary': return 'bg-arcade-green text-black hover:bg-white';
      case 'secondary': return 'bg-transparent border-2 border-arcade-cyan text-arcade-cyan hover:bg-arcade-cyan hover:text-black';
      case 'danger': return 'bg-arcade-red text-white hover:bg-white hover:text-red-600';
      default: return 'bg-arcade-green text-black';
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative px-6 py-4 font-press-start text-xs sm:text-sm uppercase tracking-wider
        pixel-corners transition-colors duration-200
        ${getColors()}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
};

export default PixelButton;
