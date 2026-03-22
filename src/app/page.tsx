"use client";
import styles from "./page.module.css";
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useTheme } from './ThemeContext';
import { motion, useScroll, useTransform } from 'framer-motion';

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
        const isItalic = (word === "precision" || word === "with" || word === "play") && i <= 3;
        // In the text "Merging precision with play — ...", precision with play are words 1, 2, 3 (0-indexed)
        // Let's be more robust:
        const italicWords = ["precision", "with", "play"];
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
  const { theme, toggleTheme } = useTheme();
  const [activeNav, setActiveNav] = useState('HOME');

  React.useEffect(() => {
    if (window.location.hash === '#projects') {
      setActiveNav('WORK');
    }
  }, []);

  const isLightMode = theme === 'light';

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

  return (
    <div className={`${styles.container} ${isLightMode ? styles.lightMode : ''}`}>
      {/* Top Right Toggle */}
      <div className={styles.toggleWrapper} onClick={toggleTheme}>
        <div className={styles.toggle}>
          <div className={`${styles.toggleCircle} ${isLightMode ? styles.active : ''}`}></div>
        </div>
      </div>

      <nav className={styles.sidebar}>
        <div className={styles.topSection}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li 
                key={item} 
                className={`${styles.navItem} ${activeNav === item ? styles.activeItem : ''}`}
                onClick={() => setActiveNav(item)}
              >
                <Link href={
                  item === 'HOME' ? '/' : 
                  item === 'WORK' ? '/#projects' : 
                  `/${item.toLowerCase()}`
                }>
                  {item}
                </Link>
                {activeNav === item && <div className={styles.activeUnderline}></div>}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.socialIcons}>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/subasis-panigrahi-66a6b1352/" target="_blank" rel="noopener noreferrer">
            <svg
              className={styles.icon}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          {/* Instagram */}
          <a href="https://www.instagram.com/subasisox/" target="_blank" rel="noopener noreferrer">
            <svg
              className={styles.icon}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          {/* GitHub */}
          <a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer">
            <svg
              className={styles.icon}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
        </div>
      </nav>

      <main className={styles.mainContent}>
        <div className={styles.heroContainer}>
          <div className={styles.heroSection}>
            <h1 className={styles.name}>SUBASIS</h1>
            <p className={styles.title}>developer / builder / student</p>

            <div className={styles.divider}></div>

            <p className={styles.bio}>
              Building digital products,<br />
              developer tools and internet experiments.
            </p>

            <div className={styles.mottoBanner}>
              SIMPLICITY. SPEED. INTENT.
            </div>

            <div className={styles.scrollSection}>
              <div className={styles.scrollLine}></div>
              <span className={styles.scrollText}>SCROLL</span>
            </div>

            <a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer" className={styles.githubLink}>
              VIEW GITHUB &rarr; github.com/subasis16 &#x2197;
            </a>
          </div>

          <div className={styles.heroImageWrapper}>
            <img src="/hero-art.jpg" alt="Hero Art" className={styles.heroImage} />
          </div>
        </div>

        <section className={styles.quoteSection}>
           <TextReveal text="Merging precision with play — disciplined structure electrified with bold creative vision." />
        </section>

        <div id="projects" className={styles.projectsSection}>
          <span className={styles.selectedWorkLabel}>SELECTED WORK</span>
          <h2 className={styles.projectsTitle}>Projects</h2>
          
          <div className={styles.projectShowcase}>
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
          </div>
          
          <Link href="/work" className={styles.seeAllProjects}>
            <span className={styles.seeAllText}>SEE ALL PROJECTS</span>
            <span className={styles.arrowIcon}>&rarr;</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
