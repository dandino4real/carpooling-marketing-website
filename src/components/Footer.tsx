import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import { Brand } from './Brand';

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const Footer = () => {
  return (
    <footer className={`${styles.footer} dark-theme`}>
      <div className={styles.footerGlow} />
      
      <div className={styles.footerContainer}>
        <div className={styles.footerTop}>
          <div className={styles.brandCol}>
            <Brand className={styles.wordmark} iconClassName={styles.wordmarkIcon} />
            <p className={styles.tagline}>
              Connecting Nigeria's smartest commuters. Safe, comfortable, and affordable rides across the country.
            </p>
            <a href="mailto:hello@konnectdrive.com" className={styles.contactEmail}>
              hello@konnectdrive.com
            </a>
            
            <div className={styles.socialIcons}>
              <a href="https://twitter.com/konnectdrive" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconLink} ${styles.twitterIcon}`} aria-label="Twitter / X">
                <TwitterIcon />
              </a>
              <a href="https://instagram.com/konnectdrive" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconLink} ${styles.instagramIcon}`} aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://linkedin.com/company/konnectdrive" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconLink} ${styles.linkedinIcon}`} aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href="https://youtube.com/c/konnectdrive" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconLink} ${styles.youtubeIcon}`} aria-label="YouTube">
                <YouTubeIcon />
              </a>
              <a href="https://facebook.com/konnectdrive" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconLink} ${styles.facebookIcon}`} aria-label="Facebook">
                <FacebookIcon />
              </a>  
            </div>
          </div>

          <div className={styles.linksGrid}>
            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Company</h4>
              <Link href="/about" className={styles.link}>About</Link>
              <Link href="/careers" className={styles.link}>Careers</Link>
              <Link href="/community" className={styles.link}>Community</Link>
              <Link href="/contact" className={styles.link}>Contact</Link>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Platform</h4>
              <Link href="/#safety" className={styles.link}>Safety</Link>
              <Link href="/download" className={styles.link}>Download App</Link>
              <Link href="/faq" className={styles.link}>Faqs</Link>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Legal</h4>
              <Link href="/legal/terms" className={styles.link}>Terms</Link>
              <Link href="/legal/privacy" className={styles.link}>Privacy</Link>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.colophon}>
            <span className={styles.version}>v1.0.0</span>
            <span className={styles.copyright}>© {new Date().getFullYear()} konnectDrive Technologies. All rights reserved.</span>
          </div>
          <div className={styles.status}>
            <span className={styles.statusDot} />
            ALL SYSTEMS OPERATIONAL
          </div>
        </div>
      </div>
    </footer>
  );
};

