import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LogoIcon } from '../../components/LogoIcon';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about our mission to rebuild trust in Nigerian mobility from the ground up.',
};

export default function AboutPage() {
  return (
    <div className={`${styles.page} dark-theme`}>
      
      {/* Option 2: Data-Driven Bento Hero */}
      <section className={styles.heroBento}>
        <div className={styles.bentoHeroGrid}>
          
          <div className={`${styles.bentoHeroCell} ${styles.cellTitle}`}>
            <h1 className={styles.bentoHeroTitle}>We Don't Just Move People.</h1>
            <p className={styles.bentoHeroSubtitle}>We are rebuilding trust in Nigerian mobility from the ground up.</p>
          </div>

          <div className={`${styles.bentoHeroCell} ${styles.cellStat1}`}>
            <div className={styles.bentoHeroNumber}>100%</div>
            <div className={styles.bentoHeroLabel}>Verified Drivers</div>
          </div>

          <div className={`${styles.bentoHeroCell} ${styles.cellStat2}`}>
            <div className={styles.bentoHeroNumber}>24/7</div>
            <div className={styles.bentoHeroLabel}>Active SOS Monitoring</div>
          </div>

          <div className={`${styles.bentoHeroCell} ${styles.cellAccent}`}>
            <div className={styles.bentoHeroWatermark}>0</div>
            <div className={styles.bentoHeroLabel}>Tolerance For Compromise</div>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionVision}>
        <div className={styles.mvMission}>
          <div className={styles.mvEyebrow}>Our Mission</div>
          <h2 className={styles.mvTitle}>
            To make every Nigerian road journey safe, affordable, and dignified
            <br />
            <span>— one verified seat at a time.</span>
          </h2>
        </div>
        <div className={styles.mvVision}>
          <div className={styles.mvEyebrowDark}>Our Vision</div>
          <h2 className={styles.mvTitleDark}>
            A Nigeria where no seat is empty and no commuter is unsafe.
          </h2>
        </div>
      </section>

      {/* F2 Sticky-scroll Stack */}
      <section className={styles.stickyStack}>
        <div className={styles.paneSticky}>
          <div className={styles.stickyEyebrow}>Origin</div>
          <h2 className={styles.stickyTitle}>The<br/>Manifesto.</h2>
          <p className={styles.stickySubtitle}>
            We aren&apos;t just another mobility app. We are an infrastructure layer designed to connect verified drivers with verified passengers, ensuring every mile logged on Nigerian roads is safe, economical, and tracked.
          </p>
        </div>
        
        <div className={styles.paneScroll}>
          <figure className={styles.stackItem}>
            <div className={styles.stackItemNumber}>1</div>
            <h3 className={styles.stackItemTitle}>Absolute Trust</h3>
            <p className={styles.stackItemBody}>
              Every single user on our platform—whether driving a Sienna from Lagos to Abuja or booking a single seat—is verified through strict government-linked biometric systems. We do not compromise on identity.
            </p>
          </figure>
          
          <figure className={styles.stackItem}>
            <div className={styles.stackItemNumber}>2</div>
            <h3 className={styles.stackItemTitle}>Economic Mobility</h3>
            <p className={styles.stackItemBody}>
              Empty seats are wasted capital. By matching drivers with passengers heading the same way, we subsidize travel costs for passengers while creating a new, reliable income stream for drivers.
            </p>
          </figure>

          <figure className={styles.stackItem}>
            <div className={styles.stackItemNumber}>3</div>
            <h3 className={styles.stackItemTitle}>Kinetic Technology</h3>
            <p className={styles.stackItemBody}>
              We use state-of-the-art algorithms to handle dynamic pricing, real-time routing, and emergency SOS responses. Our app isn&apos;t just a booking tool; it is a live monitoring beacon for your journey.
            </p>
          </figure>
        </div>
      </section>
      {/* H4 Stat-Led (Impact) */}
      <section className={styles.heroStat}>
        <div className={styles.stickyEyebrow} style={{ marginBottom: '2rem' }}>Impact</div>
        <h2 className={styles.sectionTitleCenter}>The Numbers<br/>Don&apos;t Lie.</h2>
        <div className={styles.statsGrid}>
          <div className={styles.statBlock}>
            <p className={styles.figure}>99.97<span className={styles.unit}>%</span></p>
            <p className={styles.statLabel}>Trip completion rate without a safety incident or delay</p>
          </div>
          <div className={styles.statBlock}>
            <p className={styles.figure}>500<span className={styles.unit}>K+</span></p>
            <p className={styles.statLabel}>Verified passengers onboarded across 12 Nigerian states</p>
          </div>
          <div className={styles.statBlock}>
            <p className={styles.figure}>48<span className={styles.unit}>K+</span></p>
            <p className={styles.statLabel}>Active verified drivers earning on the platform monthly</p>
          </div>
          <div className={styles.statBlock}>
            <p className={styles.figure}>4.9<span className={styles.unit}>/5</span></p>
            <p className={styles.statLabel}>Average passenger rating based on 2M+ verified reviews</p>
          </div>
        </div>
        <p className={styles.qualifierSub}>VERIFIED INTER-STATE METRICS &mdash; JUNE 2026</p>
      </section>

      {/* F1 Bento Grid (Core Values) */}
      <section className={styles.leadershipSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionEyebrow}>Core Values</div>
          <h2 className={styles.sectionTitle}>What<br/>Drives Us.</h2>
        </div>
        
        <div className={styles.bento}>
          <article className={`${styles.cell} ${styles.span2x2}`} style={{ '--card-bg': 'url(/abstract_safety.png)' } as React.CSSProperties}>
            <h3 className={styles.memberName}>Radical Safety</h3>
            <p className={styles.memberRole}>NON-NEGOTIABLE</p>
            <p className={styles.valueDesc}>Every user is government-verified. Every trip is live-tracked. We do not compromise on the physical and digital security of our community.</p>
          </article>
          
          <article className={`${styles.cell} ${styles.span1x2}`} style={{ '--card-bg': 'url(/abstract_economics.png)' } as React.CSSProperties}>
            <h3 className={styles.memberName}>Fair Economics</h3>
            <p className={styles.memberRole}>NO GOUGING</p>
            <p className={styles.valueDesc}>Predictable pricing that respects both the driver&apos;s effort and the passenger&apos;s wallet. No ridiculous holiday surges.</p>
          </article>

          <article className={`${styles.cell} ${styles.span1x1}`} style={{ '--card-bg': 'url(/abstract_dignity.png)' } as React.CSSProperties}>
            <h3 className={styles.memberName}>Dignity</h3>
            <p className={styles.memberRole}>RESPECT</p>
            <p className={styles.valueDesc}>Clean cars, punctual departures, and mutual respect.</p>
          </article>

          <article className={`${styles.cell} ${styles.span1x1}`} style={{ '--card-bg': 'url(/abstract_community.png)' } as React.CSSProperties}>
            <h3 className={styles.memberName}>Community</h3>
            <p className={styles.memberRole}>TOGETHER</p>
            <p className={styles.valueDesc}>Built by Nigerians, for the Nigerian road ecosystem.</p>
          </article>
          
          <article className={`${styles.cell} ${styles.span2x1}`} style={{ '--card-bg': 'url(/abstract_zero.png)' } as React.CSSProperties}>
            <h3 className={styles.memberName}>Zero Compromise</h3>
            <p className={styles.memberRole}>ACCOUNTABILITY</p>
            <p className={styles.valueDesc}>Bad actors are banned permanently. Our trust network relies on strict accountability and peer reviews.</p>
          </article>
        </div>
      </section>



    </div>
  );
}
