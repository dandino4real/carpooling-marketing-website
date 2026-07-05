import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LogoIcon } from '../../../components/LogoIcon';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Terms of Service | KonnectDrive',
  description:
    'Read the KonnectDrive Terms of Service — your rights and obligations as a driver or passenger, governing law, and platform rules under Nigerian law.',
};

const EFFECTIVE_DATE = '1 June 2026';
const VERSION = 'v2.0';

export default function TermsPage() {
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
          Terms of<br />
          <span>Service.</span>
        </h1>

        <p className={styles.heroSub}>
          These Terms govern your access to and use of the KonnectDrive Platform.
          Please read them carefully before registering. By creating an account, you agree
          to be legally bound by these Terms under the laws of the Federal Republic of Nigeria.
        </p>

        <Link href="/legal/privacy" className={styles.crossLink}>
          Read our Privacy Policy
        </Link>
      </section>

      {/* ── Table of Contents ── */}
      <nav className={styles.tocWrapper} aria-label="Terms of Service sections">
        <p className={styles.tocEyebrow}>Contents</p>
        <div className={styles.tocGrid}>
          {[
            ['01', 'Acceptance of Terms'],
            ['02', 'Eligibility'],
            ['03', 'Account Registration'],
            ['04', 'Driver Requirements'],
            ['05', 'Passenger Obligations'],
            ['06', 'Prohibited Conduct'],
            ['07', 'Pricing & Payments'],
            ['08', 'Cancellation & Refunds'],
            ['09', 'Safety & Emergency Protocol'],
            ['10', 'Dispute Resolution'],
            ['11', 'Intellectual Property'],
            ['12', 'Disclaimers & Liability'],
            ['13', 'Indemnification'],
            ['14', 'Governing Law'],
            ['15', 'Amendments'],
            ['16', 'Contact Us'],
          ].map(([num, label]) => (
            <a
              key={num}
              href={`#term-${num}`}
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

        {/* 01 — Acceptance */}
        <section id="term-01" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>01 / Acceptance</span>
            <h2 className={styles.sectionTitle}>Acceptance of Terms</h2>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              By creating a KonnectDrive account or using any part of the Platform, you enter
              into a legally binding agreement with KonnectDrive Technologies Ltd.
            </div>
            <p className={styles.prose}>
              These Terms of Service (&quot;Terms&quot;), together with our{' '}
              <Link href="/legal/privacy">Privacy Policy</Link>, constitute the entire legal agreement
              between you (&quot;User&quot;) and <strong>KonnectDrive Technologies Ltd</strong> (RC: [XXXXXXX]),
              a company incorporated in Nigeria (&quot;KonnectDrive&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;).
            </p>
            <p className={styles.prose}>
              The Platform includes the KonnectDrive mobile application (iOS and Android), this
              website, the driver registration portal, and all associated services. Your use of the
              Platform constitutes your acceptance of these Terms. If you do not agree, you must
              not register or continue using the Platform.
            </p>
            <p className={styles.prose}>
              We reserve the right to modify these Terms at any time. Material changes will be
              communicated via push notification and email at least <strong>14 days</strong> in advance.
              Continued use of the Platform after the effective date constitutes acceptance.
            </p>
          </div>
        </section>

        {/* 02 — Eligibility */}
        <section id="term-02" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>02 / Eligibility</span>
            <h2 className={styles.sectionTitle}>Eligibility</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />Child Rights Act 2003</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FCCPA 2018 §114</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              To register and use the KonnectDrive Platform, you must meet <strong>all</strong> of the
              following requirements at the time of registration and on an ongoing basis:
            </p>
            <ul className={styles.inlineList}>
              <li>You must be at least <strong>18 years of age</strong></li>
              <li>You must be a legal resident of or visitor to the Federal Republic of Nigeria</li>
              <li>You must have the legal capacity to enter into a binding contract under Nigerian law</li>
              <li>You must not have been previously suspended or permanently banned from the Platform</li>
              <li>You must provide accurate, current, and complete information during registration</li>
              <li>You must not be subject to any court order or governmental directive prohibiting your use of a platform of this type</li>
            </ul>
            <p className={styles.prose}>
              We reserve the right to verify eligibility at any time and to suspend or terminate
              accounts that do not meet these requirements. Any account found to be operated by
              a person under 18 will be immediately suspended and all data deleted.
            </p>
          </div>
        </section>

        {/* 03 — Account Registration */}
        <section id="term-03" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>03 / Account</span>
            <h2 className={styles.sectionTitle}>Account Registration</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              When you register, you agree to provide truthful and accurate information including
              your full legal name, valid email address or phone number, date of birth, and state
              of residence. You are solely responsible for all activity that occurs under your account.
            </p>

            <h3 className={styles.subHead}>Account Security</h3>
            <ul className={styles.inlineList}>
              <li>You must maintain the confidentiality of your password and not share your credentials with any third party</li>
              <li>You must notify us immediately at <a href="mailto:security@konnectdrive.com">security@konnectdrive.com</a> if you suspect unauthorised access to your account</li>
              <li>We will never ask for your password via email, SMS, or phone call</li>
              <li>Accounts are personal and non-transferable — you may not sell, transfer, or allow others to use your account</li>
            </ul>

            <h3 className={styles.subHead}>One Account Per Person</h3>
            <p className={styles.prose}>
              Each user is permitted to maintain only one active account. Creating multiple accounts
              to circumvent bans, earn multiple referral bonuses, or manipulate the rating system
              is strictly prohibited and may result in permanent suspension of all associated accounts.
            </p>
          </div>
        </section>

        {/* 04 — Driver Requirements */}
        <section id="term-04" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>04 / Drivers</span>
            <h2 className={styles.sectionTitle}>Driver Requirements</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FRSC Act 2007</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NRTR 2012</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NIMC Act 2007</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />Lagos E-Hailing Guidelines 2023</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              Every driver on KonnectDrive undergoes mandatory, government-linked verification
              before their first trip. There are no exceptions.
            </div>

            <h3 className={styles.subHead}>Mandatory Identity Verification</h3>
            <ul className={styles.inlineList}>
              <li>
                <strong>National Identification Number (NIN)</strong> — verified via the NIMC NINAuth API in
                real time. Your NIN must match your submitted identity documents
              </li>
              <li>
                <strong>Valid Nigerian Driver&apos;s Licence</strong> — issued by the Federal Road Safety Corps (FRSC).
                Expired licences will not be accepted. You must renew and resubmit upon expiry
              </li>
              <li>
                <strong>Biometric Liveness Selfie</strong> — a real-time facial capture compared against your
                NIN photograph to confirm you are the registered document holder
              </li>
            </ul>

            <h3 className={styles.subHead}>Vehicle Requirements (FRSC / NRTR 2012)</h3>
            <ul className={styles.inlineList}>
              <li>Valid vehicle registration certificate issued by the relevant state Motor Licensing Authority</li>
              <li>Current and valid third-party motor insurance certificate covering commercial/hire use</li>
              <li>Proof of vehicle ownership (vehicle purchase document or authorisation letter from registered owner)</li>
              <li>Vehicle must be roadworthy and in safe operating condition at all times</li>
              <li>Vehicle must seat a minimum of 4 passengers (excluding the driver); maximum 6 passengers</li>
              <li>Air conditioning must be functional for all inter-state trips</li>
            </ul>

            <h3 className={styles.subHead}>Ongoing Driver Obligations</h3>
            <ul className={styles.inlineList}>
              <li>Maintain all documents in valid, unexpired status and notify us within 48 hours of any document expiry, suspension, or revocation</li>
              <li>Comply with the National Road Traffic Regulations 2012 at all times while operating on the Platform</li>
              <li>Never drive under the influence of alcohol, narcotics, or any substance that impairs ability</li>
              <li>Adhere to Lagos State Guidelines for Online Hailing Business Operation (2023 amendment) when operating in Lagos State</li>
              <li>Provide only the vehicle registered on your KonnectDrive profile for platform trips</li>
              <li>Carry only the number of passengers that matches confirmed bookings — no pickup of unregistered passengers</li>
              <li>Report any road traffic incident, accident, or criminal event involving a platform trip to us within 2 hours</li>
            </ul>

            <h3 className={styles.subHead}>Driver Status & Earnings</h3>
            <p className={styles.prose}>
              Driver accounts may hold one of the following statuses: <strong>Draft</strong> (application incomplete),
              <strong> Submitted</strong> (under admin review), <strong>Approved</strong> (active, eligible to create trips),
              <strong> Rejected</strong> (application did not meet requirements — reapplication permitted after 30 days),
              or <strong>Suspended</strong> (pending investigation). Earnings accumulate in your in-app wallet and are
              available for payout upon trip completion, subject to the payout policy below.
            </p>
          </div>
        </section>

        {/* 05 — Passenger Obligations */}
        <section id="term-05" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>05 / Passengers</span>
            <h2 className={styles.sectionTitle}>Passenger Obligations</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              As a passenger on the KonnectDrive Platform, you agree to the following obligations:
            </p>
            <ul className={styles.inlineList}>
              <li>Be present at the confirmed pickup point at least <strong>5 minutes</strong> before the scheduled departure time</li>
              <li>Provide your accurate pickup and drop-off points at the time of booking; do not request deviation from the posted route</li>
              <li>Treat the driver, their vehicle, and co-passengers with respect at all times</li>
              <li>Book only the number of seats that correspond to the number of people travelling</li>
              <li>Comply with any reasonable safety instructions given by the driver</li>
              <li>Wear a seatbelt at all times during the trip, as required by the NRTR 2012</li>
              <li>Not bring any prohibited items into the vehicle, including narcotics, firearms, or excessively large luggage not disclosed at booking</li>
              <li>Pay for your booking exclusively through the in-app wallet — cash payments are not permitted and constitute a breach of these Terms</li>
            </ul>
          </div>
        </section>

        {/* 06 — Prohibited Conduct */}
        <section id="term-06" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>06 / Conduct</span>
            <h2 className={styles.sectionTitle}>Prohibited Conduct</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FCCPA 2018</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NDPA 2023</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />Cybercrimes Act 2015</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              The following conduct is strictly prohibited on the Platform and may result in
              immediate account suspension, permanent ban, and/or referral to law enforcement:
            </p>

            <div className={styles.rightsList}>
              {[
                {
                  title: 'Off-Platform Payments',
                  desc: 'Soliciting or accepting cash or any form of payment outside the in-app wallet. This circumvents the platform\'s consumer protection and dispute resolution mechanisms.',
                },
                {
                  title: 'Identity Fraud',
                  desc: 'Impersonating another person, submitting forged documents, operating a vehicle other than the one registered, or creating accounts under false identities.',
                },
                {
                  title: 'Harassment & Abuse',
                  desc: 'Sexual harassment, verbal or physical abuse, threats, intimidation, or discriminatory conduct targeting any user based on ethnicity, religion, gender, or disability.',
                },
                {
                  title: 'Rating Manipulation',
                  desc: 'Coercing, bribing, or threatening other users in connection with ratings or reviews; creating fake accounts to inflate your own rating.',
                },
                {
                  title: 'Unauthorised Data Use',
                  desc: 'Scraping, harvesting, or copying any data from the Platform; using contact details obtained through the Platform to solicit users for services outside KonnectDrive.',
                },
                {
                  title: 'Fraud & Financial Crimes',
                  desc: 'Submitting false trip records, exploiting refund or wallet top-up mechanisms, money laundering, or any other fraudulent activity in connection with the Platform.',
                },
                {
                  title: 'Unsafe Driving',
                  desc: 'Driving under the influence of alcohol or substances, reckless driving, using a handheld mobile phone while driving, or operating an unroadworthy vehicle.',
                },
                {
                  title: 'Platform Interference',
                  desc: 'Attempting to hack, reverse-engineer, decompile, or otherwise interfere with the Platform\'s technical infrastructure, in violation of the Cybercrimes (Prohibition) Act 2015.',
                },
              ].map(({ title, desc }, i) => (
                <div key={i} className={styles.rightItem}>
                  <span className={styles.rightNum}>{String(i + 1).padStart(2, '0')}/</span>
                  <div className={styles.rightContent}>
                    <p className={styles.rightTitle}>{title}</p>
                    <p className={styles.rightDesc}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — Pricing & Payments */}
        <section id="term-07" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>07 / Payments</span>
            <h2 className={styles.sectionTitle}>Pricing, Payments & Wallet</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FCCPA 2018 §131</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />CBN Payment Systems Vision</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <h3 className={styles.subHead}>Fare Structure</h3>
            <p className={styles.prose}>
              Trip fares are set by drivers in Naira (NGN) per seat. The fare displayed before
              booking is the fare you pay — there are no hidden service charges added to passengers
              post-booking. Fares are calculated based on route distance, trip type (intra-state
              or inter-state), and seat selection.
            </p>

            <h3 className={styles.subHead}>In-App Wallet</h3>
            <p className={styles.prose}>
              All payments on the Platform are processed through your KonnectDrive in-app wallet.
              You may top up your wallet using bank transfers or supported payment channels. Your
              wallet balance is maintained in Naira (NGN) and is not interest-bearing. We do not
              hold your wallet balance as a bank deposit; it is a prepaid service credit.
            </p>

            <h3 className={styles.subHead}>Driver Payouts</h3>
            <p className={styles.prose}>
              Upon completion of a trip and expiry of any applicable holding period (to allow for
              dispute windows), earnings are transferred to the driver&apos;s withdrawable balance.
              Drivers may request withdrawal to their registered Nigerian bank account at any time.
              Withdrawals are processed within <strong>1–3 business days</strong>. We reserve the right
              to withhold payment for trips under active dispute investigation.
            </p>

            <h3 className={styles.subHead}>Platform Fee</h3>
            <p className={styles.prose}>
              KonnectDrive charges a platform service fee on each completed trip. The applicable
              percentage is displayed transparently in your driver earnings summary before trip
              creation. This fee may be updated with 14 days&apos; advance notice.
            </p>

            <h3 className={styles.subHead}>Tax Obligations</h3>
            <p className={styles.prose}>
              Driver earnings on the Platform may constitute taxable income under Nigerian law.
              Each driver is solely responsible for reporting and remitting any applicable taxes to
              the Federal Inland Revenue Service (FIRS) or relevant State Internal Revenue Service.
              KonnectDrive does not withhold or remit income tax on behalf of drivers.
            </p>
          </div>
        </section>

        {/* 08 — Cancellation & Refunds */}
        <section id="term-08" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>08 / Cancellations</span>
            <h2 className={styles.sectionTitle}>Cancellation & Refund Policy</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FCCPA 2018 §§130–131</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.cardGrid}>
              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Passenger Cancellation</div>
                <h3 className={styles.cardTitle}>Cancelled by Passenger</h3>
                <p className={styles.cardBody}>
                  Full refund if cancelled <strong>more than 2 hours</strong> before departure.
                  50% refund if cancelled between <strong>30 minutes and 2 hours</strong> before departure.
                  No refund if cancelled <strong>less than 30 minutes</strong> before departure or after
                  the trip has started.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Driver Cancellation</div>
                <h3 className={styles.cardTitle}>Cancelled by Driver</h3>
                <p className={styles.cardBody}>
                  If a driver cancels a confirmed trip at any time, all confirmed passengers receive
                  a <strong>full, immediate refund</strong> to their wallet with no deduction. Repeated
                  cancellations by a driver may result in suspension of their account.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>Platform Cancellation</div>
                <h3 className={styles.cardTitle}>Safety-Triggered Cancellation</h3>
                <p className={styles.cardBody}>
                  KonnectDrive may cancel a trip at any time if there is a verified safety concern,
                  document fraud, or regulatory directive. Passengers will receive a full refund.
                  Affected drivers will be notified of the specific grounds for cancellation.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardEyebrow}>No-Show Policy</div>
                <h3 className={styles.cardTitle}>Passenger No-Show</h3>
                <p className={styles.cardBody}>
                  If a passenger fails to appear at the pickup point within <strong>10 minutes</strong> of
                  the scheduled departure time without cancelling, they forfeit the fare. The driver
                  may depart and the booking will be marked as a passenger no-show.
                </p>
              </div>
            </div>

            <p className={styles.prose}>
              Refunds are credited to your KonnectDrive wallet within <strong>24 hours</strong> of
              the eligible cancellation event. Withdrawal of refund credit to a bank account follows
              the standard payout timeline. These refund provisions are consistent with your rights
              under the Federal Competition and Consumer Protection Act 2018.
            </p>
          </div>
        </section>

        {/* 09 — Safety & Emergency */}
        <section id="term-09" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>09 / Safety</span>
            <h2 className={styles.sectionTitle}>Safety & Emergency Protocol</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FRSC Act 2007 §10</span>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />NRTR 2012</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              Your safety is not a feature — it is the foundation of everything we build.
            </div>

            <h3 className={styles.subHead}>SOS Emergency Alert</h3>
            <p className={styles.prose}>
              Every active trip comes with a one-tap SOS button in the app. When activated, it:
            </p>
            <ul className={styles.inlineList}>
              <li>Immediately alerts our 24/7 safety command centre with your real-time GPS location and trip details</li>
              <li>Notifies your pre-configured emergency contacts with your live location link</li>
              <li>Triggers an escalation protocol — our safety team will attempt to call you within 60 seconds</li>
              <li>Logs the alert and all subsequent actions for potential law enforcement referral</li>
            </ul>

            <h3 className={styles.subHead}>Live Trip Monitoring</h3>
            <p className={styles.prose}>
              All active trips are monitored in aggregate by our platform. If a trip deviates
              significantly from the posted route without an in-app explanation, our safety team
              may contact the driver and passenger. We do not share individual trip tracking data
              with third parties outside the safety context defined in our Privacy Policy.
            </p>

            <h3 className={styles.subHead}>Incident Reporting Obligations</h3>
            <p className={styles.prose}>
              All parties — drivers and passengers — are obliged to report any road traffic accident,
              security incident, or criminal event involving a KonnectDrive trip to us within 2 hours
              of the event at <a href="mailto:safety@konnectdrive.com">safety@konnectdrive.com</a> or via the
              in-app report feature. We may be required to share incident data with the FRSC, Nigerian
              Police Force, or other relevant authorities.
            </p>

            <h3 className={styles.subHead}>Emergency Contacts</h3>
            <p className={styles.prose}>
              We strongly encourage all users to configure at least one emergency contact in the
              app (Settings → Emergency Contacts). Emergency contact data is used exclusively for
              safety notifications and is never shared for marketing purposes.
            </p>
          </div>
        </section>

        {/* 10 — Dispute Resolution */}
        <section id="term-10" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>10 / Disputes</span>
            <h2 className={styles.sectionTitle}>Dispute Resolution</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />FCCPA 2018 §§167–171</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <h3 className={styles.subHead}>Between Drivers and Passengers</h3>
            <p className={styles.prose}>
              If a dispute arises between a driver and a passenger in connection with a trip
              (e.g., regarding a fare, conduct, property damage, or route), either party may
              file a formal dispute through the Platform within <strong>48 hours</strong> of the
              trip completion. Once filed, the following process applies:
            </p>
            <ul className={styles.inlineList}>
              <li>Both parties will be notified and given the opportunity to submit evidence and a written statement within 72 hours</li>
              <li>Our Trust &amp; Safety team will review all submissions, communication records, trip data, and ratings</li>
              <li>A decision will be communicated to both parties within <strong>7 business days</strong></li>
              <li>KonnectDrive&apos;s dispute resolution decision on platform-specific matters (refunds, account standing) is final and binding within the Platform</li>
            </ul>

            <h3 className={styles.subHead}>Against KonnectDrive</h3>
            <p className={styles.prose}>
              If you have a dispute with KonnectDrive Technologies Ltd, please first contact our
              support team at <a href="mailto:support@konnectdrive.com">support@konnectdrive.com</a>.
              If not resolved within 30 days, the dispute shall be submitted to arbitration
              under the Arbitration and Mediation Act 2023 (Nigeria), with the seat of
              arbitration in Lagos, Nigeria. Each party bears its own legal costs unless
              the arbitrator directs otherwise.
            </p>

            <h3 className={styles.subHead}>Consumer Protection</h3>
            <p className={styles.prose}>
              Nothing in these Terms limits your statutory rights as a consumer under the
              Federal Competition and Consumer Protection Act 2018. You retain the right to
              escalate complaints to the Federal Competition and Consumer Protection Commission
              (FCCPC) at <a href="https://fccpc.gov.ng" target="_blank" rel="noopener noreferrer">fccpc.gov.ng</a>.
            </p>
          </div>
        </section>

        {/* 11 — Intellectual Property */}
        <section id="term-11" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>11 / IP</span>
            <h2 className={styles.sectionTitle}>Intellectual Property</h2>
            <div className={styles.lawTagsRow}>
              <span className={styles.lawTag}><span className={styles.lawTagDot} />Copyright Act 2022 (Nigeria)</span>
            </div>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              The KonnectDrive Platform — including the brand name, logo, app design, source code,
              databases, algorithms, and all content — is owned by KonnectDrive Technologies Ltd and
              protected by the Nigerian Copyright Act 2022 and applicable intellectual property laws.
            </p>
            <p className={styles.prose}>
              You are granted a limited, non-exclusive, non-transferable, revocable licence to use
              the Platform solely for its intended personal, non-commercial purpose. You must not:
            </p>
            <ul className={styles.inlineList}>
              <li>Copy, reproduce, republish, or distribute any part of the Platform without written permission</li>
              <li>Create derivative works based on the Platform&apos;s design, code, or content</li>
              <li>Use the KonnectDrive name, logo, or branding in any commercial context without written authorisation</li>
              <li>Reverse-engineer or attempt to extract the source code of the mobile application</li>
            </ul>
            <p className={styles.prose}>
              User-generated content (e.g., profile photos, reviews, trip descriptions) remains
              your intellectual property. By submitting such content, you grant us a worldwide,
              royalty-free licence to use, display, and reproduce it solely to operate and improve
              the Platform.
            </p>
          </div>
        </section>

        {/* 12 — Disclaimers & Liability */}
        <section id="term-12" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>12 / Liability</span>
            <h2 className={styles.sectionTitle}>Disclaimers & Limitation of Liability</h2>
          </div>
          <div className={styles.sectionContent}>
            <h3 className={styles.subHead}>Platform as Marketplace</h3>
            <p className={styles.prose}>
              KonnectDrive is a technology platform that facilitates the connection between
              independent drivers and passengers. We are not a transportation company. Drivers
              are independent operators, not employees or agents of KonnectDrive Technologies Ltd.
              KonnectDrive does not operate, own, or control the vehicles used on the Platform.
            </p>

            <h3 className={styles.subHead}>Disclaimer of Warranties</h3>
            <p className={styles.prose}>
              The Platform is provided &quot;as is&quot; and &quot;as available.&quot; We do not warrant that the
              Platform will be uninterrupted, error-free, or free of viruses. We make no warranty
              regarding the quality, safety, fitness, or conduct of any driver or passenger discovered
              through the Platform beyond our stated verification processes.
            </p>

            <h3 className={styles.subHead}>Limitation of Liability</h3>
            <p className={styles.prose}>
              To the maximum extent permitted by Nigerian law, KonnectDrive Technologies Ltd shall
              not be liable for any indirect, incidental, special, or consequential damages arising
              from your use of the Platform, including but not limited to loss of profits, data
              loss, or bodily injury sustained during a trip. Our total liability to you for any
              direct claim shall not exceed the amount you paid to us in the 3 months preceding
              the event giving rise to the claim.
            </p>
            <p className={styles.prose}>
              Nothing in this clause limits liability for gross negligence, wilful misconduct,
              fraud, or death or personal injury caused by our direct actions.
            </p>
          </div>
        </section>

        {/* 13 — Indemnification */}
        <section id="term-13" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>13 / Indemnity</span>
            <h2 className={styles.sectionTitle}>Indemnification</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              You agree to defend, indemnify, and hold harmless KonnectDrive Technologies Ltd, its
              officers, directors, employees, and agents from and against any claims, damages,
              losses, liabilities, costs, and expenses (including reasonable legal fees) arising
              out of or in connection with:
            </p>
            <ul className={styles.inlineList}>
              <li>Your breach of these Terms or our policies</li>
              <li>Your violation of any applicable Nigerian law or regulation</li>
              <li>Your negligent or wilful misconduct during a trip</li>
              <li>Any third-party claim arising from content you submit to the Platform</li>
              <li>Your infringement of any intellectual property or privacy right of another person</li>
            </ul>
          </div>
        </section>

        {/* 14 — Governing Law */}
        <section id="term-14" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>14 / Governing Law</span>
            <h2 className={styles.sectionTitle}>Governing Law & Jurisdiction</h2>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.statement}>
              These Terms are governed exclusively by the laws of the Federal Republic of Nigeria.
            </div>
            <p className={styles.prose}>
              Any dispute arising from or relating to these Terms, the Privacy Policy, or your
              use of the Platform shall be governed by and construed in accordance with the laws
              of the Federal Republic of Nigeria — including but not limited to:
            </p>
            <ul className={styles.inlineList}>
              <li>Nigeria Data Protection Act 2023</li>
              <li>Federal Competition and Consumer Protection Act 2018</li>
              <li>FRSC (Establishment) Act 2007 and National Road Traffic Regulations 2012</li>
              <li>Cybercrimes (Prohibition, Prevention, etc.) Act 2015</li>
              <li>Arbitration and Mediation Act 2023</li>
              <li>Copyright Act 2022 (Nigeria)</li>
            </ul>
            <p className={styles.prose}>
              Subject to the arbitration clause in Section 10, you submit to the non-exclusive
              jurisdiction of the courts of Lagos State, Nigeria, for any proceedings not resolved
              through arbitration.
            </p>
          </div>
        </section>

        {/* 15 — Amendments */}
        <section id="term-15" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>15 / Changes</span>
            <h2 className={styles.sectionTitle}>Amendments & Notices</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              We may revise these Terms at any time. When changes are material, we will:
            </p>
            <ul className={styles.inlineList}>
              <li>Send a push notification to all active app users at least <strong>14 days</strong> before the new version takes effect</li>
              <li>Send an email to your registered address summarising the key changes</li>
              <li>Display a prominent in-app banner prompting acknowledgement</li>
              <li>Update the version number and effective date at the top of this page</li>
            </ul>
            <p className={styles.prose}>
              If you do not agree to the revised Terms, you must stop using the Platform before the
              effective date. Continued use constitutes acceptance of the updated Terms. You can
              always find the current version of these Terms at{' '}
              <Link href="/legal/terms">konnectdrive.com/legal/terms</Link>.
            </p>
            <p className={styles.prose}>
              For notices directed to KonnectDrive, please use the contact information in Section 16.
              We will send official notices to the email address registered on your account.
            </p>
          </div>
        </section>

        {/* 16 — Contact */}
        <section id="term-16" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>16 / Contact</span>
            <h2 className={styles.sectionTitle}>Contact Us</h2>
          </div>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>
              For questions, concerns, or notices relating to these Terms of Service, please
              contact our legal and operations team:
            </p>

            <div className={styles.contactBlock}>
              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>Legal & Compliance</p>
                <p className={styles.contactValue}>KonnectDrive Technologies Ltd</p>
                <p className={styles.contactSub}>
                  <a href="mailto:legal@konnectdrive.com">legal@konnectdrive.com</a><br />
                  [RC: XXXXXXX] · Lagos, Nigeria
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>General Support</p>
                <p className={styles.contactValue}>Customer Operations</p>
                <p className={styles.contactSub}>
                  <a href="mailto:support@konnectdrive.com">support@konnectdrive.com</a><br />
                  Mon – Sat, 8 AM – 8 PM WAT
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>Safety & Incidents</p>
                <p className={styles.contactValue}>Trust & Safety Team</p>
                <p className={styles.contactSub}>
                  <a href="mailto:safety@konnectdrive.com">safety@konnectdrive.com</a><br />
                  24 / 7 — all safety escalations
                </p>
              </div>

              <div className={styles.contactCard}>
                <p className={styles.contactLabel}>FCCPC — Consumer Rights</p>
                <p className={styles.contactValue}>Federal Competition & Consumer Protection Commission</p>
                <p className={styles.contactSub}>
                  <a href="https://fccpc.gov.ng" target="_blank" rel="noopener noreferrer">fccpc.gov.ng</a><br />
                  For unresolved consumer complaints
                </p>
              </div>
            </div>

            <p className={styles.prose}>
              These Terms of Service were last updated on <strong>{EFFECTIVE_DATE}</strong> ({VERSION}).
            </p>
          </div>
        </section>

      </main>

    </div>
  );
}
