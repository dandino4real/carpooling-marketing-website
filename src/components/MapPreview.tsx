import React from 'react';

export function MapPreview() {
  return (
    <div style={{
      width: '100%',
      height: '300px',
      backgroundColor: 'var(--color-neutral-10)',
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--color-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(var(--color-neutral-20) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        opacity: 0.5
      }} />
      <div style={{
        padding: 'var(--space-2) var(--space-4)',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-full)',
        boxShadow: 'var(--shadow-medium)',
        fontWeight: 600,
        zIndex: 1,
        color: 'var(--color-primary)'
      }}>
        Interactive Map Area
      </div>
    </div>
  );
}
