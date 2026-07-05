"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brand } from './Brand';
import styles from './header.module.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <div className={`${styles.navPillWrapper} dark-theme`}>
        <nav className={`${styles.navPill} ${isScrolled ? styles.navPillScrolled : ''}`}>
          <Link href="/" className={styles.logoArea} aria-label="KonnectDrive Home" onClick={() => setIsMenuOpen(false)}>
            <Brand iconClassName={styles.logoIcon} textClassName={styles.logoText} />
          </Link>
          
          <div className={styles.linksArea}>
            <Link href="/#riders" className={styles.navLink}>Riders</Link>
            <Link href="/#process" className={styles.navLink}>How It Works</Link>
            <Link href="/#safety" className={styles.navLink}>Safety</Link>
            <Link href="/#drivers" className={styles.navLink}>Drivers</Link>
            <Link href="/#faq" className={styles.navLink}>Faq</Link>
          </div>
          
          <div className={styles.actionsArea}>
            <Link href="/download" className={styles.ctaButton}>
              Get the App
            </Link>
            
            <button 
              className={styles.hamburgerBtn} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <div className={`${styles.hamburgerLine} ${isMenuOpen ? styles.lineTopOpen : ''}`} />
              <div className={`${styles.hamburgerLine} ${isMenuOpen ? styles.lineMiddleOpen : ''}`} />
              <div className={`${styles.hamburgerLine} ${isMenuOpen ? styles.lineBottomOpen : ''}`} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenuOverlay} ${isMenuOpen ? styles.mobileMenuOpen : ''} dark-theme`}>
        <div className={styles.mobileMenuContainer}>
          <Link href="/#riders" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Riders</Link>
          <Link href="/#process" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>How It Works</Link>
          <Link href="/#safety" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Safety</Link>
          <Link href="/#drivers" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Drivers</Link>
          <Link href="/#faq" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Faq</Link>
        </div>
      </div>
    </>
  );
}
