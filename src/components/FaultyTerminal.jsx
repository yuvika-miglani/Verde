import React from 'react';
import { motion } from 'framer-motion';
import './FaultyTerminal.css';

const FaultyTerminal = ({ children, className = "" }) => {
  return (
    <div className={`faulty-terminal ${className}`}>
      <div className="terminal-content">
        {children}
      </div>
      <div className="terminal-glitch-overlay"></div>
      <motion.div 
        className="terminal-scanline"
        initial={{ y: -100 }}
        animate={{ y: '100vh' }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear"
        }}
      />
      <div className="terminal-static"></div>
    </div>
  );
};

export default FaultyTerminal;