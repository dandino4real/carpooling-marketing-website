import React from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { LogoIcon } from '../components/LogoIcon';
import { Button } from '../components/Button';





export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section (H2 Split Diptych) */}
      <section className="dark-theme" style={{ backgroundColor: 'var(--color-bg)', width: '100%', position: 'relative', zIndex: 2 }}>
        <div className={styles.heroSplit}>

          {/* Left Column: Content */}
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              The New<br />
              <span >Standard</span><br />
              For Mobility<span className={styles.heroTitleHighlight}>.</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Move smarter across Nigeria with KonnectDrive. Book verified trips 
              instantly, or turn your empty seats into earnings as a driver.
            </p>

            <div className={styles.heroActions}>
              <Button href="/register?role=passenger" variant="primary">
                Register as Rider
              </Button>
              <Button href="/register?role=driver" variant="ghost">
                Register as Driver
              </Button>
            </div>

            <div className={styles.heroLinksRow}>
              <span>Get the App:</span>
              <Link href="/download?os=ios" className={styles.heroTextLink}>App Store</Link>
              <Link href="/download?os=android" className={styles.heroTextLink}>Google Play</Link>
            </div>
          </div>

          {/* Right Column: Tier A CSS Art */}
          <div className={styles.heroArt}>
            <div className={styles.nodeNetwork} aria-hidden="true">
              {/* Nodes */}
              <div className={`${styles.nodeDot} ${styles.n1}`}></div>
              <div className={`${styles.nodeDotPrimary} ${styles.n2}`}></div>
              <div className={`${styles.nodeDot} ${styles.n3}`}></div>
              <div className={`${styles.nodeDot} ${styles.n4}`}></div>
              <div className={`${styles.nodeDot} ${styles.n5}`}></div>
              <div className={`${styles.nodeDot} ${styles.n6}`}></div>

              {/* Connecting Lines */}
              <div className={`${styles.nodeLine} ${styles.l1}`}></div>
              <div className={`${styles.nodeLine} ${styles.l2}`}></div>
              <div className={`${styles.nodeLine} ${styles.l3}`}></div>
              <div className={`${styles.nodeLine} ${styles.l4}`}></div>
              <div className={`${styles.nodeLine} ${styles.l5}`}></div>
            </div>
          </div>
        </div>
      </section>

      {/* For Riders Section (F1 Bento Grid) */}
      <section id="riders" className={`${styles.bentoSection} dark-theme`}>
        <div className={styles.bentoContainer}>
          <div className={styles.bento}>

            {/* Hero Tile (span-2x2) */}
            <article className={`${styles.bentoCell} ${styles.span2x2} ${styles.bentoHeroTile}`}>
              <h2 className={styles.bentoTitleHero}>
                Travel For <span style={{ color: 'var(--color-neon)' }}>Less.</span>
              </h2>
              <p className={styles.bentoDescHero}>
                Carpool with verified drivers and split the cost. Comfortable, direct trips across Nigeria without the charter price tag.
              </p>
              <div style={{ marginTop: 'var(--space-6)' }}>
                <Button href="/register?role=passenger" variant="primary">
                  Register as Rider
                </Button>
              </div>
            </article>

            {/* Feature 1 (span-2x1) */}
            <article className={`${styles.bentoCell} ${styles.span2x1}`}>
              <div className={styles.bentoNum} aria-hidden="true">01/</div>
              <h3 className={styles.bentoTitle}>Split Fuel Costs</h3>
              <p className={styles.bentoDesc}>
                Share your ride with verified travelers heading the same way and pay only for your seat instead of the full trip.
              </p>
            </article>

            {/* Feature 2 (span-1x1) */}
            <article className={`${styles.bentoCell} ${styles.span1x1}`}>
              <div className={styles.bentoNum} aria-hidden="true">02/</div>
              <h3 className={styles.bentoTitle}>No Hidden Fees</h3>
              <p className={styles.bentoDesc}>
                The price you see before booking is the price you pay. No surprise charges.
              </p>
            </article>

            {/* Feature 3 (span-1x1) */}
            <article className={`${styles.bentoCell} ${styles.span1x1}`}>
              <div className={styles.bentoNum} aria-hidden="true">03/</div>
              <h3 className={styles.bentoTitle}>Cheaper Than Charter</h3>
              <p className={styles.bentoDesc}>
                Get private-car comfort at a fraction of the cost.
              </p>
            </article>

            {/* Image Tile (span-2x1) */}
            <article className={`${styles.bentoCell} ${styles.span2x1} ${styles.bentoImage}`}>
            </article>

            {/* Feature 4 (span-2x1) */}
            <article className={`${styles.bentoCell} ${styles.span2x1}`}>
              <div className={styles.bentoNum} aria-hidden="true">04/</div>
              <h3 className={styles.bentoTitle}>Price Match Control</h3>
              <p className={styles.bentoDesc}>
                Compare available drivers, pick the fare that fits your budget, and pay securely in-app.
              </p>
            </article>

          </div>
        </div>
      </section>


      {/* Process Section */}
      <section id="process" className={`${styles.processSection} dark-theme`}>
        <div className="container">
          <div className={styles.processSplit}>

            {/* Left: Sticky Title */}
            <div className={styles.processTitleColumn}>
              <div className={styles.processTitleSticky}>
                <h2 className={styles.processTitle}>
                  Three Steps.<br />No&nbsp;Surprises.
                </h2>
              </div>
            </div>

            {/* Right: Step Sequence */}
            <div className={styles.processStepsColumn}>
              <ol className={styles.stepSequence}>

                <li className={styles.stepItem}>
                  <span className={styles.stepStage} aria-hidden="true">1.0</span>
                  <h3 className={styles.stepTitle}>Search Your Route</h3>
                  <p className={styles.stepDesc}>
                    Enter origin and destination. We display verified trips, transparent prices, and seat availability instantly.
                  </p>
                </li>

                <li className={styles.stepItem}>
                  <span className={styles.stepStage} aria-hidden="true">2.0</span>
                  <h3 className={styles.stepTitle}>Pick Your Driver</h3>
                  <p className={styles.stepDesc}>
                    Compare ratings, vehicle details, and pickup points. Every driver is verified before they earn a single naira.
                  </p>
                </li>

                <li className={styles.stepItem}>
                  <span className={styles.stepStage} aria-hidden="true">3.0</span>
                  <h3 className={styles.stepTitle}>Travel With Backup</h3>
                  <p className={styles.stepDesc}>
                    Live tracking, in-app contact, and 24/7 SOS. Your trip is monitored from departure to arrival.
                  </p>
                </li>

              </ol>
            </div>

          </div>
        </div>
      </section>

      {/* Safety Protocol Section (H6 Photographic Fold) */}
      <section id="safety" className={`${styles.safetyPhotoFold} dark-theme`}>

        {/* Full Bleed Image */}
        <img src="/highway.jpg" alt="Dark atmospheric highway" className={styles.safetyBleed} />

        {/* Dark Gradient Overlay */}
        <div className={styles.safetyOverlay}></div>

        {/* Floating Top Content */}
        <div className={styles.safetyContentTop}>
          <h2 className={styles.safetyTitle}>
            Your Safety Is Not An  <br />
            <span className={styles.strikethrough}> Option</span>. It&apos;s The Core.
          </h2>
        </div>

        {/* Bottom Floating Stat Strip */}
        <div className={styles.safetyStripContainer}>
          <div className={styles.safetyStrip}>

            <div className={styles.safetyItem}>
              <div className={styles.safetyNumber}>01/</div>
              <div className={styles.safetyItemText}>
                <h3>Biometric Verification</h3>
                <p>Every driver undergoes mandatory facial and document verification via government-linked databases before their first trip.</p>
              </div>
            </div>

            <div className={styles.safetyItem}>
              <div className={styles.safetyNumber}>02/</div>
              <div className={styles.safetyItemText}>
                <h3>24/7 KonnectDrive SOS</h3>
                <p>One-tap emergency response. Our command center monitors active trips in real-time to ensure rapid intervention when needed.</p>
              </div>
            </div>

            <div className={styles.safetyItem}>
              <div className={styles.safetyNumber}>03/</div>
              <div className={styles.safetyItemText}>
                <h3>Live Location Sharing</h3>
                <p>Share your live trip status with friends or relatives with a single tap.</p>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* Social Proof Section (Editorial Grid) */}
      <section className={`${styles.trustedSection} dark-theme`}>
        <div className="container">
          <div className={styles.trustedHeader}>
            <h2 className={styles.trustedTitle}>Trusted In Transit</h2>
            <div className={styles.trustedMeta}>VERIFIED_REVIEWS • —</div>
          </div>

          <div className={styles.editorialQuoteGrid}>
            <div className={styles.editorialQuoteCard}>
              <blockquote className={styles.editorialQuoteText}>
                “Reliable. The SOS button gave my mom peace of mind on my Lagos → Abuja run.”
              </blockquote>
              <div className={styles.editorialAttribution}>
                <span className={styles.authorName}>TUNDE A.</span>
                <span className={styles.authorDivider}> - </span>
                <span className={styles.authorRole}>FREQUENT RIDER</span>
              </div>
            </div>

            <div className={styles.editorialQuoteCard}>
              <blockquote className={styles.editorialQuoteText}>
                “I drive Ibadan → Lagos twice a week. Verified riders, instant payouts.”
              </blockquote>
              <div className={styles.editorialAttribution}>
                <span className={styles.authorName}>NGOZI E.</span>
                <span className={styles.authorDivider}> - </span>
                <span className={styles.authorRole}>DRIVER</span>
              </div>
            </div>

            <div className={styles.editorialQuoteCard}>
              <blockquote className={styles.editorialQuoteText}>
                “Cheaper than a bus, safer than I expected. New default for me.”
              </blockquote>
              <div className={styles.editorialAttribution}>
                <span className={styles.authorName}>CHUKA O.</span>
                <span className={styles.authorDivider}> - </span>
                <span className={styles.authorRole}>VERIFIED RIDER</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Drivers Section (H2 Split Diptych) */}
      <section id="drivers" className={styles.forDriversSection}>
        <div className={`container ${styles.forDriversGrid}`}>

          <div className={styles.forDriversContent}>
            <h2 className={styles.forDriversTitle}>
              Turn Your Empty Seats Into <br />
              <span className={styles.textAccentUnderline}>Earnings.</span>
            </h2>
            <p className={styles.forDriversDesc}>
              Join Nigeria&apos;s most trusted network of inter-city drivers. Flexible schedules, daily payouts, and total control over your fares and route.
            </p>
          </div>

          <div className={`${styles.forDriversActionCard} dark-theme`}>
            <div className={styles.cardEyebrow}>START DRIVING</div>

            <Button href="/register?role=driver" variant="primary" style={{ marginBottom: 'var(--space-8)' }}>
              Register As Driver
            </Button>

            <div className={styles.docReqsList}>
              <div className={styles.docReqItem}>NIN Verification</div>
              <div className={styles.docReqItem}>Valid Driver&apos;s License</div>
              <div className={styles.docReqItem}>Vehicle Registration</div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section (F1 Bento Grid) */}
      <section id="faq" className={`${styles.faqBentoSection} dark-theme`}>
        <div className="container">
          <header className={styles.faqBentoHeader}>
            <h2 className={styles.faqBentoTitle}>Frequently Asked<span style={{ color: 'var(--color-neon)' }}>.</span></h2>
          </header>

          <div className={styles.faqBentoGrid}>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan1x2}`}>
              <h3 className={styles.faqBentoQuestion}>How Does Konnect<span className={styles.heroTitleHighlight}>Drive </span> Verify Drivers?</h3>
              <p className={styles.faqBentoAnswer}>
                Safety is our core foundation. Every driver undergoes mandatory NIN, driver&apos;s license, and vehicle registration verification via government-linked databases before their first trip. We leave nothing to chance.
              </p>
            </div>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan2x1}`}>
              <h3 className={styles.faqBentoQuestion}>What Happens If I Have An Emergency?</h3>
              <p className={styles.faqBentoAnswer}>
                Our app features a one-tap SOS button connected directly to our 24/7 command center for rapid intervention. Your live location is securely tracked on every ride.
              </p>
            </div>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan1x1}`}>
              <h3 className={styles.faqBentoQuestion}>Available Across Nigeria?</h3>
              <p className={styles.faqBentoAnswer}>
                Yes. We support major intra-city and inter-city routes across the country.
              </p>
            </div>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan1x1}`}>
              <h3 className={styles.faqBentoQuestion}>How Do Payments Work?</h3>
              <p className={styles.faqBentoAnswer}>
                Payments are securely processed in-app. Drivers receive direct daily payouts.
              </p>
            </div>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan2x1}`}>
              <h3 className={styles.faqBentoQuestion}>Can I Cancel A Booking?</h3>
              <p className={styles.faqBentoAnswer}>
                Yes. If you cancel within the required timeframe, you will be refunded. If a driver cancels, you are refunded immediately without penalty.
              </p>
            </div>

            <div className={`${styles.faqBentoCell} ${styles.faqSpan1x1} ${styles.faqCtaCell}`}>
              <div className={styles.faqCtaText}>Still have questions?</div>
              <Button href="/faq" variant="outline">
                View All FAQs
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Mobile App Showcase Section Moved to Line 179 */}

      {/* Registration & Download CTA (FT5 Statement) */}
      <section className={`${styles.ctaStatementSection} dark-theme`}>
        <h2 className={styles.ctaStatementLine}>
          Ready To Travel Smarter.
        </h2>

        <div className={styles.ctaStatementMeta}>
          <Button href="/register" variant="primary" style={{ marginBottom: 0 }}>
            Create Free Account
          </Button>

          <div className={styles.ctaStatementLinks}>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>Get The App:</span>
            <Link href="/download?os=ios" className={styles.ctaStoreLink}>App Store</Link>
            <span style={{ color: 'rgba(255, 255, 255, 0.15)' }}>/</span>
            <Link href="/download?os=android" className={styles.ctaStoreLink}>Google Play</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
