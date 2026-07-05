'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HUBS } from '../../../../../data/hubs';
import styles from './page.module.css';
import { Button } from '../../../../../components/Button';

export default function JoinHubPage({ params }: { params: Promise<{ id: string }> }) {
  const [hubId, setHubId] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    params.then((resolved) => {
      setHubId(resolved.id);
    });
  }, [params]);

  if (!hubId) {
    return null; // or loading state
  }

  const hub = HUBS.find((h) => h.id === hubId);

  if (!hub) {
    notFound();
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className={`${styles.page} dark-theme`}>
      <Link href={`/community/hub/${hub.id}`} className={styles.backLink}>
        ← Back to {hub.title}
      </Link>

      <main className={styles.formContainer}>
        {!isSubmitted ? (
          <>
            <header className={styles.header}>
              <div className={styles.icon}>{hub.icon}</div>
              <h1 className={styles.title}>Join the {hub.title}</h1>
              <p className={styles.subtitle}>Fill out the form below to request access to this exclusive hub.</p>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>Full Name</label>
                <input type="text" id="name" required className={styles.input} placeholder="John Doe" />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>Email Address</label>
                <input type="email" id="email" required className={styles.input} placeholder="john@example.com" />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="reason" className={styles.label}>Why do you want to join?</label>
                <textarea 
                  id="reason" 
                  required 
                  className={`${styles.input} ${styles.textarea}`} 
                  placeholder={`Tell us why you're interested in the ${hub.title}...`}
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Submit Request
              </button>
            </form>
          </>
        ) : (
          <div className={styles.successState}>
            <div className={styles.successIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 className={styles.successTitle}>Request Sent!</h2>
            <p className={styles.successDesc}>
              Thanks for applying to join the <strong>{hub.title}</strong>! Our community moderators will review your request and send an invitation to your email shortly.
            </p>
            <Button href={`/community/hub/${hub.id}`} variant="ghost">
              Return to Hub
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
