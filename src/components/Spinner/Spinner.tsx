import styles from './Spinner.module.css';

export interface SpinnerProps {
  /** Diameter of the spinner. */
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label announced to screen readers. */
  label?: string;
  /** Optional inline color override (defaults to currentColor). */
  color?: string;
}

/** An indeterminate loading spinner. */
export function Spinner({ size = 'md', label = 'Loading', color }: SpinnerProps) {
  return (
    <span
      className={`${styles.spinner} ${styles[size]}`}
      style={color ? { color } : undefined}
      role="status"
      aria-label={label}
    />
  );
}
