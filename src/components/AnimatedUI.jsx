import { useState, useEffect } from 'react';
import gsap from 'gsap';

const AnimatedUI = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Animate UI elements on mount
    gsap.fromTo(
      '.ui-container',
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, delay: 0.2, ease: 'back.out' }
    );

    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="animated-ui-wrapper">
      {/* Animated Background Elements */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Animated Loading Screen */}
      {isLoading && (
        <div className="loading-screen">
          <div className="loading-cube">
            <div className="loading-face"></div>
            <div className="loading-face"></div>
            <div className="loading-face"></div>
            <div className="loading-face"></div>
            <div className="loading-face"></div>
            <div className="loading-face"></div>
          </div>
          <div className="loading-text">
            <span>Loading</span>
            <span className="dot">.</span>
            <span className="dot">.</span>
            <span className="dot">.</span>
          </div>
        </div>
      )}

      {/* Main Content with blur effect */}
      <div className="ui-container">
        <div className="content-wrapper">
          {children}
        </div>
      </div>

      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Glassmorphism Cards Background */}
      <div className="glass-background">
        <div className="glass-card glass-1"></div>
        <div className="glass-card glass-2"></div>
        <div className="glass-card glass-3"></div>
      </div>
    </div>
  );
};

export default AnimatedUI;
