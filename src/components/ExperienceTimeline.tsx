import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    id: 1,
    type: 'work',
    title: 'Agentic AI Builder',
    organization: 'Self-Employed / Personal Projects',
    date: '2025 - Present',
    description: 'Developing autonomous AI pipelines and multimodal agents using LLMs, computer vision, and local AI engines (Ollama). Integrating AI with real-time data for trading and analytics.',
    tech: ['Python', 'LLMs', 'Ollama', 'Agentic Workflows']
  },
  {
    id: 2,
    type: 'work',
    title: 'Data Analyst & Engineer',
    organization: 'Various Projects',
    date: '2024 - 2025',
    description: 'Transformed raw data into business intelligence. Built live dashboards for traffic monitoring (Flowpit) and predictive analytics using complex feature engineering pipelines.',
    tech: ['SQL', 'Pandas', 'Dashboarding', 'Machine Learning']
  },
  {
    id: 3,
    type: 'edu',
    title: 'AI & Data Science Student',
    organization: 'University / Institute',
    date: '2023 - Present',
    description: 'Pursuing advanced studies in Artificial Intelligence and Data Science. Focusing on statistical modeling, deep learning architectures, and big data processing.',
    tech: ['Mathematics', 'Statistics', 'Deep Learning', 'Computer Vision']
  }
];

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="section-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Execution_Log.timeline
      </motion.h2>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '3rem', paddingLeft: '1.5rem' }}>
        {/* Vertical Line */}
        <div style={{ 
          position: 'absolute', 
          left: '11px', 
          top: 0, 
          bottom: 0, 
          width: '2px', 
          background: 'var(--glass-border)' 
        }} />

        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.2 }}
            style={{ position: 'relative', paddingLeft: '3rem' }}
          >
            {/* Timeline Node */}
            <div style={{
              position: 'absolute',
              left: '-20px',
              top: '0',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--bg-color)',
              border: `2px solid ${exp.type === 'work' ? 'var(--accent-purple)' : 'var(--accent-cyan)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 15px ${exp.type === 'work' ? 'rgba(138, 43, 226, 0.4)' : 'rgba(0, 240, 255, 0.4)'}`,
              zIndex: 2
            }}>
              {exp.type === 'work' ? <Briefcase size={18} color="var(--accent-purple)" /> : <GraduationCap size={18} color="var(--accent-cyan)" />}
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{exp.title}</h3>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.25rem' }}>{exp.organization}</h4>
                </div>
                <div style={{ 
                  padding: '0.25rem 1rem', 
                  borderRadius: '20px', 
                  border: '1px solid var(--glass-border)',
                  color: 'var(--accent-cyan)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem'
                }}>
                  {exp.date}
                </div>
              </div>
              
              <p style={{ color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {exp.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {exp.tech.map((t, i) => (
                  <span key={i} style={{ 
                    fontSize: '0.8rem', 
                    padding: '0.25rem 0.75rem', 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
