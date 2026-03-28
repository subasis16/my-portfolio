"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './index.module.css';
import pageStyles from '../page.module.css';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';

import { useTheme } from '../ThemeContext';

export default function IndexPage() {
  const { theme, toggleTheme } = useTheme();
  const activeNav = 'INDEX';

  const isLightMode = theme === 'light';

  const navItems = ['HOME', 'WORK', 'INDEX', 'ABOUT', 'CONTACT'];

  return (
    <div className={`${pageStyles.container} ${styles.container} ${isLightMode ? pageStyles.lightMode : ''} ${isLightMode ? styles.lightMode : ''}`}>
      <Navbar activeNav="INDEX" />

      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>
            <div className={styles.passionsGrid}>
                {/* Left Side Content */}
                <div className={styles.leftContent}>
                    <motion.h1 
                      className={styles.mainTitle}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      PASSIONS
                    </motion.h1>
                    <motion.div 
                      className={styles.divider}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    ></motion.div>
                    
                    <motion.div 
                      className={styles.descriptionWrapper}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        <p className={styles.passionsDescription}>
                            Beyond building digital products, I draw inspiration from sports, music, and storytelling through anime. 
                        </p>
                        <p className={styles.passionsDescription}>
                            These influences shape how I think about discipline, creativity, and the internet.
                        </p>
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
                        <div className={styles.smallLabel}>
                            <span>01</span>
                            <span>Sports</span>
                        </div>
                        <h2 className={styles.favTitle}>Sports I Play</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>Volleyball</span>
                            <span className={styles.favItem}>Cricket</span>
                            <span className={styles.favItem}>Football</span>
                        </div>

                        <p className={styles.favDescription}>
                            Sports that challenge the limits of teamwork, strategy, and individual 
                            discipline, mirroring the same drive I bring to my engineering projects.
                        </p>
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
                        <div className={styles.smallLabel}>
                            <span>02</span>
                            <span>Music I Return</span>
                        </div>
                        <h2 className={styles.favTitle}>My Music</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>Attention — Charlie Puth</span>
                            <span className={styles.favItem}>Without Me — Eminem</span>
                            <span className={styles.favItem}>Animals — Maroon 5</span>

                        </div>

                        <p className={styles.favDescription}>
                            A collection of tracks that keep me in the rhythm, blending energy 
                            and melody to fuel my late-night building sessions.
                        </p>
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
                        <div className={styles.smallLabel}>
                            <span>03</span>
                            <span>Anime</span>
                        </div>
                        <h2 className={styles.favTitle}>Anime Preferences</h2>
                        
                        <div className={styles.favList}>
                            <span className={styles.favItem}>One Piece</span>
                            <span className={styles.favItem}>Naruto</span>
                            <span className={styles.favItem}>Haikyuu</span>
                        </div>

                        <p className={styles.favDescription}>
                            Narratives that redefine ambition and the power of chasing your dreams, 
                            influencing how I approach challenges and long-term goals.
                        </p>
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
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
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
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
                                </div>
                            </div>
                        </div>

                        <p className={styles.favDescription}>
                            Ideas and perspectives that shape how I think about building 
                            products and navigating the internet.
                        </p>
                    </motion.div>

                    <motion.div 
                      className={styles.favoritesSection}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                    >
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
                    </motion.div>
                </div>

                {/* Right Side Image Space */}
                <motion.div 
                  className={styles.rightContent}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                    <div className={styles.imagePlaceHolder}>
                        <img src="/spidy.jpg" alt="Spiderman Poster" className={styles.posterImage} />
                    </div>
                </motion.div>
            </div>
        </div>
      </main>
    </div>
  );
}
