import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LogoIcon } from '../../../components/LogoIcon';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | KonnectDrive',
  description:
    'Learn how KonnectDrive collects, uses, and protects your personal data in compliance with the Nigeria Data Protection Act (NDPA) 2023.',
};

const EFFECTIVE_DATE = '1 June 2026';
const VERSION = 'v2.0';

export default function PrivacyPage() {
  return (
    <div className={`${styles.page} dark-theme`}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <span className={styles.heroLabel}>Legal Document</span>
          <div className={styles.heroSep} />
          <span className={styles.heroDatum}>Effective: {EFFECTIVE_DATE}</span>
          <div className={styles.heroSep} />
          <span className={styles.heroDatum}>{VERSION}</span>
        </div>

        <h1 className={styles.heroTitle}>
          Privacy<br />
          <span>Policy.</span>
        </h1>

        <p className={styles.heroSub}>
          We are transparent about every piece of data we collect, why we collect it, and
          the choices you have. This policy is written to comply with the{' '}
          <strong>Nigeria Data Protection Act (NDPA) 2023</strong> and the{' '}
          <strong>General Application and Implementation Directive (GAID) 2025</strong>.
        </p>

        <Link href="/legal/terms" className={styles.crossLink}>
          Read our Terms of Service
        </Link>
      </section>

      {/* ── Table of Contents ── */}
      <nav className={styles.tocWrapper} aria-label="Privacy Policy sections">
        <p className={styles.tocEyebrow}>Contents</p>
        <div className={styles.tocGrid}>
          {[
            ['01', 'Who We Are'],
            ['02', 'Data We Collect'],
            ['03', 'Legal Basis'],
            ['04', 'How We Use Data'],
            ['05', 'Data Sharing'],
            ['06', 'Data Retention'],
            ['07', 'Your Rights (NDPA)'],
            ['08', 'Children\'s Privacy'],
            ['09', 'Cross-Border Transfers'],
            ['10', 'Security Measures'],
            ['11', 'Breach Notification'],
            ['12', 'Cookies & Device Data'],
            ['13', 'Contact & DPO'],
          ].map(([num, label]) => (
            <a
              key={num}
              href={`#section-${num}`}
              className={styles.tocItem}
            >
              <span className={styles.tocNum}>{num}/</span>
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Body ── */}
      <main className={styles.body}>

        {/* 01 — Who We Are */}
        <section id="section-01" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>01 / Identity</span>
            <h2 className={styles.sectionTitle}>Who We Are</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §2</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              KonnectDrive Technologies Ltd is the Data Controller responsible for your personal information
              collected through the KonnectDrive platform.
            </div>
            <p className={styles.prose}>
              <strong>KonnectDrive Technologies Ltd</strong> (RC: [XXXXXXX]) is a company duly incorporated
              under the laws of the Federal Republic of Nigeria, with its registered office in Lagos State,
              Nigeria. We operate the <strong>KonnectDrive</strong> platform — comprising the mobile
              application (iOS and Android), this marketing website, the driver registration portal, and
              all associated services (collectively, the <strong>&quot;Platform&quot;</strong>).
            </p>
            <p className={styles.prose}>
              This Privacy Policy explains how we collect, use, share, and protect personal data when you
              use our Platform, whether you are a passenger, a driver, or a visitor to our website. It also
              sets out your legal rights as a data subject under the{' '}
              <strong>Nigeria Data Protection Act 2023</strong> and what steps we take to uphold those rights.
            </p>
            <p className={styles.prose}>
              By registering an account or using any feature of the Platform, you acknowledge that you
              have read and understood this Privacy Policy. If you do not agree, please do not use the Platform.
            </p>
          </div>
        </section>

        {/* 02 — Data We Collect */}
        <section id="section-02" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>02 / Data Collection</span>
            <h2 className={styles.sectionTitle}>Data We Collect</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §24</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />GAID 2025 §8</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              We collect only the data that is strictly necessary to provide and improve the Platform.
              Below is a complete breakdown of every category of personal data we may process:
            </p>

            <div className={styles.cardGrid}>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Identity Data</div>
                <h3 className={styles.cardTitle}>Who You Are</h3>
                <p className={styles.cardBody}>
                  First and last name, date of birth, email address, phone number, state of residence,
                  profile photo. For drivers: National Identification Number (NIN), driver&apos;s licence
                  number and expiry date, live biometric selfie.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Location Data</div>
                <h3 className={styles.cardTitle}>Where You Are</h3>
                <p className={styles.cardBody}>
                  Real-time GPS coordinates during active trips; origin and destination for all booked
                  or posted trips; pickup and drop-off point addresses. Location is only tracked
                  while the app is in the foreground during a live trip.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Financial Data</div>
                <h3 className={styles.cardTitle}>How You Pay</h3>
                <p className={styles.cardBody}>
                  In-app wallet balance, top-up amounts, withdrawal requests, bank account name/number
                  (for driver payouts), transaction history and references. We do not store raw card
                  numbers — all payment processing is handled by our licensed payment processor.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Vehicle & Document Data</div>
                <h3 className={styles.cardTitle}>Driver KYC Documents</h3>
                <p className={styles.cardBody}>
                  Vehicle make, model, year, colour, and plate number; photos of vehicle (front, rear,
                  side, interior); proof of vehicle ownership; third-party motor insurance certificate;
                  driver&apos;s licence (front and back photos).
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Communication Data</div>
                <h3 className={styles.cardTitle}>Messages & Calls</h3>
                <p className={styles.cardBody}>
                  In-app text messages between drivers and passengers (content and timestamps);
                  call metadata (duration, status, initiation time) — audio is <strong>never recorded
                  or stored</strong>; customer support chat transcripts and emails.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Usage & Device Data</div>
                <h3 className={styles.cardTitle}>How You Use the App</h3>
                <p className={styles.cardBody}>
                  Device type, operating system, app version, IP address, push notification tokens,
                  login timestamps, session duration, feature usage patterns, crash reports. This data
                  is used solely to improve stability and personalise your experience.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Safety Data</div>
                <h3 className={styles.cardTitle}>Emergencies & Incidents</h3>
                <p className={styles.cardBody}>
                  SOS alert details (location, timestamp, linked trip, resolution status); emergency
                  contact names, phone numbers, and relationships; dispute reports, descriptions,
                  and resolution outcomes; ratings and written reviews.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Referral Data</div>
                <h3 className={styles.cardTitle}>How You Found Us</h3>
                <p className={styles.cardBody}>
                  Unique referral codes generated per user; referral relationships (who invited whom);
                  referral bonus credit amounts applied to wallets. Referral data is used exclusively
                  for reward attribution.
                </p>
              </div>
            </div>

            <p className={styles.prose}>
              <strong>We do not collect</strong> sensitive personal data such as religious beliefs,
              political opinions, health records, or sexual orientation. We do not purchase or receive
              personal data from third-party data brokers.
            </p>
          </div>
        </section>

        {/* 03 — Legal Basis */}
        <section id="section-03" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>03 / Legal Basis</span>
            <h2 className={styles.sectionTitle}>Legal Basis for Processing</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §25</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />GAID 2025 §9</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              Under the Nigeria Data Protection Act 2023, we must have a valid lawful basis before
              processing your personal data. We rely on the following bases, depending on the purpose:
            </p>

            <div className={styles.rightsList}>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>A</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Contractual Necessity</p>
                  <p className={styles.rightDesc}>
                    Processing your identity, location, financial, and trip data is necessary to deliver
                    the service you have contracted with us — i.e., to match you with a driver or
                    passenger, process payment, and complete the trip.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>B</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Consent</p>
                  <p className={styles.rightDesc}>
                    Where we need your consent (e.g., to send marketing notifications, to access your
                    precise location, or to share your live location with emergency contacts), we will
                    explicitly ask for it before collection. You may withdraw consent at any time via
                    the Settings screen in the app.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>C</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Legitimate Interests</p>
                  <p className={styles.rightDesc}>
                    We process device data, usage analytics, and flagged-conversation monitoring to
                    detect fraud, prevent harassment, ensure platform safety, and improve the service.
                    These interests are balanced against your right to privacy and do not override them.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>D</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Legal Obligation</p>
                  <p className={styles.rightDesc}>
                    We may be required by Nigerian law (including orders from the NDPC, FRSC, NIMC,
                    law enforcement agencies, or courts) to process or disclose your data. We will
                    only comply with verified, lawful requests.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>E</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Vital Interests</p>
                  <p className={styles.rightDesc}>
                    In a safety emergency — such as when an SOS alert is activated — we may process
                    and share your real-time location with emergency contacts and our safety command
                    centre to protect life.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — How We Use Data */}
        <section id="section-04" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>04 / Purpose</span>
            <h2 className={styles.sectionTitle}>How We Use Your Data</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §24(1)(b)</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              Your data is used for the following specific, legitimate purposes only. We do not
              use your data for any purpose not listed here without first seeking your consent:
            </p>

            <h3 className={styles.subHead}>Platform Operations</h3>
            <ul className={styles.inlineList}>
              <li>Create and manage your account; verify your identity and age</li>
              <li>Match passengers with available driver trips along requested routes</li>
              <li>Process in-app wallet top-ups, bookings, and driver payouts in Naira (NGN)</li>
              <li>Enable real-time location sharing between driver and passenger during active trips</li>
              <li>Deliver push notifications for booking confirmations, trip updates, and payment receipts</li>
            </ul>

            <h3 className={styles.subHead}>Safety & Trust</h3>
            <ul className={styles.inlineList}>
              <li>Verify driver identity through NIN (via NIMC NINAuth API) and biometric liveness check</li>
              <li>Validate vehicle registration and insurance documents before trip approval</li>
              <li>Monitor in-app communications for policy violations (off-platform solicitation, harassment, fraud keywords) — human review is required before any action</li>
              <li>Coordinate SOS emergency responses and communicate your location to designated emergency contacts</li>
              <li>Investigate disputes, process refunds, and take action against policy violations</li>
            </ul>

            <h3 className={styles.subHead}>Product Improvement</h3>
            <ul className={styles.inlineList}>
              <li>Analyse aggregated, anonymised trip and usage data to improve route suggestions and app performance</li>
              <li>Process ratings and reviews to maintain driver and passenger quality standards</li>
              <li>Identify and fix technical bugs using crash reports and session logs</li>
            </ul>

            <h3 className={styles.subHead}>Legal & Regulatory Compliance</h3>
            <ul className={styles.inlineList}>
              <li>Maintain mandatory records for the Lagos State Ministry of Transportation (driver profiles, trip manifests, incident logs)</li>
              <li>File reports with the Nigeria Data Protection Commission (NDPC) as required by the NDPA 2023</li>
              <li>Respond to lawful requests from the FRSC, NIMC, NDPC, and Nigerian law enforcement</li>
            </ul>
          </div>
        </section>

        {/* 05 — Data Sharing */}
        <section id="section-05" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>05 / Disclosure</span>
            <h2 className={styles.sectionTitle}>Data Sharing & Third Parties</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §37</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              We do not sell, rent, or trade your personal data. Period.
            </div>
            <p className={styles.prose}>
              We share your data only in the following limited circumstances, and only to the extent
              necessary for each purpose:
            </p>

            <div className={styles.cardGrid}>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Service Providers</div>
                <h3 className={styles.cardTitle}>Technology Partners</h3>
                <p className={styles.cardBody}>
                  Payment processors (for wallet top-ups and withdrawals), cloud infrastructure
                  providers, SMS/notification delivery services, and mapping services. All are
                  bound by strict data processing agreements compliant with NDPA 2023.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Government Agencies</div>
                <h3 className={styles.cardTitle}>Regulatory Bodies</h3>
                <p className={styles.cardBody}>
                  NIMC (NIN verification), FRSC (driver and vehicle checks), the Nigeria Data
                  Protection Commission, and Lagos State Ministry of Transportation — as required
                  by law or when we receive valid legal process.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Between Users</div>
                <h3 className={styles.cardTitle}>Driver ↔ Passenger</h3>
                <p className={styles.cardBody}>
                  When a booking is confirmed, we share limited mutual information: a passenger
                  sees the driver&apos;s first name, photo, rating, and vehicle details. A driver
                  sees the passenger&apos;s first name and profile photo. Full phone numbers are
                  never shared — calls are routed through our in-app system.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Emergency Contacts</div>
                <h3 className={styles.cardTitle}>Safety Situations</h3>
                <p className={styles.cardBody}>
                  With your explicit prior consent, your real-time location and trip details may
                  be shared with your designated emergency contacts when an SOS alert is activated.
                  Our safety command centre also receives this information.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — Retention */}
        <section id="section-06" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>06 / Retention</span>
            <h2 className={styles.sectionTitle}>Data Retention</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §26</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />GAID 2025 §11</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              We retain personal data only for as long as necessary to fulfil the purpose for which
              it was collected, or as required by Nigerian law. The key retention periods are:
            </p>

            <div className={styles.rightsList}>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>—</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Active Account Data</p>
                  <p className={styles.rightDesc}>
                    Retained for the duration of your active account. You may request deletion at any time
                    (subject to legal hold obligations below).
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>—</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Trip Records & Transaction History</p>
                  <p className={styles.rightDesc}>
                    Retained for <strong>7 years</strong> after the trip date, in compliance with
                    Nigerian financial record-keeping obligations and potential dispute timelines.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>—</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>KYC Documents (Driver)</p>
                  <p className={styles.rightDesc}>
                    NIN records, licence images, and vehicle documents are retained for the
                    duration of the driver&apos;s active status plus <strong>3 years</strong> after
                    account closure, as required by NIMC guidelines and regulatory audit obligations.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>—</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>In-App Messages & Call Metadata</p>
                  <p className={styles.rightDesc}>
                    Message content is retained for <strong>90 days</strong> after the trip is completed.
                    Call metadata (no audio) is retained for <strong>1 year</strong> for dispute and
                    safety investigation purposes.
                  </p>
                </div>
              </div>
              <div className={styles.rightItem}>
                <span className={styles.rightNum}>—</span>
                <div className={styles.rightContent}>
                  <p className={styles.rightTitle}>Deleted Accounts</p>
                  <p className={styles.rightDesc}>
                    When you delete your account, we anonymise or delete personal data within{' '}
                    <strong>30 days</strong>, retaining only the minimum necessary for legal compliance
                    (e.g., financial records required by law).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — Your Rights */}
        <section id="section-07" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>07 / Your Rights</span>
            <h2 className={styles.sectionTitle}>Rights Under NDPA 2023</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §§34–40</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              As a data subject under the Nigeria Data Protection Act 2023, you have the following
              enforceable rights. To exercise any of these rights, contact our Data Protection Officer
              at <a href="mailto:privacy@konnectdrive.com">privacy@konnectdrive.com</a>. We will respond within{' '}
              <strong>30 days</strong> of receiving a verified request.
            </p>

            <div className={styles.rightsList}>
              {[
                {
                  num: '01',
                  title: 'Right of Access',
                  desc: 'You may request a copy of all personal data we hold about you, the purposes for which it is processed, the categories of data, and the recipients to whom it has been disclosed.',
                },
                {
                  num: '02',
                  title: 'Right to Rectification',
                  desc: 'If any personal data we hold about you is inaccurate or incomplete, you have the right to request correction. You can update most account information directly in the app Settings.',
                },
                {
                  num: '03',
                  title: 'Right to Erasure ("Right to be Forgotten")',
                  desc: 'You may request deletion of your personal data where it is no longer necessary for the purpose it was collected, or where you withdraw consent. This right is subject to legal retention obligations (e.g., financial records).',
                },
                {
                  num: '04',
                  title: 'Right to Data Portability',
                  desc: 'You may request your personal data in a structured, commonly used, machine-readable format (e.g., JSON or CSV) and transfer it to another service provider.',
                },
                {
                  num: '05',
                  title: 'Right to Object',
                  desc: 'You may object to processing based on our legitimate interests at any time. You may also opt out of direct marketing communications in the app or by emailing us.',
                },
                {
                  num: '06',
                  title: 'Right to Restrict Processing',
                  desc: 'You may request that we temporarily restrict processing of your data — for example, while you contest the accuracy of the data or the legitimacy of the processing.',
                },
                {
                  num: '07',
                  title: 'Right to Withdraw Consent',
                  desc: 'Where processing is based on your consent, you may withdraw it at any time via Settings → Privacy → Manage Consent. Withdrawal will not affect lawfulness of processing before withdrawal.',
                },
                {
                  num: '08',
                  title: 'Right to Lodge a Complaint',
                  desc: 'If you believe your data protection rights have been violated, you may file a complaint with the Nigeria Data Protection Commission (NDPC) at ndpc.gov.ng or by email to info@ndpc.gov.ng.',
                },
              ].map(({ num, title, desc }) => (
                <div key={num} className={styles.rightItem}>
                  <span className={styles.rightNum}>{num}/</span>
                  <div className={styles.rightContent}>
                    <p className={styles.rightTitle}>{title}</p>
                    <p className={styles.rightDesc}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 — Children */}
        <section id="section-08" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>08 / Children</span>
            <h2 className={styles.sectionTitle}>Children&apos;s Privacy</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §28</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />Child Rights Act 2003</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              The KonnectDrive Platform is strictly for users aged 18 years and above. We do not
              knowingly collect personal data from anyone under the age of 18.
            </div>
            <p className={styles.prose}>
              During registration, we require date-of-birth confirmation and government-issued ID
              verification. If we discover that a user under 18 has created an account, we will
              immediately suspend the account, delete all associated personal data, and — where
              applicable — notify the relevant guardian.
            </p>
            <p className={styles.prose}>
              If you are a parent or guardian and believe a minor has registered on our Platform,
              please contact us immediately at{' '}
              <a href="mailto:privacy@konnectdrive.com">privacy@konnectdrive.com</a>.
            </p>
          </div>
        </section>

        {/* 09 — Cross-Border Transfers */}
        <section id="section-09" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>09 / Data Transfers</span>
            <h2 className={styles.sectionTitle}>Cross-Border Transfers</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §§41–43</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />GAID 2025 §14</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              Our primary data infrastructure is hosted in Nigeria to comply with the NDPA&apos;s
              data localisation principles. Where certain services require processing outside Nigeria
              (for example, cloud backup redundancy or payment processor infrastructure), we ensure:
            </p>
            <ul className={styles.inlineList}>
              <li>The destination country provides an adequate level of data protection equivalent to or exceeding Nigeria&apos;s NDPA 2023 standards</li>
              <li>We have in place binding contractual clauses (BCCs) with the recipient approved by the NDPC</li>
              <li>We have conducted a Data Protection Impact Assessment (DPIA) for high-risk transfers</li>
            </ul>
            <p className={styles.prose}>
              We never transfer raw KYC documents or NIN data outside Nigeria. NIMC NINAuth
              verification is performed exclusively within Nigerian infrastructure.
            </p>
          </div>
        </section>

        {/* 10 — Security */}
        <section id="section-10" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>10 / Security</span>
            <h2 className={styles.sectionTitle}>Security Measures</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §39</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              We implement industry-standard technical and organisational security controls to protect
              your personal data against unauthorised access, disclosure, alteration, or destruction:
            </p>

            <div className={styles.cardGrid}>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Encryption</div>
                <h3 className={styles.cardTitle}>Data in Transit & At Rest</h3>
                <p className={styles.cardBody}>
                  All data transmitted between your device and our servers uses TLS 1.3 encryption.
                  Sensitive data at rest (documents, financial records) is encrypted using AES-256.
                </p>
              </div>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Access Control</div>
                <h3 className={styles.cardTitle}>Least-Privilege Access</h3>
                <p className={styles.cardBody}>
                  Internal access to personal data is role-based and strictly limited. Administrators
                  who access communication records are subject to audit logs capturing every access,
                  reason, and duration.
                </p>
              </div>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Authentication</div>
                <h3 className={styles.cardTitle}>MFA & Session Security</h3>
                <p className={styles.cardBody}>
                  Admin portal access requires TOTP multi-factor authentication. Refresh tokens
                  are stored as hashed values; sessions expire automatically after inactivity.
                </p>
              </div>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Auditing</div>
                <h3 className={styles.cardTitle}>Continuous Monitoring</h3>
                <p className={styles.cardBody}>
                  All significant actions on the platform — user bans, driver approvals, withdrawals,
                  data access — generate immutable audit logs reviewed by our security team.
                </p>
              </div>
            </div>

            <p className={styles.prose}>
              No method of electronic transmission or storage is 100% secure. If you believe your
              account has been compromised, contact us immediately at{' '}
              <a href="mailto:security@konnectdrive.com">security@konnectdrive.com</a>.
            </p>
          </div>
        </section>

        {/* 11 — Breach Notification */}
        <section id="section-11" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>11 / Breach Response</span>
            <h2 className={styles.sectionTitle}>Breach Notification</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §40</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />GAID 2025 §15</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              In the event of a personal data breach that poses a risk to your rights and freedoms,
              we will take the following mandatory steps:
            </p>
            <ul className={styles.inlineList}>
              <li>
                <strong>Notify the NDPC</strong> within <strong>72 hours</strong> of becoming aware of a breach,
                in accordance with Section 40 of the NDPA 2023 and the GAID 2025 directive
              </li>
              <li>
                Notify affected data subjects <strong>without undue delay</strong> where the breach is likely
                to result in a high risk to their rights — including the nature of the breach, categories of
                data affected, and steps taken to mitigate harm
              </li>
              <li>
                Document all breaches in our internal Breach Register, regardless of whether notification
                to the NDPC is required
              </li>
            </ul>
          </div>
        </section>

        {/* 12 — Cookies */}
        <section id="section-12" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>12 / Cookies</span>
            <h2 className={styles.sectionTitle}>Cookies & Device Data</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              This marketing website uses only <strong>essential cookies</strong> required for
              navigation and form functionality. We do not use tracking or advertising cookies.
            </p>
            <p className={styles.prose}>
              The mobile application does not use browser cookies. It stores a secure, hashed
              authentication token on your device (in encrypted local storage), which expires
              automatically. Device fingerprints used for trusted-device recognition are
              one-way hashed and do not contain personally identifiable information.
            </p>
          </div>
        </section>

        {/* 13 — Contact & DPO */}
        <section id="section-13" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>13 / Contact</span>
            <h2 className={styles.sectionTitle}>Contact & DPO</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023 §32</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              For all privacy-related requests, questions, or complaints, you may reach our Data
              Protection Officer directly. We are also registered with the Nigeria Data Protection
              Commission as a Data Controller of Major Importance (DCPMI).
            </p>

            <div className={styles.contactBlock}>
              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>Data Protection Officer</p>
                <p className={styles.contactValue}>DPO — KonnectDrive Technologies Ltd</p>
                <p className={styles.contactSub}>
                  <a href="mailto:privacy@konnectdrive.com">privacy@konnectdrive.com</a><br />
                  Response within 30 days of verified request
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>Registered Office</p>
                <p className={styles.contactValue}>KonnectDrive Technologies Ltd</p>
                <p className={styles.contactSub}>
                  [RC: XXXXXXX]<br />
                  Lagos State, Federal Republic of Nigeria
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>General Support</p>
                <p className={styles.contactValue}>Customer Operations</p>
                <p className={styles.contactSub}>
                  <a href="mailto:hello@konnectdrive.com">hello@konnectdrive.com</a><br />
                  Mon – Sat, 8 AM – 8 PM WAT
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>Regulatory Body</p>
                <p className={styles.contactValue}>Nigeria Data Protection Commission</p>
                <p className={styles.contactSub}>
                  <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">ndpc.gov.ng</a><br />
                  For escalated complaints after internal resolution
                </p>
              </div>
            </div>

            <p className={styles.prose}>
              This policy was last updated on <strong>{EFFECTIVE_DATE}</strong> ({VERSION}).
              We will notify registered users of any material changes via push notification and
              email at least <strong>14 days</strong> before the changes take effect.
            </p>
          </div>
        </section>

      </main>

    </div>
  );
}
