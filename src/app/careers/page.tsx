import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LogoIcon } from '../../components/LogoIcon';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join KonnectDrive and help us build the future of mobility in Nigeria.',
};

const JOBS: any[] = [];

export default function CareersPage() {
  return (
    <div className={`${styles.page} dark-theme`}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <span className={styles.heroLabel}>Careers</span>
          <div className={styles.heroSep} />
          <span className={styles.heroDatum}>Join the Team</span>
        </div>

        <h1 className={styles.heroTitle}>
          Build The <br />
          <span>Future.</span>
        </h1>

        <p className={styles.heroSub}>
          We are engineering the smartest mobility network in Nigeria. 
          If you are passionate about solving hard infrastructural problems 
          with elegant code and operational excellence, we want you here.
        </p>
      </section>

      {/* ── Core Values (Bento) ── */}
      <section className={styles.valuesSection}>
        <header className={styles.valuesHeader}>
          <h2 className={styles.valuesTitle}>How We Work.</h2>
        </header>

        <div className={styles.valuesGrid}>
          {[
            { title: 'Safety Above All', desc: 'Every feature, policy, and line of code is evaluated against a single metric: does this make our users safer? We do not compromise on security. From biometric driver verification and real-time trip tracking to our 24/7 in-app SOS protocol, safety is deeply engineered into our architecture. We continuously collaborate with law enforcement and cybersecurity experts to stay ahead of threats, ensuring that both our drivers and passengers have complete peace of mind on every journey.' },
            { title: 'Build for Scale', desc: 'Nigeria is a massive market with unique infrastructural challenges. We engineer systems that are resilient, fast, and capable of handling high concurrency.' },
            { title: 'Radical Ownership', desc: 'We operate without bureaucracy. If you see a problem, you own it. We empower our team to make decisions and ship high-impact solutions rapidly.' },
            { title: 'Empathetic Design', desc: 'We build for real people—drivers trying to earn a living, and passengers trying to get home safely. Empathy drives our product roadmap.' },
            { title: 'Data-Driven Truths', desc: 'Opinions are good, but data is better. We test our assumptions rigorously and let the metrics guide our most critical business decisions.' },
            { title: 'Continuous Iteration', desc: 'We never consider a feature "done." The transportation landscape is dynamic, and our technology must adapt faster than the environment around us.' },
          ].map((value, index) => (
            <div key={value.title} className={`${styles.valueCard} ${styles['bentoCard' + index]}`}>
              <div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section id="open-roles" className={styles.positionsSection}>
        <header className={styles.positionsHeader}>
          <h2 className={styles.positionsTitle}>Open Roles.</h2>
          <span className={styles.positionsCount}>{JOBS.length} positions available</span>
        </header>

        {JOBS.length > 0 ? (
          <div className={styles.jobsList}>
            {JOBS.map((job) => (
              <a key={job.id} href={`mailto:careers@konnectdrive.com?subject=Application: ${job.title}`} className={styles.jobRow}>
                <div className={styles.jobTitle}>{job.title}</div>
                <div className={styles.jobDept}>{job.dept}</div>
                <div className={styles.jobLocation}>{job.location}</div>
                <div className={styles.jobArrow}>→</div>
              </a>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateTitle}>No Open Roles</div>
            <div className={styles.emptyStateDesc}>
              We are currently fully staffed, but we are always looking for exceptional talent. 
              Send your CV to careers@konnectdrive.com and we&apos;ll keep you in mind for future openings.
            </div>
          </div>
        )}
      </section>

    </div>
  );
}
