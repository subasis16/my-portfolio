"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './index.module.css';
import pageStyles from '../page.module.css';

export default function IndexPage() {
  const [isLightMode, setIsLightMode] = useState(false);
  const activeNav = 'INDEX';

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
        <div className={styles.contentWrapper}>
            <div className={styles.passionsGrid}>
                {/* Left Side Content */}
                <div className={styles.leftContent}>
                    <h1 className={styles.mainTitle}>PASSIONS</h1>
                    <div className={styles.divider}></div>
                    
                    <div className={styles.descriptionWrapper}>
                        <p className={styles.passionsDescription}>
                            Beyond building, I draw inspiration from anime, sports, esports, philosophy, and different mindsets. 
                        </p>
                        <p className={styles.passionsDescription}>
                            These influences shape how I approach creativity, discipline, and the way I think about building on the internet.
                        </p>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>01</span>
                            <span>Sports</span>
                        </div>
                        <h2 className={styles.favTitle}>Favorite Sports</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>Volleyball</span>
                            <span className={styles.favItem}>Football</span>
                            <span className={styles.favItem}>Cricket</span>
                            <span className={styles.favItem}>Esports</span>
                        </div>

                        <p className={styles.favDescription}>
                            Sports that challenge the limits of teamwork, strategy, and individual 
                            discipline, mirroring the same drive I bring to my engineering projects.
                        </p>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>02</span>
                            <span>Music</span>
                        </div>
                        <h2 className={styles.favTitle}>My Musics</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>Attention — Charlie Puth</span>
                            <span className={styles.favItem}>Without Me — Eminem</span>
                            <span className={styles.favItem}>Popular — The Weeknd</span>
                            <span className={styles.favItem}>Parwah Nahin — Siddart Bassrur, Amaal Malik</span>
                        </div>

                        <p className={styles.favDescription}>
                            A collection of tracks that keep me in the rhythm, blending energy 
                            and melody to fuel my late-night building sessions.
                        </p>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>03</span>
                            <span>Anime</span>
                        </div>
                        <h2 className={styles.favTitle}>Anime I Watch</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>One Piece</span>
                            <span className={styles.favItem}>Naruto</span>
                            <span className={styles.favItem}>Haikyuu</span>
                            <span className={styles.favItem}>Blue Lock</span>
                        </div>

                        <p className={styles.favDescription}>
                            Narratives that redefine ambition and the power of chasing your dreams, 
                            influencing how I approach challenges and long-term goals.
                        </p>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>04</span>
                            <span>Gym</span>
                        </div>
                        <h2 className={styles.favTitle}>Training</h2>
                        
                        <p className={styles.favDescription}>
                            Training has recently become a consistent part of my routine. As a beginner, 
                            my focus is entirely on discipline and the habit of showing up every day.
                        </p>

                        <div className={styles.favoritesDetailed}>
                            <h4 className={styles.subSectionLabel}>Favorite Exercise</h4>
                            <span className={styles.favItem}>Bicep Curl</span>
                        </div>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>05</span>
                            <span>Ideas & Influence</span>
                        </div>
                        <h2 className={styles.favTitle}>Ideas That Inspire Me</h2>
                        
                        <div className={styles.twoColumnGroup}>
                            <div className={styles.column}>
                                <h3 className={styles.columnHeader}>People</h3>
                                <div className={styles.columnList}>
                                    <span className={styles.columnItem}>Virat Kohli</span>
                                    <span className={styles.columnItem}>Cristiano Ronaldo</span>
                                </div>
                            </div>
                            <div className={styles.column}>
                                <h3 className={styles.columnHeader}>Interests</h3>
                                <div className={styles.columnList}>
                                    <span className={styles.columnItem}>Philosophy</span>
                                    <span className={styles.columnItem}>Mindset</span>
                                    <span className={styles.columnItem}>Business</span>
                                    <span className={styles.columnItem}>Sports</span>
                                </div>
                            </div>
                        </div>

                        <p className={styles.favDescription}>
                            Ideas and perspectives that shape how I think about building 
                            products and navigating the internet.
                        </p>
                    </div>

                    <div className={styles.favoritesSection}>
                        <div className={styles.smallLabel}>
                            <span>06</span>
                            <span>What I'm Figuring Out</span>
                        </div>
                        <h2 className={styles.favTitle}>What Comes Next</h2>
                        
                        <div className={styles.descriptionWrapper} style={{ marginTop: '2rem' }}>
                            <p className={styles.passionsDescription}>
                                I&apos;m still figuring it out.
                            </p>
                            <p className={styles.passionsDescription}>
                                For now, I&apos;m focused on learning, building small experiments, and 
                                exploring ideas through code.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side Image Space */}
                <div className={styles.rightContent}>
                    <div className={styles.imagePlaceHolder}>
                        {/* Placeholder for future anime/film posters */}
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
