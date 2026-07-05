'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Brand } from '../../components/Brand';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Contact Form Error Boundary caught:', error);
  }, [error]);

  return (
    <div className="dark-theme" style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem',
      backgroundColor: 'var(--color-bg)'
    }}>
      <div style={{ marginBottom: '2rem' }}>
        <Brand />
      </div>
      <h2 style={{
        fontFamily: 'var(--font-heading, inherit)',
        fontSize: 'clamp(2rem, 5vw, 4rem)',
        color: 'var(--color-neon)',
        marginBottom: '1rem',
        textTransform: 'uppercase',
        letterSpacing: '-0.02em',
        textShadow: '0 0 30px rgba(75, 208, 67, 0.2)'
      }}>System Fault Detected</h2>
      
      <p style={{
        color: 'rgba(255,255,255,0.7)',
        fontSize: '1.1rem',
        maxWidth: '500px',
        marginBottom: '2rem',
        lineHeight: 1.6
      }}>
        We encountered an unexpected error while processing your request on the contact platform. 
        Please try again or use our direct email channels.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => reset()}
          style={{
            backgroundColor: 'var(--color-neon)',
            color: '#000',
            padding: '1rem 2rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Try Again
        </button>
        <Link 
          href="/" 
          style={{
            backgroundColor: 'transparent',
            color: '#f5f5f5',
            padding: '1rem 2rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            border: '1px solid rgba(255,255,255,0.2)',
            textDecoration: 'none'
          }}
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
