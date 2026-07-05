import React from 'react';
import { LogoIcon } from './LogoIcon';

interface BrandProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export const Brand: React.FC<BrandProps> = ({ className, iconClassName }) => {
  return (
    <div className={className} style={!className ? { display: 'flex', alignItems: 'center', gap: '0.5rem' } : undefined}>
      <LogoIcon className={iconClassName} />
    </div>
  );
};
