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
import Navbar from '../../components/Navbar';

export default function AboutPage() {
  const { theme, toggleTheme } = useTheme();
  const activeNav = 'ABOUT';

  const isLightMode = theme === 'light';

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

  return (
    <div className={`${pageStyles.container} ${styles.container} ${isLightMode ? pageStyles.lightMode : ''} ${isLightMode ? styles.lightMode : ''}`}>
      <Navbar activeNav="ABOUT" />

      <main className={styles.mainContent}>
        
        {/* Section 1: Introduction Grid */}
        <section className={styles.introSection}>
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={styles.sectionTitle}>ABOUT</span>
            <motion.div 
              className={styles.titleLine}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
          </motion.div>

          <motion.div 
            className={styles.rightIntro}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <img 
              src="/about-me.jpg" 
              alt="Subasis" 
              className={styles.aboutImage} 
            />
          </motion.div>

          <div className={styles.leftIntro}>
            <motion.div 
              className={styles.introText}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className={styles.introDesc}>
                Hi, I’m Subasis a developer focused on building digital products, developer tools, and internet experiments.
              </p>
              <p className={styles.introDesc}>
                Most of my work revolves around exploring ideas through code, shipping small projects and designing minimal digital experiences.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Quote Reveal on Scroll */}
        <section className={styles.quoteSection}>
          <TextReveal text="Good software is more than just elegant code. It should feel intentional, simple, and useful to every human who interacts with it." />
        </section>

        {/* Section 3: Skills Typography Design */}
        <section className={styles.skillsSectionClean}>
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={styles.sectionTitle}>SKILLS & TECHNOLOGIES</span>
            <motion.div 
              className={styles.titleLine}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
          </motion.div>

          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <motion.div 
                key={index} 
                className={styles.skillBlock}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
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
              </motion.div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
