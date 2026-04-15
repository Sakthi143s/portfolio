import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const taglines = [
  "Loading OS Kernel...",
  "Initializing AI & Data Science modules...",
  "Transforming raw data into business intelligence",
  "Building AI systems with practical impact",
  "Analyst mindset. Engineer execution.",
  "Boot sequence complete. Welcome, User."
];

export const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (currentLine >= taglines.length) {
      setTimeout(onComplete, 800);
      return;
    }

    const typeWriterItem = taglines[currentLine];
    let j = 0;
    setDisplayedText("");

    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + typeWriterItem.charAt(j));
      j++;
      if (j === typeWriterItem.length) {
        clearInterval(intervalId);
        setTimeout(() => setCurrentLine((prev) => prev + 1), 200); // Wait before next line
      }
    }, 15);

    return () => clearInterval(intervalId);
  }, [currentLine, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: currentLine >= taglines.length ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#030305',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'var(--font-mono)',
        color: 'var(--accent-cyan)'
      }}
    >
      <div style={{ maxWidth: '600px', width: '100%', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--accent-purple)' }}>root@sakthiswaran:</span>~$ ./boot.sh
        </h2>
        
        <div style={{ fontSize: '1.1rem', minHeight: '60px', opacity: 0.9 }}>
          {"> "} {displayedText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            style={{ 
              display: 'inline-block',
              width: '10px', 
              height: '1.1rem', 
              backgroundColor: 'var(--accent-cyan)',
              marginLeft: '4px',
              verticalAlign: 'bottom'
            }}
          />
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', opacity: 0.5 }}>
          [v2.0.4] System Diagnostics ... OK
        </div>
      </div>
    </motion.div>
  );
};
