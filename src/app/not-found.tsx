import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={`${styles.container} dark-theme`}>
      <div className={styles.glowBackground} />
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>Wrong Turn!</h2>
        <p className={styles.description}>
          It looks like the destination you're trying to reach has moved, been deleted, or never existed in the first place. Let's get you back on the right route.
        </p>
        <Link href="/" className={styles.homeButton}>
          Return to Homepage
        </Link>
      </div>
    </main>
  );
}
