"use client";
import React from 'react';
import Link from 'next/link';
import styles from './contact.module.css';
import pageStyles from '../page.module.css';

import { useTheme } from '../ThemeContext';

export default function ContactPage() {
  const { theme, toggleTheme } = useTheme();
  const activeNav = 'CONTACT';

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
        <div className={pageStyles.socialIcons} style={{ display: 'none' }}></div>
      </nav>

      <main className={styles.mainContent}>
        <div className={styles.contactGrid}>
            {/* Left Section: Big Title and Drawing */}
            <div className={styles.leftSection}>
                <h1 className={styles.mainTitle}>
                  <span className={styles.line1}>LET&apos;S</span>
                  <span className={styles.line2}>GET IN</span>
                  <span className={styles.line3}>TOUCH</span>
                </h1>
            </div>

            {/* Right Section: Contact Links */}
            <div className={styles.rightSection}>
                <div className={styles.contactDetails}>
                  <div className={styles.contactItem}>
                      <span className={styles.infoLabel}>EMAIL</span>
                      <a href="mailto:subasis16007@gmail.com" className={styles.infoValue}>
                          subasis16007@gmail.com
                      </a>
                  </div>

                  <div className={styles.contactItem}>
                      <span className={styles.infoLabel}>GITHUB</span>
                      <a href="https://github.com/subasis16" target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                          github.com/subasis16
                      </a>
                  </div>

                  <div className={styles.contactItem}>
                      <span className={styles.infoLabel}>LINKEDIN</span>
                      <a href="https://www.linkedin.com/in/subasis-panigrahi-66a6b1352/" target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                          linkedin.com/in/subasis-panigrahi-66a6b1352/
                      </a>
                  </div>

                  <div className={styles.contactItem}>
                      <span className={styles.infoLabel}>INSTAGRAM</span>
                      <a href="https://www.instagram.com/subasisox/" target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                          instagram.com/subasisox
                      </a>
                  </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
