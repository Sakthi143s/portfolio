import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Database, Cpu, BrainCircuit } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section id="about" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 2rem',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1200px', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontSize: '1.2rem', marginBottom: '1rem' }}>
            System.out.println("Hello, World!");
          </h2>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem' }}>
            I am <br />
            <span className="text-gradient">Sakthiswaran S</span>
          </h1>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', maxWidth: '600px', lineHeight: 1.6 }}>
            Data Analyst | AI & Data Science Student | Agentic AI Builder
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}
        >
          <a href="#projects" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            View Architecture <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn-outline">
            Initialize Contact
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            display: 'flex',
            gap: '2rem',
            marginTop: '4rem',
            flexWrap: 'wrap'
          }}
        >
          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, minWidth: '250px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Database color="var(--accent-purple)" size={32} />
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>Data Analysis</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Extracting insights from raw noise</p>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, minWidth: '250px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <BrainCircuit color="var(--accent-cyan)" size={32} />
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>AI Systems</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Building intelligent, agentic pipelines</p>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, minWidth: '250px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Cpu color="var(--text-primary)" size={32} />
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>Engineering</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Scalable, high-impact execution</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
