import React from 'react';
import styles from './page.module.css';

export default function SuccessPage() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconWrapper}>
          <div className={styles.icon}>✓</div>
        </div>
        
        <h2>Account Created Successfully!</h2>
        <p className="text-subtle">
          You're almost ready to hit the road. The heavy onboarding happens inside the mobile app.
        </p>

        <div className={styles.badgesContainer}>
          <a href="#" className={styles.storeBadge}>
            <div className={styles.badgeIcon}>🍏</div>
            <div className={styles.badgeText}>
              <span>Download on the</span>
              <strong>App Store</strong>
            </div>
          </a>
          <a href="#" className={styles.storeBadge}>
            <div className={styles.badgeIcon}>▶️</div>
            <div className={styles.badgeText}>
              <span>GET IT ON</span>
              <strong>Google Play</strong>
            </div>
          </a>
        </div>
        
        <div style={{ margin: 'var(--space-6) 0', width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>

        <a href="rideshare://" className="btn btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.1rem', marginBottom: 'var(--space-4)', width: '100%' }}>Continue in App</a>
        
        <a href="/" className={styles.homeLink}>Return to Homepage</a>
      </div>
    </div>
  );
}
