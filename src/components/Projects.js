import React from 'react';

const projects = [
  {
    id: '01',
    command: 'run android:angan-setu',
    title: 'AnganSetu / Anganwadi Application',
    summary:
      'Native Android application engineered using Kotlin and Jetpack Compose designed for field worker workflows. Focuses on real-device optimization and Facial Recognition System (FRS) testing for accurate operational tracking.',
    highlights: [
      'Architected with modern Kotlin and declarative Jetpack Compose UI.',
      'Conducted rigorous real-device testing for field reliability.',
      'Integrated and evaluated Facial Recognition System (FRS) modules.'
    ],
    tech: ['Kotlin', 'Android Development', 'Jetpack Compose', 'FRS Testing', 'Real-Device QA']
  },
  {
    id: '02',
    command: 'start lms:fullstack',
    title: 'Learning Management System',
    summary:
      'Full-stack educational platform built with React, NestJS, and Spring Boot. Includes specialized modules for educators, comprehensive student content delivery, and client-demonstrated enterprise workflows.',
    highlights: [
      'Built full-stack architecture combining NestJS and Spring Boot with a React UI.',
      'Developed dedicated teacher module for syllabus and assignment management.',
      'Prepared and delivered client demo deployments.'
    ],
    tech: ['React.js', 'NestJS', 'Spring Boot', 'REST APIs', 'PostgreSQL']
  },
  {
    id: '03',
    command: 'launch android:super-ai',
    title: 'Super AI App',
    summary:
      'Native Android mobile application powered by Kotlin, integrating intelligent AI capabilities to assist users with smart contextual interactions and automated task processing.',
    highlights: [
      'Native Android application built with Kotlin.',
      'Direct integration with AI services for generative and contextual features.',
      'Clean modular architecture with robust local state handling.'
    ],
    tech: ['Kotlin', 'Android SDK', 'AI Integration', 'REST APIs']
  },
  {
    id: '04',
    command: 'exec rag:experiments',
    title: 'AI / RAG Experiments',
    summary:
      'Applied experiments exploring Retrieval-Augmented Generation (RAG) and dense vector embeddings with OpenAI APIs. Focused on semantic search over custom documents and grounded query responses.',
    highlights: [
      'Engineered embedding pipelines for document chunking and vector retrieval.',
      'Implemented RAG patterns using OpenAI APIs for grounded question answering.',
      'Evaluated context retrieval accuracy and prompt latency.'
    ],
    tech: ['OpenAI APIs', 'Embeddings', 'RAG', 'Vector Search', 'Node.js']
  }
];

function Projects() {
  return (
    <section id="projects" className="projects-section" aria-label="Featured Projects">
      <div className="container">
        <div className="section-header">
          <div className="terminal-prompt-badge">
            <span className="prompt-symbol">$</span>
            <span>ls -la ~/projects/</span>
          </div>
          <h2 className="section-title">// 04. Featured Projects</h2>
          <p className="section-subtitle">
            Actual projects spanning native Android systems, full-stack enterprise platforms, and applied AI/RAG experiments.
          </p>
        </div>

        <div className="projects-grid-monochrome">
          {projects.map((project) => (
            <article key={project.id} className="project-card-terminal">
              <div className="project-card-topbar">
                <span>$ {project.command}</span>
                <span>[{project.id}]</span>
              </div>

              <div className="project-card-body">
                <h3 className="project-heading">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights-list">
                  {project.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>

                <div className="project-tech-stack">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-tag-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
