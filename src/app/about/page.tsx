"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './about.module.css';
import pageStyles from '../page.module.css';

export default function AboutPage() {
  const [isLightMode, setIsLightMode] = useState(false);
  const activeNav = 'ABOUT';

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

  return (
    <div className={`${pageStyles.container} ${styles.container} ${isLightMode ? 'lightMode' : ''} ${isLightMode ? styles.lightMode : ''} ${isLightMode ? pageStyles.lightMode : ''}`}>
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
                <Link href={item === 'HOME' ? '/' : `/${item.toLowerCase()}`}>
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
        <div className={styles.aboutGrid}>
          {/* Scrollable Left Content */}
          <div className={styles.leftColumn}>
            <h1 className={styles.mainTitle}>ABOUT</h1>
            
            <div className={styles.introContent}>
              <p className={styles.aboutDescription}>
                Hi, I’m Subasis a developer focused on building digital products, 
                developer tools, and internet experiments.
              </p>
              <p className={styles.aboutDescription}>
                Most of my work revolves around exploring ideas through code, 
                shipping small projects and designing minimal digital experiences.
              </p>
              <p className={styles.aboutDescription}>
                For me, development isn’t just about code, it’s about creating, learning, and pushing boundaries.
              </p>
            </div>

            <div className={styles.philosophySection}>
              <span className={styles.phiLabel}>01 Philosophy</span>
              <h2 className={styles.phiBig}>
                Digital experiences should be purposeful, simple, and human.
              </h2>
              <p className={styles.phiSmall}>
                I believe in building with intentionality. Every line of code is an opportunity 
                to solve a real human problem, not just to add features. My focus is on 
                creating tools that empower and delight.
              </p>
            </div>

            <div className={styles.skillsSection}>
              <span className={styles.phiLabel}>02 Skills & Technologies</span>
              
              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Languages</h3>
                <div className={styles.skillList}>
                  <span>JavaScript</span> <span className={styles.dividerDot}>•</span>
                  <span>TypeScript</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Frontend</h3>
                <div className={styles.skillList}>
                  <span>React</span> <span className={styles.dividerDot}>•</span>
                  <span>Next.js</span> <span className={styles.dividerDot}>•</span>
                  <span>TailwindCSS</span> <span className={styles.dividerDot}>•</span>
                  <span>ShadCN</span> <span className={styles.dividerDot}>•</span>
                  <span>GSAP</span> <span className={styles.dividerDot}>•</span>
                  <span>HTML5</span> <span className={styles.dividerDot}>•</span>
                  <span>CSS3</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Backend</h3>
                <div className={styles.skillList}>
                  <span>Node.js</span> <span className={styles.dividerDot}>•</span>
                  <span>Express</span> <span className={styles.dividerDot}>•</span>
                  <span>REST APIs</span> <span className={styles.dividerDot}>•</span>
                  <span>Django</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Databases</h3>
                <div className={styles.skillList}>
                  <span>MongoDB</span> <span className={styles.dividerDot}>•</span>
                  <span>Supabase</span> <span className={styles.dividerDot}>•</span>
                  <span>Firebase</span> <span className={styles.dividerDot}>•</span>
                  <span>MySQL</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Developer Tools</h3>
                <div className={styles.skillList}>
                  <span>Git</span> <span className={styles.dividerDot}>•</span>
                  <span>GitHub</span> <span className={styles.dividerDot}>•</span>
                  <span>Postman</span> <span className={styles.dividerDot}>•</span>
                  <span>VS Code</span> <span className={styles.dividerDot}>•</span>
                  <span>Docker</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h3 className={styles.categoryTitle}>Design & Product</h3>
                <div className={styles.skillList}>
                  <span>Figma</span> <span className={styles.dividerDot}>•</span>
                  <span>UI/UX Prototyping</span> <span className={styles.dividerDot}>•</span>
                  <span>Product Thinking</span>
                </div>
              </div>
            </div>

            {/* Placeholder for more content if needed, like "Philosophy" in Image 3 */}
          </div>

          {/* Sticky Right Column */}
          <div className={styles.rightColumn}>
            <div className={styles.imageWrapper}>
              <img 
                src="/about-me.jpg" 
                alt="Subasis Panigrahi" 
                className={styles.aboutImage} 
              />
            </div>

            <div className={styles.metadataSection}>
              <div className={styles.metadataItem}>
                <h3 className={styles.nameLarge}>Subasis</h3>
                <span className={styles.tags}>CODE. SPORTS. GYM.</span>
              </div>

              <div className={styles.spacerLine}></div>

              <div className={styles.metadataItem}>
                <span className={styles.metaLabel}>Projects Built</span>
                <span className={`${styles.metaValue} ${styles.bigStats}`}>4+</span>
              </div>

              <div className={styles.spacerLine}></div>

              <div className={styles.metadataItem}>
                <span className={styles.metaLabel}>Core Stack</span>
                <ul className={styles.stackList}>
                  <li>Next.js</li>
                  <li>TypeScript</li>
                  <li>Node.js</li>
                  <li>Firebase</li>
                </ul>
              </div>
            </div>

            <div className={styles.bottomSlogan}>
              whatever it takes to be the best.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
