import { useState, useEffect } from 'react';

function App() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annually'>('annually');
  const [prompt, setPrompt] = useState('A futuristic city floating in the clouds, cyberpunk style, vibrant purple and teal lighting');
  const [demoState, setDemoState] = useState<'idle' | 'generating' | 'result'>('idle');
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingTexts = [
    'Accessing Aether models...',
    'Synthesizing latent variables...',
    'Rendering high-fidelity output...',
    'Compiling assets...'
  ];

  const suggestions = [
    'Cyberpunk neon alleyways',
    'Glassmorphic UI design mockup',
    '3D abstract obsidian sphere',
    'Biophilic spaceship interior'
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (demoState === 'generating') {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev >= loadingTexts.length - 1) {
            clearInterval(interval);
            setDemoState('result');
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [demoState]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setDemoState('generating');
  };

  const selectSuggestion = (sug: string) => {
    setPrompt(sug);
    setDemoState('idle');
  };

  return (
    <>
      {/* Background Orbs */}
      <div className="glow-orb glow-1"></div>
      <div className="glow-orb glow-2"></div>

      {/* Navigation Header */}
      <nav className="navbar">
        <div className="container navbar-container">
          <a href="#" className="logo">
            <span className="logo-dot"></span>
            Aether AI
          </a>
          <ul className="nav-links">
            <li><a href="#features" className="nav-link">Features</a></li>
            <li><a href="#demo" className="nav-link">Interactive Demo</a></li>
            <li><a href="#pricing" className="nav-link">Pricing</a></li>
          </ul>
          <a href="#pricing" className="btn btn-secondary">Get Started</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="container">
          <div className="badge">
            <span className="badge-dot"></span>
            Now in public beta: Version 2.0 has arrived
          </div>
          <h1 className="hero-title">
            Synthesize your designs at the speed of <span>thought</span>
          </h1>
          <p className="hero-subtitle">
            Aether AI is a next-generation creative companion. Input a textual prompt, code guideline, or structure, and watch ideas materialize instantly in high fidelity.
          </p>
          <div className="hero-actions">
            <a href="#demo" className="btn btn-primary">
              Try Interactive Demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="#features" className="btn btn-secondary">Learn More</a>
          </div>

          {/* Interactive Demo Section */}
          <div id="demo" className="demo-container">
            <div className="demo-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="window-title">Aether AI Playground</div>
              <div style={{ width: '48px' }}></div>
            </div>
            
            <div className="demo-content">
              <div className="demo-input-panel">
                <span className="input-label">1. Select a concept idea</span>
                <div className="prompt-suggestions">
                  {suggestions.map((sug, idx) => (
                    <button 
                      key={idx} 
                      className="suggestion-pill"
                      onClick={() => selectSuggestion(sug)}
                      type="button"
                    >
                      {sug}
                    </button>
                  ))}
                </div>

                <span className="input-label">2. Refine the prompt text</span>
                <textarea 
                  className="demo-textarea"
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    if (demoState === 'result') setDemoState('idle');
                  }}
                  placeholder="Describe what you want to synthesize..."
                />
                
                <button 
                  onClick={handleGenerate}
                  className="btn btn-primary"
                  style={{ width: '100%', borderRadius: '12px' }}
                  disabled={demoState === 'generating'}
                  type="button"
                >
                  {demoState === 'generating' ? 'Generating...' : 'Synthesize Asset'}
                </button>
              </div>

              <div className="demo-output-panel">
                {demoState === 'idle' && (
                  <div className="output-placeholder">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                    <p>Your synthesized asset output will render here.</p>
                    <p style={{ fontSize: '13px', marginTop: '4px' }}>Click "Synthesize Asset" to run the generation pipeline.</p>
                  </div>
                )}

                {demoState === 'generating' && (
                  <div className="output-loader">
                    <div className="spinner"></div>
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                      {loadingTexts[loadingStep]}
                    </span>
                  </div>
                )}

                {demoState === 'result' && (
                  <div className="generation-result">
                    <div className="gradient-art">
                      <div className="art-overlay-text">
                        ✨ Synthesized asset for:<br/>
                        <span style={{ color: 'var(--text-primary)', fontStyle: 'italic', fontSize: '14px', fontWeight: 500 }}>"{prompt}"</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Designed for Creators</h2>
            <p className="section-subtitle">
              Aether streamlines creative development, eliminating rendering bottlenecks and boilerplate creation in seconds.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </div>
              <h3 className="feature-card-title">Instant Synthesis</h3>
              <p className="feature-card-desc">
                Compile complex patterns and components in under 2 seconds, powered by our next-gen neural rendering clusters.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3 className="feature-card-title">Multi-Layer Output</h3>
              <p className="feature-card-desc">
                Receive fully layered, vector-compatible SVGs and clean assets that easily plug into Figma, Sketch, or direct code.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3 className="feature-card-title">Clean Integrations</h3>
              <p className="feature-card-desc">
                Direct export to react components and HTML styles, saving hours of manual conversion and stylesheet construction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Flexible Pricing Plan</h2>
            <p className="section-subtitle">
              Scale up your design pipeline with simple, transparent billing options.
            </p>
          </div>

          <div className="pricing-toggle-container">
            <button 
              className={`pricing-toggle-btn ${billingPeriod === 'monthly' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('monthly')}
              type="button"
            >
              Monthly
            </button>
            <button 
              className={`pricing-toggle-btn ${billingPeriod === 'annually' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('annually')}
              type="button"
            >
              Annually <span className="discount-tag">-20%</span>
            </button>
          </div>

          <div className="pricing-grid">
            {/* Starter Plan */}
            <div className="pricing-card">
              <h4 className="pricing-name">Creative Starter</h4>
              <div className="pricing-price">
                ${billingPeriod === 'monthly' ? '19' : '15'}
                <span>/mo</span>
              </div>
              <ul className="pricing-features">
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  500 Generation Credits / month
                </li>
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Standard Synthesis speed
                </li>
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Export to PNG, SVG, JSX
                </li>
              </ul>
              <a href="#" className="btn btn-secondary" style={{ width: '100%', borderRadius: '12px' }}>Start Starter Trial</a>
            </div>

            {/* Pro Plan */}
            <div className="pricing-card popular">
              <h4 className="pricing-name">Aether Professional</h4>
              <div className="pricing-price">
                ${billingPeriod === 'monthly' ? '49' : '39'}
                <span>/mo</span>
              </div>
              <ul className="pricing-features">
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Unlimited Generations
                </li>
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Ultra priority synthesis speed
                </li>
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  API developer access integration
                </li>
                <li className="pricing-feature">
                  <svg className="pricing-feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  24/7 dedicated support desk
                </li>
              </ul>
              <a href="#" className="btn btn-primary" style={{ width: '100%', borderRadius: '12px' }}>Start Professional Trial</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <a href="#" className="logo">
              <span className="logo-dot"></span>
              Aether AI
            </a>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Documentation</a></li>
              <li><a href="#" className="footer-link">Contact</a></li>
            </ul>
          </div>
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} Aether AI Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
