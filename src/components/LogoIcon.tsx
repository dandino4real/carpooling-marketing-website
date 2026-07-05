import React from 'react';

export const LogoIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => {
  return (
    <div 
      className={className} 
      style={{ 
        ...style, 
        width: 'clamp(140px, 40vw, 200px)', 
        aspectRatio: '6 / 1',
        backgroundImage: 'url(/images/logo-dark.png)',
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }} 
    />
  );
};
