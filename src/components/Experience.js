import React from 'react';

const experiences = [
  {
    role: 'Associate Software Engineer',
    company: 'BONbLOC Technologies',
    period: 'Aug 2025 – Jun 2026',
    badge: 'Enterprise Experience',
    responsibilities: [
      'Developed native Android application modules with Kotlin and Jetpack Compose, integrating Face Recognition System (FRS) and Google ML Kit.',
      'Built and maintained full-stack features for the Learning Management Platform using React, NestJS, Spring Boot, PostgreSQL, Docker, and Redis.',
      'Integrated AI-powered chatbot functionality and workflow automation into internal enterprise platforms.',
      'Implemented AI/ML capabilities including TensorFlow Lite, mobile computer vision, NLP, and Generative AI workflows.',
      'Engineered mobile UI prototypes with Kotlin/Jetpack Compose and Flutter, integrating robust REST APIs and state management.',
      'Collaborated closely with UI/UX designers using Figma and maintained clean version control workflows via Git and Bitbucket.'
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'React.js', 'NestJS', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Docker', 'Redis', 'TensorFlow Lite', 'Bitbucket']
  }
];

function Experience() {
  return (
    <section id="experience" className="experience-section" aria-label="Professional Experience">
      <div className="container">
        <div className="section-header">
          <div className="terminal-prompt-badge">
            <span className="prompt-symbol">$</span>
            <span>git log --oneline experience/</span>
          </div>
          <h2 className="section-title">// 02. Experience</h2>
          <p className="section-subtitle">
            Professional track record and verified responsibilities at BONbLOC Technologies.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, idx) => (
            <article key={idx} className="experience-card">
              <div className="experience-header">
                <div className="experience-role-group">
                  <h3>{exp.role}</h3>
                  <div className="experience-company">
                    <span>@ {exp.company}</span>
                  </div>
                </div>
                <span className="experience-tag-badge">{exp.badge}</span>
              </div>

              <ul className="experience-tasks-list">
                {exp.responsibilities.map((task, tIdx) => (
                  <li key={tIdx}>{task}</li>
                ))}
              </ul>

              <div className="experience-tech-row">
                {exp.tech.map((t, techIdx) => (
                  <span key={techIdx} className="tech-tag-mono">
                    [{t}]
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

