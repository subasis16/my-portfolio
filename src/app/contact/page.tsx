"use client";
import React from 'react';
import Link from 'next/link';
import styles from './contact.module.css';
import pageStyles from '../page.module.css';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import Navbar from '../../components/Navbar';

export default function ContactPage() {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  return (
    <div className={`${pageStyles.container} ${styles.container} ${isLightMode ? pageStyles.lightMode : ''}`}>
      <Navbar activeNav="CONTACT" />

      <main className={styles.mainContent}>
        <div className={styles.contactGrid}>
            <div className={styles.leftSection}>
                <motion.h1 
                  className={styles.mainTitle}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.2
                      }
                    }
                  }}
                >
                  <motion.span variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className={styles.line1}>LET&apos;S</motion.span>
                  <motion.span variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className={styles.line2}>GET IN</motion.span>
                  <motion.span variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className={styles.line3}>TOUCH</motion.span>
                </motion.h1>
            </div>

            <div className={styles.rightSection}>
                <motion.div 
                  className={styles.contactDetails}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {[
                    { label: "EMAIL", value: "subasis16007@gmail.com", href: "mailto:subasis16007@gmail.com" },
                    { label: "GITHUB", value: "github.com/subasis16", href: "https://github.com/subasis16" },
                    { label: "LINKEDIN", value: "linkedin.com/..." , href: "https://www.linkedin.com/in/subasis-panigrahi-66a6b1352/" },
                    { label: "INSTAGRAM", value: "instagram.com/subasisox", href: "https://www.instagram.com/subasisox/" }
                  ].map((item, idx) => (
                    <motion.div 
                      key={item.label}
                      className={styles.contactItem}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                    >
                        <span className={styles.label}>{item.label}</span>
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.value}>{item.value}</a>
                    </motion.div>
                  ))}
                </motion.div>
            </div>
        </div>
      </main>
    </div>
  );
}
