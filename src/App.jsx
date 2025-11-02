import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import OpeningAnimation from './components/OpeningAnimation';
import BackgroundAnimation from './components/BackgroundAnimation';
import Dashboard from './pages/Dashboard';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/App.css';

function App() {
  const [showOpeningAnimation, setShowOpeningAnimation] = useState(true);

  const handleAnimationFinish = () => {
    console.log('handleAnimationFinish called');
    setShowOpeningAnimation(false);
  };

  // Debugging: log when the animation should finish
  useEffect(() => {
    console.log('showOpeningAnimation state changed:', showOpeningAnimation);
    if (!showOpeningAnimation) {
      console.log('Opening animation finished, showing main content');
    }
  }, [showOpeningAnimation]);

  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          {showOpeningAnimation ? (
            <OpeningAnimation onFinish={handleAnimationFinish} />
          ) : (
            <>
              <Header />
              <BackgroundAnimation />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
              <Footer />
            </>
          )}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;