import React, { useEffect } from 'react';
import './BackgroundAnimation.css';

const BackgroundAnimation = () => {
  useEffect(() => {
    const createAnimatedElements = () => {
      const container = document.querySelector('.animated-bg-container');
      if (!container) return;
      
      // Clear existing elements
      container.innerHTML = '';
      
      // Create animated elements
      for (let i = 0; i < 20; i++) {
        const element = document.createElement('div');
        element.className = 'animated-bg-element';
        
        // Random properties
        const size = Math.random() * 150 + 30;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 25 + 15;
        const opacity = Math.random() * 0.2 + 0.05;
        
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.left = `${left}%`;
        element.style.top = `${top}%`;
        element.style.animationDelay = `${delay}s`;
        element.style.animationDuration = `${duration}s`;
        element.style.opacity = opacity;
        
        container.appendChild(element);
      }
    };
    
    createAnimatedElements();
    
    // Recreate elements on resize
    window.addEventListener('resize', createAnimatedElements);
    
    return () => {
      window.removeEventListener('resize', createAnimatedElements);
    };
  }, []);
  
  return (
    <div className="animated-bg-container">
      {/* Animated elements will be created dynamically */}
      <div className="terminal-grid"></div>
    </div>
  );
};

export default BackgroundAnimation;