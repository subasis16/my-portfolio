"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './contact.module.css';
import pageStyles from '../page.module.css';

export default function ContactPage() {
  const [isLightMode, setIsLightMode] = useState(false);
  const activeNav = 'CONTACT';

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

        {/* Note: In contact page, social icons are removed from the sidebar as requested */}
        <div className={pageStyles.socialIcons} style={{ display: 'none' }}></div>
      </nav>

      <main className={styles.mainContent}>
        <div className={styles.contactGrid}>
            {/* Left Section: Bio and Interests */}
            <div className={styles.leftSection}>
                <h1 className={styles.mainTitle}>CONTACT</h1>
                
                <div className={styles.introWrapper}>
                    <p className={styles.subTitle}>Let&apos;s build something interesting.</p>
                    <p className={styles.description}>
                        If you&apos;d like to collaborate, discuss ideas, or just say hello, feel 
                        free to reach out.
                    </p>
                </div>

                <div className={styles.openToSection}>
                    <span className={styles.sectionLabel}>CURRENTLY OPEN TO</span>
                    <ul className={styles.openToList}>
                        <li className={styles.openToItem}>Building experimental web products</li>
                        <li className={styles.openToItem}>Developer tools</li>
                        <li className={styles.openToItem}>Interesting collaborations</li>
                    </ul>
                </div>
            </div>

            {/* Right Section: Contact Links */}
            <div className={styles.rightSection}>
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
                        linkedin.com/in/subasis-panigrahi-...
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
      </main>
    </div>
  );
}
