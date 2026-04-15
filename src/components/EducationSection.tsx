import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Award } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const coursework = [
    'Machine Learning', 
    'Data Analytics', 
    'Python', 
    'SQL', 
    'Statistics', 
    'AI Systems'
  ];

  return (
    <section id="education" className="section-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Academic_Kernel.load()
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel"
        style={{ 
          padding: '3rem', 
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}
      >
        {/* Decorative background logo blur */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(138, 43, 226, 0.1) 0%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start', zIndex: 1 }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '16px', 
            background: 'var(--bg-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--glass-border)',
            padding: '10px'
          }}>
            <img 
              src="/logos/snsct.png" 
              alt="SNS College Logo" 
              onError={(e) => { e.currentTarget.style.display = 'none' }}
              style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'brightness(0.9)' }} 
            />
          </div>

          <div style={{ flex: 1, minWidth: '280px' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              SNS College of Engineering
            </h3>
            <h4 style={{ fontSize: '1.25rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>
              B.Tech in Artificial Intelligence and Data Science
            </h4>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} /> Expected Graduation / Current Student
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={18} /> Coimbatore, Tamil Nadu
              </span>
            </div>
          </div>
        </div>

        <div style={{ zIndex: 1, marginTop: '1rem' }}>
          <h5 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontSize: '1.1rem', 
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            <Award size={20} color="var(--accent-purple)" /> Relevant Coursework
          </h5>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {coursework.map((course, idx) => (
              <span 
                key={idx} 
                style={{ 
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--glass-border)',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-primary)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                  e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
