import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const certifications = [
  {
    id: 1,
    title: 'Data Analytics Job Simulation',
    provider: 'Deloitte Australia',
    logo: '/logos/deloitte.png',
    fallback: ''
  },
  {
    id: 2,
    title: 'Cybersecurity Analyst Simulation',
    provider: 'Tata Consultancy Services / TCS iON',
    logo: '/logos/tcs.png',
    fallback: ''
  },
  {
    id: 3,
    title: 'AI/BI for Data Analytics',
    provider: 'Databricks',
    logo: '/logos/databricks.png',
    fallback: ''
  },
  {
    id: 4,
    title: 'Digital Skills: User Experience',
    provider: 'Accenture',
    logo: '/logos/accenture.png',
    fallback: ''
  },
  {
    id: 5,
    title: 'Java Fundamentals',
    provider: 'Oracle / Java',
    logo: '/logos/java.svg',
    fallback: ''
  },
  {
    id: 6,
    title: 'Python 101 for Data Science',
    provider: 'Python Certification',
    logo: '/logos/python.svg',
    fallback: ''
  }
];

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="section-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Verified_Credentials.json()
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, borderColor: 'var(--accent-purple)' }}
            className="glass-panel"
            style={{ 
              padding: '2rem', 
              display: 'flex', 
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.3s ease, border-color 0.3s ease',
              cursor: 'default'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '12px', 
                background: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px'
              }}>
                <img 
                  src={cert.logo} 
                  alt={cert.provider} 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                />
              </div>
              <ExternalLink size={20} color="var(--text-secondary)" style={{ opacity: 0.5 }} />
            </div>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 700 }}>
              {cert.title}
            </h3>
            
            <p style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: 'auto' }}>
              {cert.provider}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
