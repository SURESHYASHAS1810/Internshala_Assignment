import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import '../styles/landing.css';

const Landing = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const navigate = useNavigate();

  const featureDetails = {
    taskManagement: {
      title: 'Task Management',
      shortDesc: 'Create, edit, and delete tasks with ease.',
      fullDesc: 'Full CRUD operations with intuitive interface. Add tasks with titles and descriptions, edit them anytime, and delete when complete. Organize your workflow efficiently.'
    },
    statusTracking: {
      title: 'Status Tracking',
      shortDesc: 'Track task progress with three status options.',
      fullDesc: 'Monitor task lifecycle with Todo, In Progress, and Done statuses. Visual indicators help you understand your workload at a glance. Drag & drop to update status instantly.'
    },
    autoSave: {
      title: 'Auto-Save Technology',
      shortDesc: 'Your tasks are automatically saved locally.',
      fullDesc: 'Every change is instantly synced with localStorage. No data loss, offline-first architecture. Your data is always safe and accessible even without internet connection.'
    },
    cloneTasks: {
      title: 'Clone & Duplicate',
      shortDesc: 'Duplicate existing tasks instantly.',
      fullDesc: 'Perfect for recurring work patterns. One-click duplication creates exact copies of tasks. Great for daily standup items, recurring meetings, or template-based workflows.'
    },
    responsive: {
      title: 'Responsive Design',
      shortDesc: 'Works on mobile, tablet, and desktop.',
      fullDesc: 'Fully responsive layout adapts to any screen size. Touch-optimized for mobile devices. Desktop experience optimized for productivity. Seamless experience everywhere.'
    },
    beautifulUI: {
      title: 'Premium UI/UX',
      shortDesc: 'Modern design with smooth animations.',
      fullDesc: '3D graphics, gradient backgrounds, and glassmorphism effects. GSAP-powered animations at 60 FPS. Every interaction is smooth and delightful. Professional-grade visual design.'
    }
  };

  useEffect(() => {
    // Animate hero content on mount
    gsap.fromTo(
      '.hero-content h1',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.hero-content p',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.hero-buttons',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.hero-image',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, delay: 0.3, ease: 'power3.out' }
    );

    // Scroll listener
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-content">
            <div className="navbar-left">
              <div className="logo">
                <h2>Storewise</h2>
              </div>
              <div className="nav-links">
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#benefits">Benefits</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1>Manage Your Tasks Beautifully</h1>
            <p>
              Stay organized and productive with Storewise - a modern task management 
              application built with cutting-edge technology and stunning design.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn-primary btn-large"
                onClick={() => navigate('/boards')}
              >
                Start Managing Tasks
              </button>
              <button className="btn-secondary btn-large">Watch Demo</button>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-card">
              <div className="card-header">📋 Task Dashboard</div>
              <div className="card-item">Create Task</div>
              <div className="card-item">View Tasks</div>
              <div className="card-item">Update Status</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-header">
            <h2>Powerful Features</h2>
            <p>Everything you need to stay organized and productive</p>
            <div className="feature-highlights">
              <span>🎯 Task Management</span>
              <span>📊 Status Tracking</span>
              <span>💾 Auto-Save Technology</span>
            </div>
          </div>

          <div className="features-grid">
            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('taskManagement')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">🎯</div>
              <h3>{featureDetails.taskManagement.title}</h3>
              <p className={hoveredFeature === 'taskManagement' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'taskManagement' 
                  ? featureDetails.taskManagement.fullDesc
                  : featureDetails.taskManagement.shortDesc
                }
              </p>
              {hoveredFeature === 'taskManagement' && (
                <div className="feature-tooltip">
                  💡 Create unlimited tasks, edit details anytime, delete completed ones
                </div>
              )}
            </div>

            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('statusTracking')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">📊</div>
              <h3>{featureDetails.statusTracking.title}</h3>
              <p className={hoveredFeature === 'statusTracking' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'statusTracking'
                  ? featureDetails.statusTracking.fullDesc
                  : featureDetails.statusTracking.shortDesc
                }
              </p>
              {hoveredFeature === 'statusTracking' && (
                <div className="feature-tooltip">
                  💡 Visual status indicators with drag-and-drop organization
                </div>
              )}
            </div>

            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('autoSave')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">💾</div>
              <h3>{featureDetails.autoSave.title}</h3>
              <p className={hoveredFeature === 'autoSave' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'autoSave'
                  ? featureDetails.autoSave.fullDesc
                  : featureDetails.autoSave.shortDesc
                }
              </p>
              {hoveredFeature === 'autoSave' && (
                <div className="feature-tooltip">
                  💡 Real-time sync with localStorage, works offline
                </div>
              )}
            </div>

            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('cloneTasks')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">🔄</div>
              <h3>{featureDetails.cloneTasks.title}</h3>
              <p className={hoveredFeature === 'cloneTasks' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'cloneTasks'
                  ? featureDetails.cloneTasks.fullDesc
                  : featureDetails.cloneTasks.shortDesc
                }
              </p>
              {hoveredFeature === 'cloneTasks' && (
                <div className="feature-tooltip">
                  💡 Perfect for recurring tasks and template-based workflows
                </div>
              )}
            </div>

            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('responsive')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">📱</div>
              <h3>{featureDetails.responsive.title}</h3>
              <p className={hoveredFeature === 'responsive' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'responsive'
                  ? featureDetails.responsive.fullDesc
                  : featureDetails.responsive.shortDesc
                }
              </p>
              {hoveredFeature === 'responsive' && (
                <div className="feature-tooltip">
                  💡 Mobile-optimized with touch-friendly interface
                </div>
              )}
            </div>

            <div 
              className="feature-card"
              onMouseEnter={() => setHoveredFeature('beautifulUI')}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="feature-icon">✨</div>
              <h3>{featureDetails.beautifulUI.title}</h3>
              <p className={hoveredFeature === 'beautifulUI' ? 'feature-desc-full' : 'feature-desc'}>
                {hoveredFeature === 'beautifulUI'
                  ? featureDetails.beautifulUI.fullDesc
                  : featureDetails.beautifulUI.shortDesc
                }
              </p>
              {hoveredFeature === 'beautifulUI' && (
                <div className="feature-tooltip">
                  💡 3D graphics, glassmorphism, and smooth 60 FPS animations
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Simple and intuitive workflow</p>
          </div>

          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Create a Task</h3>
              <p>Click the "Create Task" button and fill in the task details.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Organize</h3>
              <p>Set the status and description for better organization.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Track Progress</h3>
              <p>Update task status as you complete your work.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">4</div>
              <h3>Stay Productive</h3>
              <p>Complete tasks and build your productivity streak!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits" id="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>⚡ Lightning Fast</h3>
              <p>Optimized performance with instant interactions</p>
            </div>

            <div className="benefit-item">
              <h3>🛡️ Secure</h3>
              <p>Your data is stored locally on your device</p>
            </div>

            <div className="benefit-item">
              <h3>🎨 Beautiful</h3>
              <p>Modern design with premium 3D effects</p>
            </div>

            <div className="benefit-item">
              <h3>🚀 Scalable</h3>
              <p>Handles unlimited tasks without slowdown</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h2>100%</h2>
              <p>Feature Complete</p>
            </div>

            <div className="stat-card">
              <h2>60 FPS</h2>
              <p>Smooth Animations</p>
            </div>

            <div className="stat-card">
              <h2>A+</h2>
              <p>Quality Grade</p>
            </div>

            <div className="stat-card">
              <h2>0ms</h2>
              <p>Load Delay</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Organized?</h2>
            <p>Start managing your tasks today with Storewise</p>
            <button 
              className="btn-primary btn-xlarge"
              onClick={() => navigate('/boards')}
            >
              Launch App Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Storewise</h4>
              <p>A beautiful task management application built with React and modern technologies.</p>
            </div>

            <div className="footer-section">
              <h4>Features</h4>
              <ul>
                <li><a href="#features">Task Management</a></li>
                <li><a href="#features">Status Tracking</a></li>
                <li><a href="#features">Auto-Save</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Resources</h4>
              <ul>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#benefits">Benefits</a></li>
                <li><a href="#features">Features</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Developer</h4>
              <ul>
                <li><a href="https://github.com">GitHub</a></li>
                <li><a href="https://github.com">Documentation</a></li>
                <li><a href="https://github.com">Issues</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Storewise. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
