import { type HTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'fortune';
}

export function Card({ variant = 'default', className, children, ...props }: CardProps) {
  return (
    <div
      data-figma="Card"
      data-variant={variant}
      className={clsx(
        'rounded-xl',
        {
          'bg-hc-warm-white border border-hc-cookie-tan/20': variant === 'default',
          'bg-hc-warm-white shadow-lg': variant === 'elevated',
          'bg-hc-cream border-2 border-hc-cookie-tan shadow-cookie': variant === 'fortune',
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
