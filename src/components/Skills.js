import React from 'react';

const skillGroups = [
  {
    category: 'Mobile & Core',
    skills: ['Kotlin', 'Android Development', 'Jetpack Compose', 'Java']
  },
  {
    category: 'Frontend & Backend',
    skills: ['JavaScript', 'React.js', 'NestJS', 'Spring Boot', 'REST APIs']
  },
  {
    category: 'Databases & Infrastructure',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker']
  },
  {
    category: 'AI & Collaboration',
    skills: ['OpenAI APIs', 'RAG and Embeddings', 'Git and Bitbucket']
  }
];

function Skills() {
  return (
    <section id="skills" className="skills-section" aria-label="Technical Skills">
      <div className="container">
        <div className="section-header">
          <div className="terminal-prompt-badge">
            <span className="prompt-symbol">$</span>
            <span>cat ~/config/skills.json</span>
          </div>
          <h2 className="section-title">// 03. Technical Skills</h2>
          <p className="section-subtitle">
            Core technologies and tools supported by actual production and project experience.
          </p>
        </div>

        <div className="skills-container-grid">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="skills-category-card">
              <div className="skills-category-header">
                <h3 className="skills-category-title">{group.category}</h3>
                <span className="skills-countTag">[{group.skills.length}]</span>
              </div>

              <div className="skills-pills-list">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-pill-item">
                    <span>{skill}</span>
                    <span className="skill-indicator" aria-hidden="true">&gt;</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
