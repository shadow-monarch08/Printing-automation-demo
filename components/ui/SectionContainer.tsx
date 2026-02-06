import React, { useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';

interface SectionContainerProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  onInView?: (id: string) => void;
}

const SectionContainer: React.FC<SectionContainerProps> = ({ id, className = '', children, onInView }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (isInView && onInView) {
      onInView(id);
    }
  }, [isInView, id, onInView]);

  return (
    <section 
      ref={ref}
      id={id} 
      className={`min-h-screen w-full flex flex-col justify-center items-center px-4 py-16 relative overflow-hidden border-b-2 border-arcade-cyan/20 snap-start snap-always ${className}`}
    >
      {children}
    </section>
  );
};

export default SectionContainer;