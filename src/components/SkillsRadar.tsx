import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export const SkillsRadar: React.FC = () => {
  const data = {
    labels: [
      'Data Analysis',
      'Machine Learning',
      'Agentic Systems (LLMs)',
      'Backend (Python/APIs)',
      'Frontend (JS/React)',
      'Data Engineering'
    ],
    datasets: [
      {
        label: 'Skill Proficiency',
        data: [92, 90, 95, 88, 85, 90],
        backgroundColor: 'rgba(0, 240, 255, 0.2)',
        borderColor: 'rgba(0, 240, 255, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(138, 43, 226, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(138, 43, 226, 1)',
      },
    ],
  };

  const options = {
    layout: {
      padding: {
        top: 30,
        bottom: 30,
        left: 50,
        right: 50
      }
    },
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        pointLabels: {
          color: '#e2e8f0',
          font: {
            family: "'Fira Code', monospace",
            size: window.innerWidth < 768 ? 9 : 12
          }
        },
        min: 0,
        max: 100,
        ticks: {
          display: false, // hide the numbers
          stepSize: 20
        }
      },
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(13, 13, 20, 0.9)',
        titleFont: { family: "'Fira Code', monospace" },
        bodyFont: { family: "'Inter', sans-serif" },
        padding: 12,
        borderColor: 'rgba(0, 240, 255, 0.5)',
        borderWidth: 1
      }
    }
  };

  return (
    <section className="section-container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        System_Capabilities.radar()
      </motion.h2>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <motion.div 
          className="glass-panel"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ 
            width: '100%', 
            maxWidth: '600px', 
            height: '400px',
            padding: '1rem',
            position: 'relative'
          }}
        >
          <Radar data={data} options={options} />
        </motion.div>
      </div>
    </section>
  );
};
