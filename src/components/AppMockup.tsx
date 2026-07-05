import React from 'react';
import styles from './AppMockup.module.css';

export function AppMockup() {
  return (
    <div className={styles.mockupContainer}>
      {/* Phone/App Frame */}
      <div className={styles.appFrame}>
        {/* Map Background */}
        <div className={styles.mapBackground}>
          <div className={styles.routeLine}></div>
          <div className={styles.routeDotOrigin}></div>
          <div className={styles.routeDotDest}></div>
          <div className={styles.routeLabelOrigin}>Lagos</div>
          <div className={styles.routeLabelDest}>Abuja</div>
        </div>

        {/* Floating UI Elements */}
        <div className={styles.uiLayer}>
          <div className={styles.searchBar}>
            <div className={styles.searchInput}>
              <div className={styles.dot}></div> Lagos, NG
            </div>
            <div className={styles.searchDivider}></div>
            <div className={styles.searchInput}>
              <div className={styles.dotDest}></div> Abuja, FCT
            </div>
          </div>

          <div className={styles.rideCard}>
            <div className={styles.rideHeader}>
              <div className={styles.driverInfo}>
                <div className={styles.avatar}></div>
                <div className={styles.driverMeta}>
                  <span className={styles.driverName}>Kunle A.</span>
                  <span className={styles.rating}>★ 4.9</span>
                </div>
              </div>
              <div className={styles.price}>₦15,000</div>
            </div>
            
            <div className={styles.rideDetails}>
              <div className={styles.timeInfo}>
                <span className={styles.time}>Tomorrow, 06:00 AM</span>
                <span className={styles.seats}>2 seats left</span>
              </div>
            </div>
            
            <div className={styles.bookButton}>Book Seat</div>
          </div>
        </div>
      </div>
    </div>
  );
}
