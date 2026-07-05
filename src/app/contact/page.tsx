'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { LogoIcon } from '../../components/LogoIcon';
import styles from './page.module.css';
import { Button } from '../../components/Button';

const CATEGORIES = [
  { value: '', label: 'Select a category...' },
  { value: 'general', label: 'General Enquiry' },
  { value: 'passenger', label: 'Passenger Support' },
  { value: 'driver', label: 'Driver Support & KYC' },
  { value: 'payment', label: 'Payments & Wallet' },
  { value: 'safety', label: 'Safety & Incidents' },
  { value: 'dispute', label: 'Disputes & Refunds' },
  { value: 'legal', label: 'Legal & Compliance' },
  { value: 'business', label: 'Business & Partnerships' },
  { value: 'press', label: 'Press & Media' },
];

const CHANNELS = [
  {
    label: 'General Support',
    title: 'Customer Operations',
    value: 'support@konnectdrive.com',
    href: 'mailto:support@konnectdrive.com',
    meta: 'Mon – Sat · 8 AM – 8 PM WAT',
    online: true,
    responseTime: 'Response within 24 hrs',
  },
  {
    label: 'Safety & Emergencies',
    title: 'Trust & Safety',
    value: 'safety@konnectdrive.com',
    href: 'mailto:safety@konnectdrive.com',
    meta: '24 / 7 · All safety escalations',
    online: true,
    responseTime: 'Response within 2 hrs',
  },
  {
    label: 'Driver KYC & Approvals',
    title: 'Driver Relations',
    value: 'drivers@konnectdrive.com',
    href: 'mailto:drivers@konnectdrive.com',
    meta: 'Mon – Fri · 9 AM – 6 PM WAT',
    online: false,
    responseTime: 'Response within 48 hrs',
  },
  {
    label: 'Legal & Privacy',
    title: 'DPO / Legal Team',
    value: 'legal@konnectdrive.com',
    href: 'mailto:legal@konnectdrive.com',
    meta: 'Mon – Fri · 9 AM – 5 PM WAT',
    online: false,
    responseTime: 'Response within 5 business days',
  },
  {
    label: 'Press & Partnerships',
    title: 'Business Development',
    value: 'hello@konnectdrive.com',
    href: 'mailto:hello@konnectdrive.com',
    meta: 'Mon – Fri · 9 AM – 6 PM WAT',
    online: false,
    responseTime: 'Response within 3 business days',
  },
];

type FormState = 'idle' | 'loading' | 'success';

