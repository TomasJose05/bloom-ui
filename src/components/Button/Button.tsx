import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Spinner } from '../Spinner/Spinner';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Button size. */
  size?: 'sm' | 'md' | 'lg';
  /** Show a spinner and disable interaction. */
  isLoading?: boolean;
  /** Stretch to fill the width of the container. */
  fullWidth?: boolean;
  /** Optional icon rendered before the label. */
  leftIcon?: ReactNode;
}

/**
 * A clickable button with variants, sizes and a loading state.
 * Forwards refs and passes through all native <button> attributes.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    fullWidth = false,
    leftIcon,
    disabled,
    className = '',
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading && <Spinner size="sm" label="" />}
      {!isLoading && leftIcon && <span className={styles.icon}>{leftIcon}</span>}
      {children}
    </button>
  );
});
