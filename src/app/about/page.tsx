"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import styles from './about.module.css';
import pageStyles from '../page.module.css';
import { motion, useScroll, useTransform } from 'framer-motion';

const skills = [
  { 
    title: "Languages", 
    items: ["TypeScript", "JavaScript", "Java", "Python"] 
  },
  { 
    title: "Frontend", 
    items: ["React", "Next.js", "TailwindCSS", "HTML5", "CSS3"] 
  },
  { 
    title: "Backend", 
    items: ["Node.js", "Express", "REST API", "Django"] 
  },
  { 
    title: "Database", 
    items: ["MySQL", "MongoDB", "Supabase", "Firebase"] 
  },
  { 
    title: "Developer Tools", 
    items: ["Git", "GitHub", "Postman", "VS Code"] 
  },
  { 
    title: "Design & Product", 
    items: ["Figma", "UI/UX Prototyping", "Product Thinking"] 
  }
];

const TextReveal = ({ text }: { text: string }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "start 0.3"]
  });

  const words = text.split(" ");
  return (
    <p ref={container} className={styles.revealText}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + (1 / words.length);
        return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>
      })}
    </p>
  );
}

const Word = ({ children, progress, range }: any) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className={styles.word}>
      <span className={styles.shadow}>{children}</span>
      <motion.span style={{ opacity: opacity }} className={styles.highlight}>{children}</motion.span>
    </span>
  )
}

import { useTheme } from '../ThemeContext';

export default function AboutPage() {
  const { theme, toggleTheme } = useTheme();
  const activeNav = 'ABOUT';

  const isLightMode = theme === 'light';

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

  return (
    <div className={`${pageStyles.container} ${styles.container} ${isLightMode ? pageStyles.lightMode : ''} ${isLightMode ? styles.lightMode : ''}`}>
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
            <svg className={pageStyles.icon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          {/* Instagram */}
          <a href="https://www.instagram.com/subasisox/" target="_blank" rel="noopener noreferrer">
            <svg className={pageStyles.icon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          {/* GitHub */}
          <a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer">
            <svg className={pageStyles.icon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
        </div>
      </nav>

      <main className={styles.mainContent}>
        
        {/* Section 1: Introduction Grid */}
        <section className={styles.introSection}>
          <div className={styles.leftIntro}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>ABOUT</span>
              <div className={styles.titleLine}></div>
            </div>
            
            <div className={styles.introText}>
              <p className={styles.introDesc}>
                Hi, I’m Subasis a developer focused on building digital products, developer tools, and internet experiments.
              </p>
              <p className={styles.introDesc}>
                Most of my work revolves around exploring ideas through code, shipping small projects and designing minimal digital experiences.
              </p>
            </div>
          </div>

          <div className={styles.rightIntro}>
            <img 
              src="/about-me.jpg" 
              alt="Subasis" 
              className={styles.aboutImage} 
            />
          </div>
        </section>

        {/* Section 2: Quote Reveal on Scroll */}
        <section className={styles.quoteSection}>
          <TextReveal text="Good software is more than just elegant code. It should feel intentional, simple, and useful to every human who interacts with it." />
        </section>

        {/* Section 3: Skills Typography Design */}
        <section className={styles.skillsSectionClean}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTitle}>SKILLS & TECHNOLOGIES</span>
            <div className={styles.titleLine}></div>
          </div>

          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} className={styles.skillBlock}>
                <h3 className={styles.skillCategoryTitle}>{skill.title}</h3>
                <div className={styles.skillItemsList}>
                  {skill.items.map((item, i) => (
                    <React.Fragment key={i}>
                      <span className={styles.skillItemBadge}>{item}</span>
                      {i < skill.items.length - 1 && (
                        <span className={styles.dividerDot}>•</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