type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  category?: string;
  subject?: string;
  message?: string;
  consent?: string;
};

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [charCount, setCharCount] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newErrors: FormErrors = {};

    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const category = formData.get('category') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;
    const consent = formData.get('consent');

    if (!firstName || firstName.trim().length < 2) newErrors.firstName = 'First name must be at least 2 characters';
    if (!lastName || lastName.trim().length < 2) newErrors.lastName = 'Last name must be at least 2 characters';
    
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!email || !emailRegex.test(email)) newErrors.email = 'Please enter a valid email address';
    
    if (phone && !/^[\d\s\+\-\(\)]{10,15}$/.test(phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!category) newErrors.category = 'Please select a category';
    if (!subject || subject.trim().length < 3) newErrors.subject = 'Subject must be at least 3 characters';
    if (!message || message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    if (!consent) newErrors.consent = 'You must agree to the Privacy Policy';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setFormState('loading');

    // Trigger Error Boundary test if subject is specifically 'throw error'
    if (subject.toLowerCase() === 'throw error') {
      throw new Error('User triggered manual error boundary test');
    }

    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      formRef.current?.reset();
      setCharCount(0);
    }, 1800);
  };

  return (
    <div className={`${styles.page} dark-theme`}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.heroMeta}>
            <span className={styles.heroLabel}>Get in Touch</span>
            <div className={styles.heroSep} />
            <span className={styles.heroDatum}>Lagos, Nigeria · WAT UTC+1</span>
          </div>

          <h1 className={styles.heroTitle}>
            Contact<br />
            <span>Us.</span>
          </h1>

          <p className={styles.heroSub}>
            We&apos;re a real team with real humans behind every response.
            Choose the right channel below, or use the form — we&apos;ll route
            your message to the correct department automatically.
          </p>
        </div>

        <div className={styles.heroRight}>
          {/* SOS Emergency Card */}
          <div className={styles.sosCard}>
            <p className={styles.sosEyebrow}>⚠ Emergency Protocol</p>
            <h2 className={styles.sosTitle}>In Danger Right Now?</h2>
            <p className={styles.sosBody}>
              Do <strong>not</strong> use this form for active emergencies.
              If you are on a trip and need immediate help, use the{' '}
              <strong>one-tap SOS button</strong> inside the KonnectDrive app.
              It alerts our 24/7 command centre and shares your live location instantly.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <div className={styles.main}>

        {/* Left — Contact Channels */}
        <aside className={styles.channelsCol}>
          <p className={styles.channelsEyebrow}>01 / Direct Channels</p>

          {CHANNELS.map((ch) => (
            <a
              key={ch.value}
              href={ch.href}
              className={styles.channelCard}
              aria-label={`Contact ${ch.title} at ${ch.value}`}
            >
              <div className={styles.channelCardTop}>
                <span className={styles.channelLabel}>{ch.label}</span>
                <span className={styles.channelArrow}>↗</span>
              </div>
              <p className={styles.channelTitle}>{ch.title}</p>
              <p className={styles.channelValue}>{ch.value}</p>
              <div className={styles.channelMeta}>
                <span className={`${styles.metaDot} ${ch.online ? styles.metaDotOnline : ''}`} />
                <span>{ch.meta}</span>
                <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
                <span>{ch.responseTime}</span>
              </div>
            </a>
          ))}
        </aside>

        {/* Right — Contact Form */}
        <section className={styles.formCol}>
          <p className={styles.formEyebrow}>02 / Send a Message</p>
          <h2 className={styles.formTitle}>Write to Us.</h2>

          {formState === 'success' ? (
            <div className={styles.successPanel} role="alert" aria-live="polite">
              <p className={styles.successEyebrow}>Message Received</p>
              <h3 className={styles.successTitle}>We&apos;ve Got<br />Your Message.</h3>
              <p className={styles.successBody}>
                Your enquiry has been logged and routed to the correct team.
                We will reach out to the email address you provided.
                Please check your inbox — including your spam folder — for a confirmation.
              </p>
              <p className={styles.successMeta}>
                Ticket Created · {new Date().toUTCString().toUpperCase()}
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className={styles.form}
              noValidate
              aria-label="Contact form"
            >
              {/* Name Row */}
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-fname" className={styles.fieldLabel}>
                    First Name *
                  </label>
                  <input
                    id="contact-fname"
                    type="text"
                    name="firstName"
                    placeholder="Chinedu"
                    className={`${styles.fieldInput} ${errors.firstName ? styles.inputError : ''}`}
                    autoComplete="given-name"
                  />
                  {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-lname" className={styles.fieldLabel}>
                    Last Name *
                  </label>
                  <input
                    id="contact-lname"
                    type="text"
                    name="lastName"
                    placeholder="Okafor"
                    className={`${styles.fieldInput} ${errors.lastName ? styles.inputError : ''}`}
                    autoComplete="family-name"
                  />
                  {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
                </div>
              </div>

              {/* Email + Phone Row */}
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-email" className={styles.fieldLabel}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="chinedu@example.com"
                    className={`${styles.fieldInput} ${errors.email ? styles.inputError : ''}`}
                    autoComplete="email"
                  />
                  {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-phone" className={styles.fieldLabel}>
                    Phone Number (optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="08012345678"
                    className={`${styles.fieldInput} ${errors.phone ? styles.inputError : ''}`}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                </div>
              </div>

              {/* Category */}
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-category" className={styles.fieldLabel}>
                  Subject Category *
                </label>
                <select
                  id="contact-category"
                  name="category"
                  className={`${styles.fieldSelect} ${errors.category ? styles.inputError : ''}`}
                  defaultValue=""
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value} disabled={c.value === ''}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {errors.category && <span className={styles.errorText}>{errors.category}</span>}
              </div>

              {/* Subject */}
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-subject" className={styles.fieldLabel}>
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Brief description of your enquiry"
                  className={`${styles.fieldInput} ${errors.subject ? styles.inputError : ''}`}
                  maxLength={120}
                />
                {errors.subject && <span className={styles.errorText}>{errors.subject}</span>}
              </div>

              {/* Message */}
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Provide as much context as possible — include trip IDs, dates, and any relevant details. The more specific you are, the faster we can help."
                  className={`${styles.fieldTextarea} ${errors.message ? styles.inputError : ''}`}
                  maxLength={1000}
                  onChange={(e) => setCharCount(e.target.value.length)}
                />
                {errors.message && <span className={styles.errorText}>{errors.message}</span>}
                <div className={styles.fieldFooter}>
                  <span className={styles.charCount}>{charCount} / 1000</span>
                </div>
              </div>

              {/* Consent */}
              <div className={styles.consentRow}>
                <input
                  id="contact-consent"
                  type="checkbox"
                  name="consent"
                  className={styles.consentCheckbox}
                />
                <label htmlFor="contact-consent" className={styles.consentLabel}>
                  I consent to KonnectDrive Technologies Ltd processing my personal data
                  to respond to this enquiry, in accordance with the{' '}
                  <Link href="/legal/privacy">Privacy Policy</Link>{' '}
                  and the Nigeria Data Protection Act 2023.
                </label>
              </div>
              {errors.consent && <span className={styles.errorText} style={{ marginTop: '-1rem', marginBottom: '1rem', display: 'block' }}>{errors.consent}</span>}

              {/* Submit */}
              <button
                type="submit"
                id="contact-submit"
                className={`${styles.submitBtn} ${formState === 'loading' ? styles.loading : ''}`}
                disabled={formState === 'loading'}
                aria-label={formState === 'loading' ? 'Sending message...' : 'Send message'}
              >
                <span>{formState === 'loading' ? 'Routing Message...' : 'Send Message'}</span>
                <span className={styles.submitBtnArrow} aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </section>
      </div>

    </div>
  );
}
