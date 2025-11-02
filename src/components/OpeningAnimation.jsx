import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './OpeningAnimation.css';

const OpeningAnimation = ({ onFinish }) => {
  const [showCO2, setShowCO2] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    console.log('OpeningAnimation mounted');
    const timer1 = setTimeout(() => {
      console.log('Setting showCO2 to true');
      setShowCO2(true);
    }, 500);
    const timer2 = setTimeout(() => {
      console.log('Setting showMap to true');
      setShowMap(true);
    }, 1500);
    const timer3 = setTimeout(() => {
      console.log('Setting showText to true');
      setShowText(true);
    }, 2500);
    const timer4 = setTimeout(() => {
      console.log('Calling onFinish callback');
      if (onFinish) {
        onFinish();
      } else {
        console.log('onFinish is not provided');
      }
    }, 4000);

    return () => {
      console.log('Clearing timers');
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onFinish]);

  return (
    <div className="opening-animation">
      <div className="animation-content">
        <motion.div
          className="logo-container"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <motion.div
            className="co2-symbol"
            initial={{ opacity: 0 }}
            animate={{ opacity: showCO2 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            CO₂
          </motion.div>
          
          <motion.div
            className="plus-symbol"
            initial={{ opacity: 0 }}
            animate={{ opacity: showCO2 ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            +
          </motion.div>
          
          <motion.div
            className="map-symbol"
            initial={{ opacity: 0 }}
            animate={{ opacity: showMap ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            🗺️
          </motion.div>
        </motion.div>
        
        <motion.div
          className="title-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 20 }}
          transition={{ duration: 0.8 }}
        >
          <h1>VERDE</h1>
          <p>Digital Twin for CO₂ Emissions</p>
        </motion.div>
        
        <motion.div
          className="loading-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: showText ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p>Initializing 3D Environment...</p>
          <div className="loading-bar">
            <motion.div
              className="loading-progress"
              initial={{ width: "0%" }}
              animate={{ width: showText ? "100%" : "0%" }}
              transition={{ duration: 1.5 }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OpeningAnimation;