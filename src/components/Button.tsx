import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  asExternal?: boolean;
  className?: string;
  children: React.ReactNode;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(({
  variant = 'primary',
  href,
  asExternal,
  className = '',
  children,
  loading,
  disabled,
  ...props
}, ref) => {
  const baseClassName = `${styles.button} ${styles[variant]} ${loading ? styles.loading : ''} ${className}`;

  if (href) {
    if (asExternal || href.startsWith('http') || href.startsWith('mailto')) {
      return (
        <a 
          href={href} 
          className={baseClassName} 
          ref={ref as React.Ref<HTMLAnchorElement>}
          target={asExternal ? "_blank" : undefined}
          rel={asExternal ? "noopener noreferrer" : undefined}
          {...(props as any)}
        >
          {children}
        </a>
      );
    }
    return (
      <Link 
        href={href} 
        className={baseClassName}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...(props as any)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button 
      className={baseClassName} 
      disabled={disabled || loading}
      ref={ref as React.Ref<HTMLButtonElement>}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
