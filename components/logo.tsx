import type { ComponentProps } from 'react';

export function Logo({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="rust-mark" x1="2" y1="1" x2="22" y2="23" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F97316" />
          <stop offset="0.55" stopColor="#EA580C" />
          <stop offset="1" stopColor="#B91C1C" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill="url(#rust-mark)" />
      <path
        d="M9 18.5V5.5h5.1a3.75 3.75 0 0 1 0 7.5H9m5.1 0 4.15 5.5"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
