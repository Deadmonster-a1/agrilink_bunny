import React from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

export function PageWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      transition={{ 
        duration: 0.45, 
        ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier for premium feel
      }}
      className="w-full h-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}
