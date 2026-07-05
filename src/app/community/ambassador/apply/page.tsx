'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Button } from '../../../../components/Button';

export default function AmbassadorApplyPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className={`${styles.page} dark-theme`}>
      <Link href="/community" className={styles.backLink}>
        ← Back to Community
      </Link>

      <main className={styles.formContainer}>
        {!isSubmitted ? (
          <>
            <header className={styles.header}>
              <div className={styles.icon}>🌟</div>
              <h1 className={styles.title}>Ambassador Program</h1>
              <p className={styles.subtitle}>Help us shape the future of transportation in Nigeria.</p>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="firstName" className={styles.label}>First Name</label>
                  <input type="text" id="firstName" required className={styles.input} placeholder="John" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lastName" className={styles.label}>Last Name</label>
                  <input type="text" id="lastName" required className={styles.input} placeholder="Doe" />
                </div>
              </div>

              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input type="email" id="email" required className={styles.input} placeholder="john@example.com" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="city" className={styles.label}>City</label>
                  <input type="text" id="city" required className={styles.input} placeholder="e.g. Lagos, Abuja" />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="organization" className={styles.label}>University / Workplace (Optional)</label>
                <input type="text" id="organization" className={styles.input} placeholder="Where do you commute to?" />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="reason" className={styles.label}>How will you help grow the network?</label>
                <textarea 
                  id="reason" 
                  required 
                  className={`${styles.input} ${styles.textarea}`} 
                  placeholder="Tell us about your ideas to promote KonnectDrive in your community..."
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Submit Application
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
            <h2 className={styles.successTitle}>Application Received!</h2>
            <p className={styles.successDesc}>
              Thank you for applying to the KonnectDrive Ambassador Program! Our community team will review your application and get back to you via email within 48 hours.
            </p>
            <Button href="/community" variant="ghost">
              Return to Community
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
