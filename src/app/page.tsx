import { Input } from '../components/Input';
import { RouteCard } from '../components/RouteCard';
import { MapPreview } from '../components/MapPreview';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Your Ride, Your Rules.</h1>
            <p className={styles.heroSubtitle}>
              Fast, safe, and affordable carpooling across Nigeria. Join thousands of verified drivers and passengers.
            </p>
            
            {/* Quick Search Widget inside Hero */}
            <div className={styles.searchWidget}>
              <div className={styles.searchInputs}>
                <Input placeholder="Leaving from..." />
                <Input placeholder="Going to..." />
                <Input type="date" />
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--space-2)' }}>Search Rides</button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container mt-4 mb-4">
        <h2 className={styles.sectionTitle}>How RideShare Works</h2>
        <div className={styles.stepsGrid}>
          <div className={styles.stepCard}>
            <div className={styles.stepIcon}>1</div>
            <h3>Search for a ride</h3>
            <p className="text-subtle">Enter your destination and find drivers going your way.</p>
          </div>
          <div className={styles.stepCard}>
            <div className={styles.stepIcon}>2</div>
            <h3>Book instantly</h3>
            <p className="text-subtle">Choose from verified drivers and reserve your seat securely.</p>
          </div>
          <div className={styles.stepCard}>
            <div className={styles.stepIcon}>3</div>
            <h3>Travel safely</h3>
            <p className="text-subtle">Enjoy the journey with our tracked trips and SOS features.</p>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className={styles.graySection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Popular Routes</h2>
          <div className={styles.routesGrid}>
            <RouteCard 
              origin="Lagos (Mainland)" 
              destination="Abuja (Central)" 
              price="₦15,000" 
              driverName="Kunle A." 
              driverRating={4.8} 
              seatsAvailable={2} 
            />
            <RouteCard 
              origin="Port Harcourt" 
              destination="Enugu" 
              price="₦8,500" 
              driverName="Emeka O." 
              driverRating={4.9} 
              seatsAvailable={1} 
            />
            <RouteCard 
              origin="Ibadan" 
              destination="Lagos (Island)" 
              price="₦4,000" 
              driverName="Sarah M." 
              driverRating={5.0} 
              seatsAvailable={3} 
            />
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="container mt-4 mb-4">
        <div className={styles.trustSection}>
          <div className={styles.trustContent}>
            <h2 className={styles.sectionTitle}>Safety First, Always.</h2>
            <ul className={styles.trustList}>
              <li>✓ Government ID verification for all drivers</li>
              <li>✓ Live trip tracking with shareable links</li>
              <li>✓ 24/7 in-app emergency SOS button</li>
              <li>✓ Strict community rating system</li>
            </ul>
            <a href="/drive" className="btn btn-accent mt-4">Become a Verified Driver</a>
          </div>
          <div className={styles.trustVisual}>
            <MapPreview />
          </div>
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className={styles.ctaSection}>
        <div className="container text-center">
          <h2>Ready to hit the road?</h2>
          <p style={{ marginBlock: 'var(--space-2)' }}>Join the smartest mobility network in Nigeria today.</p>
          <a href="/find-ride" className="btn btn-secondary" style={{ padding: 'var(--space-2) var(--space-6)', fontSize: 'var(--text-lg)', color: 'var(--color-primary)', border: 'none' }}>Find a Ride Now</a>
        </div>
      </section>
    </div>
  );
}
