import React from 'react';
import styles from './page.module.css';

// Mocked data for search preview
const MOCK_RIDES = [
  {
    id: 1,
    driver: 'Oluwaseun D.',
    avatar: 'O',
    rating: '4.9',
    departureTime: '06:30 AM',
    from: 'Lagos (Berger)',
    to: 'Abuja (Jabi)',
    price: '₦15,000',
    seatsAvailable: 3,
    car: 'Toyota Camry (2018)'
  },
  {
    id: 2,
    driver: 'Chinedu O.',
    avatar: 'C',
    rating: '4.8',
    departureTime: '08:00 AM',
    from: 'Lagos (Oshodi)',
    to: 'Abuja (Nyanya)',
    price: '₦14,500',
    seatsAvailable: 2,
    car: 'Honda Accord'
  },
  {
    id: 3,
    driver: 'Aisha M.',
    avatar: 'A',
    rating: '5.0',
    departureTime: '10:00 AM',
    from: 'Lagos (VI)',
    to: 'Abuja (Central)',
    price: '₦16,000',
    seatsAvailable: 1,
    car: 'Lexus RX350'
  }
];

export default function SearchPage({ searchParams }: { searchParams: { from?: string, to?: string, date?: string } }) {
  const from = searchParams.from || 'Lagos';
  const to = searchParams.to || 'Abuja';
  const date = searchParams.date || new Date().toISOString().split('T')[0];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.searchSummary}>
            <div className={styles.routeHeader}>
              <h1>{from} <span className={styles.arrow}>→</span> {to}</h1>
              <p className={styles.date}>{new Date(date).toDateString()}</p>
            </div>
            <a href="/" className="btn btn-ghost" style={{ padding: '0.5rem 1rem' }}>Modify Search</a>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingBlock: 'var(--space-8)' }}>
        <div className={styles.resultsHeader}>
          <h2>{MOCK_RIDES.length} rides available</h2>
          <p className="text-subtle">Register to view driver contact details and book your seat.</p>
        </div>

        <div className={styles.ridesList}>
          {MOCK_RIDES.map(ride => (
            <div key={ride.id} className={styles.rideCard}>
              <div className={styles.rideTop}>
                <div className={styles.driverInfo}>
                  <div className={styles.avatar}>{ride.avatar}</div>
                  <div>
                    <h3 className={styles.driverName}>{ride.driver}</h3>
                    <div className={styles.rating}>⭐ {ride.rating}</div>
                  </div>
                </div>
                <div className={styles.priceContainer}>
                  <span className={styles.price}>{ride.price}</span>
                </div>
              </div>
              
              <div className={styles.rideMiddle}>
                <div className={styles.routeTimeline}>
                  <div className={styles.timelineItem}>
                    <div className={styles.dot}></div>
                    <div className={styles.timeInfo}>
                      <span className={styles.time}>{ride.departureTime}</span>
                      <span className={styles.location}>{ride.from}</span>
                    </div>
                  </div>
                  <div className={styles.timelineLine}></div>
                  <div className={styles.timelineItem}>
                    <div className={styles.dot} style={{ borderColor: 'var(--color-accent)' }}></div>
                    <div className={styles.timeInfo}>
                      <span className={styles.time}>Estimated</span>
                      <span className={styles.location}>{ride.to}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.rideBottom}>
                <div className={styles.carInfo}>🚗 {ride.car} • {ride.seatsAvailable} seats left</div>
                <a href={`/register?redirect=book`} className="btn btn-accent" style={{ padding: '0.6rem 1.5rem' }}>Book Seat</a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
