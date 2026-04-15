import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'background-color 0.3s, backdrop-filter 0.3s',
        ...(scrolled ? {
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--glass-border)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
        } : {})
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
        <Terminal color="var(--accent-cyan)" size={24} />
        <span className="text-gradient" style={{ fontSize: '1.25rem' }}>Sakthi_OS</span>
      </div>

      <div style={{ display: 'flex', gap: '2rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
        <a href="#about" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_about</a>
        <a href="#experience" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_experience</a>
        <a href="#education" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_education</a>
        <a href="#projects" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_projects</a>
        <a href="#certifications" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_certs</a>
        <a href="#contact" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>_contact</a>
      </div>
    </motion.nav>
  );
};
