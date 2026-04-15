import React from 'react';
import { motion } from 'framer-motion';
import { Code, Briefcase, Mail, MapPin } from 'lucide-react';

export const ContactCTA: React.FC = () => {
  return (
    <section id="contact" className="section-container" style={{ paddingBottom: '100px' }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel"
        style={{ 
          padding: '4rem 2rem', 
          textAlign: 'center'
        }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>
          Initialize <span className="text-gradient">Connection</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 1.5rem auto', lineHeight: 1.6 }}>
          Let’s build impactful AI and data-driven solutions.
        </p>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', marginBottom: '3rem' }}>
          <MapPin size={18} /> Tiruppur, Tamil Nadu, India
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="mailto:sakthiswaran451@gmail.com" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <Mail size={20} /> ping --email
          </a>
          
          <a href="https://www.linkedin.com/in/sakthiswarans" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <Briefcase size={20} /> /in/sakthiswarans
          </a>
          
          <a href="https://github.com/Sakthi143s" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <Code size={20} /> /github
          </a>
        </div>
      </motion.div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
        <p>© {new Date().getFullYear()} Sakthiswaran S. Designed & Built in Tiruppur, Tamil Nadu.</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.5 }}>System uptime: 99.98%</p>
      </div>
    </section>
  );
};
