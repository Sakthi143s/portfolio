import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code, CodeSquare } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Flowpit – Live Traffic Monitoring',
    description: 'A comprehensive live dashboard system designed for real-time traffic monitoring. Transforms raw telematics data into actionable insights with low latency.',
    tech: ['Python', 'Streamlit', 'Data Engineering', 'Computer Vision'],
    github: 'https://github.com/Sakthi143s',
    live: 'https://flowpit.netlify.app/',
    featured: true
  },
  {
    id: 2,
    title: 'JARVIS Hybrid Brain',
    description: 'An autonomous agentic AI system routing complex user intents through local LLMs (Ollama) and cloud APIs (Gemini) for optimal performance and reasoning.',
    tech: ['Ollama', 'Python', 'LLMs', 'Agentic Workflows'],
    github: 'https://github.com/Sakthi143s',
    live: '#',
    featured: false
  },
  {
    id: 3,
    title: 'AI Trading Engine',
    description: 'A modular algorithmic trading system leveraging ensemble machine learning models and rigorous feature engineering for predictive analytics on financial markets.',
    tech: ['Pandas', 'Scikit-Learn', 'Financial Modeling', 'FastAPI'],
    github: 'https://github.com/Sakthi143s',
    live: '#',
    featured: false
  }
];

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="section-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Deployed_Architectures.map()
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="glass-panel"
            style={{ 
              padding: '2rem', 
              display: 'flex', 
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden',
              borderColor: project.featured ? 'var(--accent-cyan)' : 'var(--glass-border)'
            }}
          >
            {project.featured && (
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                background: 'var(--accent-cyan)',
                color: '#000',
                padding: '0.25rem 1rem',
                borderBottomLeftRadius: '16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}>
                MAIN_MODULE
              </div>
            )}
            
            <CodeSquare size={40} color={project.featured ? "var(--accent-cyan)" : "var(--accent-purple)"} style={{ marginBottom: '1.5rem' }} />
            
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-mono)' }}>
              {project.title}
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, flexGrow: 1, marginBottom: '1.5rem' }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {project.tech.map((t, i) => (
                <span key={i} style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  opacity: 0.8
                }}>
                  {t} {i < project.tech.length - 1 && '· '}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
              {project.github && project.github !== '#' && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'center' }}>
                  <Code size={18} /> Source
                </a>
              )}
              {project.live && project.live !== '#' && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'center' }}>
                  <ExternalLink size={18} /> Deploy
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
