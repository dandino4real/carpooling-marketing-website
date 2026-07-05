'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import QRCode from 'react-qr-code';
import Link from 'next/link';
import { Button } from '../../components/Button';
import styles from './page.module.css';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'driver' ? 'driver' : 'passenger';
  
  const [role, setRole] = useState<'passenger' | 'driver'>(initialRole);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mocking a network request
    setTimeout(() => {
      setLoading(false);
      router.push('/success');
    }, 1500);
  };

  return (
    <div className={`${styles.page} dark-theme`}>
            <div className={styles.kineticGrid}>
        <div className={styles.leftPanel}>
          <div className={styles.branding}>
            <Link href="/" className={styles.backLink}>
              ← BACK TO HOME
            </Link>
            <h1 className={styles.heroTitleKinetic}>
              Join the <br/> <span className={styles.textNeon}>Network.</span>
            </h1>
            <p className={styles.heroSubtitleKinetic}>
              {role === 'driver' 
                ? 'Turn your empty seats into earnings. Complete your profile and start driving.' 
                : 'Travel inter-state safely. Split costs with verified drivers.'}
            </p>
          </div>
        </div>

        <div className={styles.rightPanel}>
          <div className={styles.formContainer}>
            <div className={styles.roleToggle}>
              <button 
                type="button" 
                className={`${styles.roleBtn} ${role === 'passenger' ? styles.activeRole : ''}`}
                onClick={() => setRole('passenger')}
              >
                RIDER
              </button>
              <button 
                type="button" 
                className={`${styles.roleBtn} ${role === 'driver' ? styles.activeRole : ''}`}
                onClick={() => setRole('driver')}
              >
                DRIVER
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label>FIRST NAME</label>
                  <input type="text" required placeholder="Chinedu" className={styles.kineticInput} />
                </div>
                <div className={styles.inputGroup}>
                  <label>LAST NAME</label>
                  <input type="text" required placeholder="Okafor" className={styles.kineticInput} />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label>EMAIL ADDRESS</label>
                <input type="email" required placeholder="chinedu@example.com" className={styles.kineticInput} />
              </div>

              <div className={styles.inputGroup}>
                <label>PHONE NUMBER</label>
                <input type="tel" required placeholder="08012345678" className={styles.kineticInput} />
              </div>

              <div className={styles.inputGroup}>
                <label>PASSWORD</label>
                <input type="password" required placeholder="••••••••" className={styles.kineticInput} />
              </div>

              {role === 'driver' && (
                <div className={styles.driverNotice}>
                  <div className={styles.driverNoticeTitle}>APP_VERIFICATION_REQUIRED</div>
                  <p>You must complete biometric and document verification inside the KonnectDrive app before accepting trips.</p>
                </div>
              )}

              <Button type="submit" variant="primary" loading={loading} className={styles.submitBtnKinetic}>
                {loading ? 'INITIALIZING...' : 'CREATE ACCOUNT'}
              </Button>
              
              <div className={styles.downloadPrompt}>
                <div className={styles.downloadPromptText}>
                  <span className={styles.downloadPromptEyebrow}>ALREADY REGISTERED?</span>
                  <strong>SCAN TO DOWNLOAD APP</strong>
                  <p>KonnectDrive requires the mobile app to search and book trips.</p>
                </div>
                <div className={styles.qrCodeWrapper}>
                  <QRCode value="https://konnectdrive.com/download" size={70} bgColor="transparent" fgColor="#C4FF00" />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
