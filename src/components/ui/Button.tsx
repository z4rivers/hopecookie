import { type ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-figma="Button"
      data-variant={variant}
      data-size={size}
      className={clsx(
        'inline-flex items-center justify-center font-heading rounded-lg transition-colors',
        {
          'bg-hc-accent text-hc-cream hover:bg-hc-accent-warm shadow-md': variant === 'primary',
          'bg-hc-cream text-hc-espresso border border-hc-cookie-tan hover:bg-hc-warm-white': variant === 'secondary',
          'bg-transparent text-hc-brown-butter hover:text-hc-espresso': variant === 'ghost',
        },
        {
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-5 py-2.5 text-base': size === 'md',
          'px-7 py-3.5 text-lg': size === 'lg',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
