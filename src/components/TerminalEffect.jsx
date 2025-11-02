import React from 'react';
import { motion } from 'framer-motion';
import './TerminalEffect.css';

const TerminalEffect = ({ children, className = "" }) => {
  return (
    <div className={`terminal-effect ${className}`}>
      {children}
      <motion.div 
        className="scan-line"
        initial={{ y: -100 }}
        animate={{ y: '100vh' }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear"
        }}
      />
    </div>
  );
};

export default TerminalEffect;