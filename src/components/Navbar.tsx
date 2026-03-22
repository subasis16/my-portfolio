"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../app/ThemeContext';
import styles from './Navbar.module.css';

interface NavbarProps {
  activeNav?: string;
}

const navItems = [
  { name: 'HOME', path: '/' },
  { name: 'WORK', path: '/#projects' },
  { name: 'INDEX', path: '/passions' },
  { name: 'ABOUT', path: '/about' },
  { name: 'CONTACT', path: '/contact' }
];

const Navbar: React.FC<NavbarProps> = ({ activeNav: activeNavProp }) => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(activeNavProp);
  const isLightMode = theme === 'light';

  const toggleMenu = () => setIsOpen(!isOpen);

  React.useEffect(() => {
    setActiveNav(activeNavProp);
  }, [activeNavProp]);

  return (
    <>
      {/* Desktop Toggle (only visible on large screens) */}
      <div className={`${styles.desktopToggle} ${isLightMode ? styles.lightMode : ''}`} onClick={toggleTheme}>
        <div className={styles.toggle}>
          <div className={`${styles.toggleCircle} ${isLightMode ? styles.active : ''}`}></div>
        </div>
      </div>

      <nav className={`${styles.navbar} ${isLightMode ? styles.lightMode : ''}`}>
        <div className={styles.navContainer}>
          {/* Mobile Hamburger Menu Toggle */}
          <div className={styles.hamburger} onClick={toggleMenu}>
            <div className={`${styles.bar} ${isOpen ? styles.open : ''}`}></div>
            <div className={`${styles.bar} ${isOpen ? styles.open : ''}`}></div>
            <div className={`${styles.bar} ${isOpen ? styles.open : ''}`}></div>
          </div>

          {/* Desktop Nav Links */}
          <ul className={styles.desktopLinks}>
            {navItems.map((item) => (
              <li 
                key={item.name} 
                className={`${styles.navItem} ${activeNav === item.name ? styles.activeItem : ''}`}
                onClick={() => setActiveNav(item.name)}
              >
                <Link href={item.path}>
                  {item.name}
                </Link>
                {activeNav === item.name && (
                  <motion.div layoutId="underline" className={styles.activeUnderline}></motion.div>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile-Only Theme Toggle (in the navbar itself) */}
          <div className={styles.mobileThemeToggle} onClick={toggleTheme}>
            <div className={styles.toggle}>
              <div className={`${styles.toggleCircle} ${isLightMode ? styles.active : ''}`}></div>
            </div>
          </div>
        </div>

        {/* Mobile Fly-out Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className={styles.mobileMenu}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <ul className={styles.mobileNavList}>
                {navItems.map((item, idx) => (
                  <motion.li 
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    onClick={() => {
                      setIsOpen(false);
                      setActiveNav(item.name);
                    }}
                  >
                    <Link href={item.path} className={activeNav === item.name ? styles.activeMobileItem : ''}>
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
