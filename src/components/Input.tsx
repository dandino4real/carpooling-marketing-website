import React, { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export function Input({ label, icon, className, id, ...props }: InputProps) {
  const inputId = id || React.useId();
  return (
    <div className={`${styles.container} ${className || ''}`}>
      {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <input id={inputId} className={`${styles.input} ${icon ? styles.withIcon : ''}`} {...props} />
      </div>
    </div>
  );
}
