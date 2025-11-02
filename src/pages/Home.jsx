import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import RollingGallery from '../components/RollingGallery';
import FaultyTerminal from '../components/FaultyTerminal';
import CesiumTest from '../components/CesiumTest';
import './Home.css';

const Home = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [showCesiumTest, setShowCesiumTest] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);
  
  const animatedTexts = [
    "Transforming Cities with Green Intelligence",
    "Visualizing CO₂ Emissions in Real-Time",
    "Optimizing Urban Sustainability",
    "Empowering Green Architects"
  ];

  // Static title without typing animation
  const staticTitle = "Visualize urban CO₂ emissions through a digital twin";

  // Typing animation effect for subtitle
  useEffect(() => {
    const handleType = () => {
      const i = loopNum % animatedTexts.length;
      const fullText = animatedTexts[i];
      
      if (isDeleting) {
        setTypedText(fullText.substring(0, typedText.length - 1));
        setTypingSpeed(40); // Faster when deleting
      } else {
        setTypedText(fullText.substring(0, typedText.length + 1));
        setTypingSpeed(80); // Normal typing speed
      }
      
      if (!isDeleting && typedText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500); // Pause at end
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };
    
    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, animatedTexts, typingSpeed]);

  // Create pixel grid effect
  useEffect(() => {
    const createPixelGrid = () => {
      const grid = document.getElementById('pixelGrid');
      if (!grid) return;
      
      // Clear existing pixels
      grid.innerHTML = '';
      
      // Create 800 pixels (40x20 grid)
      for (let i = 0; i < 800; i++) {
        const pixel = document.createElement('div');
        pixel.className = 'pixel';
        
        // Randomly assign some pixels as hotspots (red) or improved zones (green)
        const random = Math.random();
        if (random < 0.1) {
          pixel.classList.add('hotspot');
        } else if (random < 0.3) {
          pixel.classList.add('improved');
        }
        
        // Add hover effect
        pixel.addEventListener('mouseenter', () => {
          pixel.style.backgroundColor = '#008000'; // Updated green
          pixel.style.boxShadow = '0 0 15px rgba(0, 128, 0, 0.9)';
          pixel.style.zIndex = '2';
          pixel.style.transform = 'scale(1.2) skew(-5deg, -5deg)';
          
          // Add ripple effect to nearby pixels
          const nearbyPixels = getNearbyPixels(i, 5);
          nearbyPixels.forEach((nearbyPixel, index) => {
            setTimeout(() => {
              if (nearbyPixel) {
                nearbyPixel.style.backgroundColor = 'rgba(0, 128, 0, 0.7)';
                nearbyPixel.style.boxShadow = '0 0 10px rgba(0, 128, 0, 0.7)';
                nearbyPixel.style.transform = 'scale(1.1) skew(-3deg, -3deg)';
                setTimeout(() => {
                  resetPixelColor(nearbyPixel);
                }, 300);
              }
            }, index * 50);
          });
        });
        
        pixel.addEventListener('mouseleave', () => {
          resetPixelColor(pixel);
          pixel.style.zIndex = '1';
          pixel.style.transform = 'scale(1) skew(0, 0)';
        });
        
        grid.appendChild(pixel);
      }
      
      // Animate pixels to form words after a delay
      setTimeout(() => {
        formWordsInGrid();
      }, 3000);
    };
    
    // Reset pixel to its original color based on class
    const resetPixelColor = (pixel) => {
      if (pixel.classList.contains('hotspot')) {
        pixel.style.backgroundColor = '#800024'; // Updated deep red
        pixel.style.boxShadow = '0 0 10px rgba(128, 0, 36, 0.7)';
      } else if (pixel.classList.contains('improved')) {
        pixel.style.backgroundColor = '#008000'; // Updated green
        pixel.style.boxShadow = '0 0 10px rgba(0, 128, 0, 0.7)';
      } else {
        pixel.style.backgroundColor = 'rgba(0, 128, 0, 0.2)';
        pixel.style.boxShadow = 'none';
      }
      pixel.style.transform = 'scale(1) skew(0, 0)';
    };
    
    // Helper function to get nearby pixels
    const getNearbyPixels = (index, radius) => {
      const pixels = Array.from(document.querySelectorAll('.pixel'));
      const row = Math.floor(index / 40);
      const col = index % 40;
      const nearby = [];
      
      for (let r = Math.max(0, row - radius); r <= Math.min(19, row + radius); r++) {
        for (let c = Math.max(0, col - radius); c <= Math.min(39, col + radius); c++) {
          const distance = Math.sqrt(Math.pow(r - row, 2) + Math.pow(c - col, 2));
          if (distance <= radius && distance > 0) {
            nearby.push(pixels[r * 40 + c]);
          }
        }
      }
      
      return nearby;
    };
    
    // Function to form words in the grid
    const formWordsInGrid = () => {
      const grid = document.getElementById('pixelGrid');
      if (!grid) return;
      
      const pixels = Array.from(grid.querySelectorAll('.pixel'));
      const words = ['REDUCE', 'GREEN'];
      
      // Clear any existing word formations
      pixels.forEach(pixel => {
        pixel.classList.remove('word-pixel');
      });
      
      // Form each word with a delay
      words.forEach((word, wordIndex) => {
        setTimeout(() => {
          formWord(word, wordIndex * 2000);
        }, wordIndex * 3000);
      });
    };
    
    // Function to form a single word with more edgy/distorted effect
    const formWord = (word, delay) => {
      const grid = document.getElementById('pixelGrid');
      if (!grid) return;
      
      const pixels = Array.from(grid.querySelectorAll('.pixel'));
      const wordLength = word.length;
      
      // Starting position (centered for the word)
      const startRow = Math.floor(10 - 1); // Center row minus half height
      const startCol = Math.floor(20 - wordLength / 2); // Center column minus half word length
      
      // Form each letter with distortion effects
      for (let i = 0; i < wordLength; i++) {
        const letter = word[i];
        const col = startCol + i;
        
        // Highlight the pixel for this letter
        if (startRow >= 0 && startRow < 20 && col >= 0 && col < 40) {
          const pixelIndex = startRow * 40 + col;
          const pixel = pixels[pixelIndex];
          
          if (pixel) {
            setTimeout(() => {
              pixel.classList.add('word-pixel');
              pixel.style.backgroundColor = '#008000';
              pixel.style.boxShadow = '0 0 20px rgba(0, 128, 0, 1)';
              pixel.style.transform = 'scale(1.5) skew(-10deg, -10deg)';
              
              // Add glitch effect
              pixel.style.animation = 'glitch 0.3s infinite';
              
              // Remove word pixel class after a while
              setTimeout(() => {
                pixel.classList.remove('word-pixel');
                resetPixelColor(pixel);
              }, 2000);
            }, delay + i * 200);
          }
        }
      }
    };
    
    // Create grid when component mounts
    createPixelGrid();
    
    // Recreate grid on resize
    window.addEventListener('resize', createPixelGrid);
    
    return () => {
      window.removeEventListener('resize', createPixelGrid);
    };
  }, []);

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-grid">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="static-title"
            >
              {staticTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="animated-text-container"
            >
              {typedText}
              <span className="cursor">|</span>
            </motion.p>
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div 
                className="stat-item"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="stat-number">500+</div>
                <div className="stat-label">Cities Monitored</div>
              </motion.div>
              <motion.div 
                className="stat-item"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="stat-number">25%</div>
                <div className="stat-label">Avg. Emission Reduction</div>
              </motion.div>
              <motion.div 
                className="stat-item"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="stat-number">10K+</div>
                <div className="stat-label">Professionals</div>
              </motion.div>
            </motion.div>
            <motion.div
              className="cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/dashboard" className="btn primary-btn">
                  Open Dashboard
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/about" className="btn secondary-btn">
                  Learn More
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button 
                  className="btn secondary-btn"
                  onClick={() => setShowCesiumTest(!showCesiumTest)}
                >
                  {showCesiumTest ? 'Hide Cesium Test' : 'Test Cesium'}
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="visual-container">
              <motion.div 
                className="visual-element visual-element-1"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              ></motion.div>
              <motion.div 
                className="visual-element visual-element-2"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, -5, 0, 5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 0.5
                }}
              ></motion.div>
              <motion.div 
                className="visual-element visual-element-3"
                animate={{ 
                  scale: [1, 1.15, 1],
                  rotate: [0, 3, 0, -3, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1
                }}
              ></motion.div>
              <motion.div 
                className="visual-element visual-element-4"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, -3, 0, 3, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1.5
                }}
              ></motion.div>
              <motion.div 
                className="visual-center"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: 360
                }}
                transition={{ 
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <div className="co2-marker"></div>
                <div className="co2-pulse"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {showCesiumTest && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container">
              <CesiumTest />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="gallery-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Urban Innovation Gallery
          </motion.h2>
          <RollingGallery />
        </div>
      </section>

      {/* Interactive Pixel Background Section */}
      <section className="pixel-background-section">
        <div className="pixel-background-container">
          <div className="pixel-grid" id="pixelGrid"></div>
          <div className="pixel-content">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
Locate. Reduce. Verde
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              
            </motion.p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Why Choose Verde?
          </motion.h2>
          
          <div className="features-grid">
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                🗺️
              </motion.div>
              <h3>3D City Modeling</h3>
              <p>Interactive 3D visualization of urban environments with real-time CO₂ emission mapping.</p>
            </motion.div>
            
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                🌿
              </motion.div>
              <h3>CO₂ Intervention Simulation</h3>
              <p>Drag-and-drop green solutions to see immediate impact on emission levels.</p>
            </motion.div>
            
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className="feature-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                📊
              </motion.div>
              <h3>Data Analytics</h3>
              <p>Advanced analytics and reporting tools for informed decision-making.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="terminal-section">
        <div className="container">
          <FaultyTerminal>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              System Status: <span className="status-active">ACTIVE</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              CO₂ Digital Twin Engine: <span className="status-ok">ONLINE</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              3D Visualization Module: <span className="status-ok">ONLINE</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Data Processing Unit: <span className="status-ok">ONLINE</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Last Update: {new Date().toLocaleString()}
            </motion.p>
            <div className="terminal-output">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                &gt; Initializing CO₂ mapping for Delhi region...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                &gt; <span className="glitch-text">L_o_a_d_i_n_g_ _e_n_v_i_r_o_n_m_e_n_t_a_l_ _d_a_t_a_...</span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                &gt; <span className="error-text">WARNING: High CO₂ levels detected in sector 7B</span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                &gt; <span className="success-text">SOLUTION: Deploy vertical gardens to reduce emissions by 25%</span>
              </motion.p>
            </div>
          </FaultyTerminal>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Ready to Transform Your City?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Join thousands of urban planners and architects using Verde to build sustainable futures.
              Our platform provides the tools you need to create greener, more livable cities.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/signup" className="btn primary-btn">
                Get Started Today
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};


export default Home;
