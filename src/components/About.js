import React from 'react';

function About() {
  return (
    <section id="about" className="about-section" aria-label="About Anupoju Sai Eswar Kumar">
      <div className="container">
        <div className="section-header">
          <div className="terminal-prompt-badge">
            <span className="prompt-symbol">$</span>
            <span>cat ~/about/readme.md</span>
          </div>
          <h2 className="section-title">// 01. About Me</h2>
          <p className="section-subtitle">
            Authentic background, core academic credentials, and software engineering philosophy.
          </p>
        </div>

        <div className="about-grid">
          {/* Bio Story & Education */}
          <div className="about-card">
            <h3 className="about-card-title">
              <span className="code-comment">&gt;</span> Engineering Focus
            </h3>
            <p className="about-text">
              I am a Software Engineer and Full Stack Developer with hands-on experience in production environments. 
              My engineering work is rooted in building reliable server-side microservices, intuitive modern user interfaces, 
              and native Android solutions with Kotlin and Jetpack Compose.
            </p>
            <p className="about-text">
              With a formal academic foundation in Computer Science and Engineering specializing in Artificial Intelligence 
              and Machine Learning, I am passionate about bridging traditional distributed software systems with practical 
              generative AI capabilities, such as Retrieval-Augmented Generation (RAG) and embedding-based search.
            </p>

            <div className="education-box">
              <div className="code-comment" style={{ marginBottom: '0.5rem', fontSize: '0.8rem' }}>
                // Academic Credentials
              </div>
              <h4 className="education-title">
                B.Tech in Computer Science and Engineering (AI &amp; ML)
              </h4>
              <p className="education-meta">
                NRI Institute of Technology • Nov 2021 – Apr 2025
              </p>
              <div className="education-cgpa">
                <span>CGPA:</span>
                <strong>8.94</strong>
              </div>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="about-specs-list">
            <div className="spec-item">
              <span className="spec-label">Full Name</span>
              <span className="spec-val">Anupoju Sai Eswar Kumar</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Direct Email</span>
              <span className="spec-val">anupojusaieswar@gmail.com</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Current Role</span>
              <span className="spec-val">Associate Software Engineer</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Organization</span>
              <span className="spec-val">BONbLOC Technologies</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Primary Development Stacks</span>
              <span className="spec-val">Kotlin &amp; Android, React.js, NestJS, Spring Boot</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Data &amp; Infra</span>
              <span className="spec-val">PostgreSQL, MongoDB, Redis, Docker</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">AI &amp; Exploration</span>
              <span className="spec-val">OpenAI APIs, Embeddings, RAG</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">Version Control</span>
              <span className="spec-val">Git, Bitbucket</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
