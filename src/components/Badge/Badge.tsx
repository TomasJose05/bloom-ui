import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Badge.module.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic color of the badge. */
  color?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** Badge size. */
  size?: 'sm' | 'md';
  children: ReactNode;
}

/** A small pill for statuses, counts and labels. */
export function Badge({ color = 'neutral', size = 'md', className = '', children, ...rest }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[color]} ${styles[size]} ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}
