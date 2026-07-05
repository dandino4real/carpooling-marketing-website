import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { LogoIcon } from '../../components/LogoIcon';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Community',
  description: 'Join the KonnectDrive community of verified drivers and riders.',
};

import { HUBS } from '../../data/hubs';
import { Button } from '../../components/Button';



export default function CommunityPage() {
  return (
    <div className={`${styles.page} dark-theme`}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <span className={styles.heroLabel}>Community</span>
          <div className={styles.heroSep} />
          <span className={styles.heroDatum}>Join The Movement</span>
        </div>

        <h1 className={styles.heroTitle}>
          Stronger <br />
          <span>Together.</span>
        </h1>

        <p className={styles.heroSub}>
          Mobility is about people. We are building the largest network of verified, 
          trust-first commuters in West Africa. Find your people, share your journey, 
          and help us shape the future of Nigerian roads.
        </p>
      </section>

      {/* ── Community Hubs ── */}
      <section className={styles.hubsSection}>
        <header className={styles.hubsHeader}>
          <div className={styles.hubsEyebrow}>01 / Official Hubs</div>
          <h2 className={styles.hubsTitle}>Find Your Space.</h2>
        </header>

        <div className={styles.hubsGrid}>
          {HUBS.map((hub) => (
            <Link key={hub.id} href={`/community/hub/${hub.id}`} className={styles.hubCard}>
              <div className={styles.hubImageWrapper}>
                <Image 
                  src={hub.image} 
                  alt={hub.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.hubImage}
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div className={styles.hubIcon}>{hub.icon}</div>
              <span className={styles.hubCardArrow}>↗</span>
              <div className={styles.hubContent}>
                <h3 className={styles.hubTitle}>{hub.title}</h3>
                <p className={styles.hubDesc}>{hub.desc}</p>
                <div className={styles.hubMeta}>
                  <div className={styles.hubMetaDot} />
                  {hub.meta}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Ambassador CTA ── */}
      <section className={styles.ambassadorSection}>
        <div className={styles.ambassadorContent}>
          <div className={styles.hubsEyebrow}>02 / Grow With Us</div>
          <h2 className={styles.ambassadorTitle}>Become an Ambassador</h2>
          <p className={styles.ambassadorDesc}>
            Passionate about transforming mobility in Nigeria? Join our ambassador program to help grow the KonnectDrive network in your city. Get exclusive swag, early access to new features, and help us shape the future of transportation.
          </p>
          <Link href="/community/ambassador/apply" className={styles.ambassadorBtn}>
            Apply To Be An Ambassador
          </Link>
        </div>
      </section>

    </div>
  );
}
