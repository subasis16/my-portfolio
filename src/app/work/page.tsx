"use client";
import React from 'react';
import Link from 'next/link';
import styles from './work.module.css';
import pageStyles from '../page.module.css';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import Navbar from '../../components/Navbar';

export default function WorkIndexPage() {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const projects = [
    {
      name: 'code fetch',
      lang: 'TYPESCRIPT',
      desc: 'Developer cheat sheet and documentation platform for instant syntax recall across 30+ technologies. It also supports developers notepad inside.',
      link: 'https://codefetch.vercel.app/'
    },
    {
      name: 'code forge',
      lang: 'JAVASCRIPT',
      desc: 'Code Forge is a powerful tool designed to streamline development workflows, though it remains a work in progress.',
      link: 'https://github.com/subasis16/Code-Forge'
    }
  ];

  return (
    <div className={`${pageStyles.container} ${isLightMode ? pageStyles.lightMode : ''}`}>
      <Navbar activeNav="WORK" />

      <main className={styles.mainContent}>
        <motion.header 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
            <h1 className={styles.title}>INDEX OF WORK</h1>
            <p className={styles.subtitle}>
                An archive of public repositories, libraries, and experimental software directly from GitHub.
            </p>
        </motion.header>

        <section className={styles.projectList}>
            {projects.map((project, idx) => (
                <motion.a 
                  key={idx} 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.projectLink}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * idx }}
                >
                  <div className={styles.projectItem}>
                      <div className={styles.leftSide}>
                        <h2 className={styles.projectName}>{project.name}</h2>
                        <span className={styles.projectLang}>{project.lang}</span>
                      </div>
                      <div className={styles.descriptionSide}>
                        <p className={styles.projectDesc}>{project.desc}</p>
                      </div>
                  </div>
                </motion.a>
            ))}
        </section>
      </main>
    </div>
  );
}
