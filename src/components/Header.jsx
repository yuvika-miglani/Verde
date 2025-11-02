import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header 
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Link to="/">VERDE</Link>
        </motion.div>
        
        <nav className="nav">
          <ul className="nav-list">
            <motion.li 
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/">Home</Link>
            </motion.li>
            <motion.li 
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/about">About</Link>
            </motion.li>
            <motion.li 
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/services">Services</Link>
            </motion.li>
            <motion.li 
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/dashboard">Dashboard</Link>
            </motion.li>
            <motion.li 
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/contact">Contact</Link>
            </motion.li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <motion.div 
            className="theme-toggle-small"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <input 
              type="checkbox" 
              id="theme-toggle" 
              className="theme-checkbox"
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
            <label htmlFor="theme-toggle" className="theme-label">
              <span className="theme-slider"></span>
            </label>
          </motion.div>
          
          <div className="auth-buttons">
            <motion.button 
              className="login-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/login">Login</Link>
            </motion.button>
            <motion.button 
              className="signup-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/signup">Sign Up</Link>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;