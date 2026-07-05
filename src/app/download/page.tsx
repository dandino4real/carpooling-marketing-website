'use client';

import React from 'react';
import QRCode from 'react-qr-code';
import styles from './page.module.css';

export default function DownloadPage() {
  return (
    <div className={`${styles.page} dark-theme`}>
      <div className={styles.container}>
        
        {/* Left Side: Content */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>Get The App</div>
          <h1 className={styles.title}>
            Ready to <br />
            <span className={styles.textNeon}>Ride?</span>
          </h1>
          <p className={styles.subtitle}>
            Download the KonnectDrive app to verify your identity, search routes, and book inter-state trips instantly.
          </p>
          
          <div className={styles.stores}>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeIcon}>🍏</span>
              <span>App Store</span>
            </a>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeIcon}>▶️</span>
              <span>Google Play</span>
            </a>
          </div>
        </div>

        {/* Right Side: Showcase Panel */}
        <div className={styles.qrPanel}>
          <div className={styles.qrWrapper}>
            <QRCode value="https://konnectdrive.com/download" size={240} bgColor="#000000" fgColor="#C4FF00" />
          </div>
          <p className={styles.qrText}>
            SCAN THIS CODE WITH YOUR<br/>PHONE&apos;S CAMERA TO DOWNLOAD
          </p>
        </div>

      </div>
    </div>
  );
}
