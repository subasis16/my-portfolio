"use client";
import styles from "./page.module.css";
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useTheme } from './ThemeContext';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '../components/Navbar';

const TextReveal = ({ text }: { text: string }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.4"]
  });

  const words = text.split(" ");
  return (
    <p ref={container} className={styles.revealText}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + (1 / words.length);
        const italicRange = [1, 2, 3];
        const shouldBeItalic = italicRange.includes(i);

        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} isItalic={shouldBeItalic}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

const Word = ({ children, progress, range, isItalic }: any) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className={styles.word}>
      <span className={`${styles.shadow} ${isItalic ? styles.italic : ''}`}>{children}</span>
      <motion.span 
        style={{ opacity: opacity }} 
        className={`${styles.highlight} ${isItalic ? styles.italic : ''}`}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Home() {
  const { theme } = useTheme();
  
  // No need for local activeNav or toggleTheme here as Navbar handles it
  const isLightMode = theme === 'light';

  return (
    <div className={`${styles.container} ${isLightMode ? styles.lightMode : ''}`}>
      <Navbar activeNav="HOME" />

      <main className={styles.mainContent}>
        <motion.div 
          className={styles.heroContainer}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className={styles.heroSection}>
            <motion.h1 
              className={styles.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              SUBASIS
            </motion.h1>
            <p className={styles.title}>developer / builder / student</p>

            <div className={styles.divider}></div>

            <p className={styles.bio}>
              Building digital products,<br />
              developer tools and internet experiments.
            </p>

            <motion.div 
              className={styles.mottoBanner}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              SIMPLICITY. SPEED. INTENT.
            </motion.div>

            <div className={styles.scrollSection}>
              <motion.div 
                className={styles.scrollLine}
                animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              ></motion.div>
              <span className={styles.scrollText}>SCROLL</span>
            </div>

            <a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer" className={styles.githubLink}>
              VIEW GITHUB &rarr; github.com/subasis16 &#x2197;
            </a>
          </div>

          <motion.div 
            className={styles.heroImageWrapper}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <img src="/keep going.jpg" alt="Keep Going Art" className={styles.heroImage} />
          </motion.div>
        </motion.div>

        <section className={styles.quoteSection}>
           <TextReveal text="Merging precision with play — disciplined structure electrified with bold creative vision." />
        </section>

        <motion.div 
          id="projects" 
          className={styles.projectsSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.selectedWorkLabel}>SELECTED WORK</span>
          <h2 className={styles.projectsTitle}>Projects</h2>
          
          <motion.div 
            className={styles.projectShowcase}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.projectInfo}>
              <div className={styles.projectMeta}>
                <span className={styles.projectNumber}>01</span>
                <span className={styles.projectLabel}>AT A GLANCE</span>
              </div>
              <h3 className={styles.projectName}>CODE FETCH</h3>
              <p className={styles.projectDesc}>
                Developer cheat sheet and documentation platform for instant syntax recall across 30+ technologies. It also supports developers notepad inside.
              </p>
              <a href="https://codefetch.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.viewProjectLink}>
                VIEW FULL PROJECT &rarr;
              </a>
            </div>

            <div className={styles.projectImageWrapper}>
              <img src="/codefetch-art.jpg" alt="Codefetch Art" className={styles.projectImage} />
            </div>
          </motion.div>
          
          <Link href="/work" className={styles.seeAllProjects}>
            <span className={styles.seeAllText}>SEE ALL PROJECTS</span>
            <span className={styles.arrowIcon}>&rarr;</span>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
