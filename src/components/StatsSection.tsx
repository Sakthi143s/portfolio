import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const Counter: React.FC<{ value: number; inView: boolean }> = ({ value, inView }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  React.useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { duration: 2.5, ease: "easeOut" });
      return animation.stop;
    }
  }, [inView, value, count]);

  return <motion.span>{rounded}</motion.span>;
};

const stats = [
  { label: 'Datasets Analyzed', value: 150, suffix: '+' },
  { label: 'AI Models Deployed', value: 12, suffix: '' },
  { label: 'Lines of Code', value: 50, suffix: 'k+' },
  { label: 'Agentic Workflows', value: 8, suffix: '' }
];

export const StatsSection: React.FC = () => {
  const [inView, setInView] = useState(false);

  return (
    <motion.section 
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true, margin: "-50px" }}
      className="section-container" 
      style={{ padding: '4rem 24px' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            style={{ 
              flex: '1 1 200px', 
              textAlign: 'center',
              background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.05) 0%, transparent 70%)',
              padding: '2rem'
            }}
          >
            <h3 style={{ 
              fontSize: '3.5rem', 
              fontWeight: 800, 
              fontFamily: 'var(--font-mono)',
              marginBottom: '0.5rem'
            }} className="text-gradient">
              <Counter value={stat.value} inView={inView} />
              {stat.suffix}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', letterSpacing: '1px' }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
