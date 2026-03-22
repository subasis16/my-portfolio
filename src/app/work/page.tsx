"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './work.module.css';
import pageStyles from '../page.module.css';

import { useTheme } from '../ThemeContext';

export default function WorkIndexPage() {
  const { theme, toggleTheme } = useTheme();
  const activeNav = 'WORK';

  const isLightMode = theme === 'light';

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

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
    <div className={`${pageStyles.container} ${isLightMode ? 'lightMode' : ''} ${isLightMode ? pageStyles.lightMode : ''}`}>
      {/* Top Right Toggle */}
      <div className={pageStyles.toggleWrapper} onClick={toggleTheme}>
        <div className={pageStyles.toggle}>
          <div className={`${pageStyles.toggleCircle} ${isLightMode ? pageStyles.active : ''}`}></div>
        </div>
      </div>

      <nav className={pageStyles.sidebar}>
        <div className={pageStyles.topSection}>
          <ul className={pageStyles.navList}>
            {navItems.map((item) => (
              <li 
                key={item} 
                className={`${pageStyles.navItem} ${activeNav === item ? pageStyles.activeItem : ''}`}
              >
                <Link href={
                  item === 'HOME' ? '/' : 
                  item === 'WORK' ? '/#projects' : 
                  `/${item.toLowerCase()}`
                }>
                  {item}
                </Link>
                {activeNav === item && <div className={pageStyles.activeUnderline}></div>}
              </li>
            ))}
          </ul>
        </div>

        <div className={pageStyles.socialIcons}>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/subasis-panigrahi-66a6b1352/" target="_blank" rel="noopener noreferrer">
            <svg
              className={pageStyles.icon}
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
              className={pageStyles.icon}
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
              className={pageStyles.icon}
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
        <header className={styles.header}>
            <h1 className={styles.title}>INDEX OF WORK</h1>
            <p className={styles.subtitle}>
                An archive of public repositories, libraries, and experimental software directly from GitHub.
            </p>
        </header>

        <section className={styles.projectList}>
            {projects.map((project, idx) => (
                <a key={idx} href={project.link} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  <div className={styles.projectItem}>
                      <div className={styles.leftSide}>
                        <h2 className={styles.projectName}>{project.name}</h2>
                        <span className={styles.projectLang}>{project.lang}</span>
                      </div>
                      <div className={styles.descriptionSide}>
                        <p className={styles.projectDesc}>{project.desc}</p>
                      </div>
                  </div>
                </a>
            ))}
        </section>
      </main>
    </div>
  );
}
