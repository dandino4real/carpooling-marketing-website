import React from 'react';
import styles from './RouteCard.module.css';

interface RouteCardProps {
  origin: string;
  destination: string;
  date?: string;
  price?: string;
  driverName?: string;
  driverRating?: number;
  seatsAvailable?: number;
  onClick?: () => void;
}

export function RouteCard({
  origin,
  destination,
  date,
  price,
  driverName,
  driverRating,
  seatsAvailable,
  onClick
}: RouteCardProps) {
  return (
    <button className={`card ${styles.routeCard}`} onClick={onClick}>
      <div className={styles.header}>
        <div className={styles.timeline}>
          <div className={styles.dot}></div>
          <div className={styles.line}></div>
          <div className={`${styles.dot} ${styles.dotDest}`}></div>
        </div>
        <div className={styles.locations}>
          <div className={styles.location}>
            <span className={styles.locationName}>{origin}</span>
            {date && <span className={styles.time}>{date}</span>}
          </div>
          <div className={styles.location}>
            <span className={styles.locationName}>{destination}</span>
          </div>
        </div>
        {price && <div className={styles.price}>{price}</div>}
      </div>
      
      {(driverName || seatsAvailable) && (
        <div className={styles.footer}>
          {driverName && (
            <div className={styles.driverInfo}>
              <div className={styles.avatar}></div>
              <div>
                <span className={styles.driverName}>{driverName}</span>
                {driverRating && <span className={styles.rating}>★ {driverRating}</span>}
              </div>
              <span className={styles.verifiedBadge}>Verified</span>
            </div>
          )}
          {seatsAvailable !== undefined && (
            <div className={styles.seatsBadge}>
              {seatsAvailable} {seatsAvailable === 1 ? 'seat' : 'seats'} left
            </div>
          )}
        </div>
      )}
    </button>
  );
}
