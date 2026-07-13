import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional header content (title, actions…). */
  header?: ReactNode;
  /** Optional footer content. */
  footer?: ReactNode;
  /** Elevation style. */
  variant?: 'elevated' | 'outlined';
  /** Body padding. */
  padding?: 'sm' | 'md' | 'lg';
}

/** A surface container with optional header and footer sections. */
export function Card({
  header,
  footer,
  variant = 'elevated',
  padding = 'md',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`.trim()} {...rest}>
      {header && <div className={styles.header}>{header}</div>}
      <div className={`${styles.body} ${styles[padding]}`}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
