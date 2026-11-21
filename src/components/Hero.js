import React, { useState } from 'react';

function Hero() {
  const [activeTab, setActiveTab] = useState('profile');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Terminal Bio & Details */}
          <div className="hero-content">
            <div className="hero-meta-tag">
              <span className="pulse-dot-green"></span>
              <span className="code-comment">// software_engineer.profile | active</span>
            </div>

            <h1 className="hero-name">Anupoju Sai Eswar Kumar</h1>

            <p className="hero-headline">
              Software Engineer <span className="token-bracket">|</span>{' '}
              <span className="headline-highlight">Full Stack Developer</span>{' '}
              <span className="token-bracket">|</span> AI/ML Enthusiast
            </p>

            <p className="hero-bio">
              Full-stack and native Android engineer with experience delivering production enterprise systems, 
              scalable microservices, and reactive mobile applications. Proven track record at <strong>BONbLOC Technologies</strong> with 
              Kotlin, Jetpack Compose, React, NestJS, and Spring Boot, combined with practical applied AI/RAG integrations.
            </p>

            {/* Quick Metrics Strip */}
            <div className="hero-metrics-strip">
              <div className="metric-box">
                <span className="metric-num">BONbLOC</span>
                <span className="metric-label">Associate Software Eng.</span>
              </div>
              <div className="metric-box">
                <span className="metric-num">8.94</span>
                <span className="metric-label">CGPA (B.Tech CSE - AI/ML)</span>
              </div>
              <div className="metric-box">
                <span className="metric-num">4+</span>
                <span className="metric-label">Featured Projects</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('projects')}
              >
                <span>$ view --projects</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('contact')}
              >
                <span>$ contact --me</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('experience')}
              >
                <span>$ experience</span>
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                aria-label="View or download resume PDF"
              >
                <span>$ resume.pdf</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </div>

            {/* Tech Ticker */}
            <div className="hero-tech-strip">
              <span className="tech-strip-label">// core_stack:</span>
              <div className="tech-chips-row">
                <span className="tech-tag-mono">Kotlin</span>
                <span className="tech-tag-mono">Compose</span>
                <span className="tech-tag-mono">React.js</span>
                <span className="tech-tag-mono">NestJS</span>
                <span className="tech-tag-mono">Spring Boot</span>
                <span className="tech-tag-mono">PostgreSQL</span>
                <span className="tech-tag-mono">Docker</span>
                <span className="tech-tag-mono">OpenAI RAG</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Window */}
          <div className="hero-terminal-card" aria-label="Interactive Terminal Code Editor">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-tabs-nav">
                  <button
                    type="button"
                    className={`terminal-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}
                  >
                    profile.ts
                  </button>
                  <button
                    type="button"
                    className={`terminal-tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
                    onClick={() => setActiveTab('architecture')}
                  >
                    status.sh
                  </button>
                  <button
                    type="button"
                    className={`terminal-tab-btn ${activeTab === 'highlights' ? 'active' : ''}`}
                    onClick={() => setActiveTab('highlights')}
                  >
                    stats.json
                  </button>
                </div>
                <div className="terminal-title">bash - 80x24</div>
              </div>

              <div className="terminal-body">
                {activeTab === 'profile' && (
                  <>
                    <div className="code-line">
                      <span className="line-no">01</span>
                      <span className="line-content">
                        <span className="token-keyword">const</span> <span className="token-key">engineer</span> = <span className="token-bracket">&#123;</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">02</span>
                      <span className="line-content">
                        &nbsp;&nbsp;name: <span className="token-str">"Anupoju Sai Eswar Kumar"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">03</span>
                      <span className="line-content">
                        &nbsp;&nbsp;email: <span className="token-str">"anupojusaieswar@gmail.com"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">04</span>
                      <span className="line-content">
                        &nbsp;&nbsp;role: <span className="token-str">"Associate Software Engineer"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">05</span>
                      <span className="line-content">
                        &nbsp;&nbsp;company: <span className="token-str">"BONbLOC Technologies"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">06</span>
                      <span className="line-content">
                        &nbsp;&nbsp;degree: <span className="token-str">"B.Tech CSE (AI &amp; ML)"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">07</span>
                      <span className="line-content">
                        &nbsp;&nbsp;cgpa: <span className="token-keyword">8.94</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">08</span>
                      <span className="line-content">
                        &nbsp;&nbsp;specialties: <span className="token-bracket">[</span><span className="token-str">"Mobile (Kotlin/Compose)"</span>, <span className="token-str">"Full-Stack"</span>, <span className="token-str">"AI/RAG"</span><span className="token-bracket">]</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">09</span>
                      <span className="line-content">
                        <span className="token-bracket">&#125;</span>;
                      </span>
                    </div>
                  </>
                )}

                {activeTab === 'architecture' && (
                  <>
                    <div className="code-line">
                      <span className="line-no">01</span>
                      <span className="line-content">
                        <span className="code-comment">$ bonbloc-env --verify-systems</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">02</span>
                      <span className="line-content">
                        [OK] Android Native: Kotlin 2.x + Jetpack Compose
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">03</span>
                      <span className="line-content">
                        [OK] Enterprise Backend: NestJS &amp; Spring Boot REST APIs
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">04</span>
                      <span className="line-content">
                        [OK] Databases &amp; Cache: PostgreSQL, MongoDB, Redis
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">05</span>
                      <span className="line-content">
                        [OK] Containerization: Docker + CI/CD Bitbucket
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">06</span>
                      <span className="line-content">
                        [OK] AI Layer: OpenAI API + Embedding Vector Search
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">07</span>
                      <span className="line-content">
                        <span className="code-comment">// System readiness: 100% production-ready</span>
                      </span>
                    </div>
                  </>
                )}

                {activeTab === 'highlights' && (
                  <>
                    <div className="code-line">
                      <span className="line-no">01</span>
                      <span className="line-content">
                        <span className="token-bracket">&#123;</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">02</span>
                      <span className="line-content">
                        &nbsp;&nbsp;<span className="token-key">"institution"</span>: <span className="token-str">"NRI Institute of Technology"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">03</span>
                      <span className="line-content">
                        &nbsp;&nbsp;<span className="token-key">"gpa"</span>: <span className="token-str">"8.94 / 10.0"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">04</span>
                      <span className="line-content">
                        &nbsp;&nbsp;<span className="token-key">"key_deployments"</span>: <span className="token-bracket">[</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">05</span>
                      <span className="line-content">
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="token-str">"AnganSetu Android FRS Testing"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">06</span>
                      <span className="line-content">
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="token-str">"LMS Fullstack React/NestJS/Spring Boot"</span>,
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">07</span>
                      <span className="line-content">
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="token-str">"Super AI App"</span>, <span className="token-str">"AI / RAG Experiments"</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">08</span>
                      <span className="line-content">
                        &nbsp;&nbsp;<span className="token-bracket">]</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-no">09</span>
                      <span className="line-content">
                        <span className="token-bracket">&#125;</span>
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
