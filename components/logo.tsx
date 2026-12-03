import { useId, type ComponentProps } from 'react';

export function Logo({ className, ...props }: ComponentProps<'svg'>) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="2" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F97316" />
          <stop offset="0.55" stopColor="#EA580C" />
          <stop offset="1" stopColor="#B91C1C" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <path
        d="M 27.83 11.01 L 28.74 6.21 L 35.26 6.21 L 36.17 11.01 L 43.89 14.21 L 47.94 11.46 L 52.54 16.06 L 49.79 20.11 L 52.99 27.83 L 57.79 28.74 L 57.79 35.26 L 52.99 36.17 L 49.79 43.89 L 52.54 47.94 L 47.94 52.54 L 43.89 49.79 L 36.17 52.99 L 35.26 57.79 L 28.74 57.79 L 27.83 52.99 L 20.11 49.79 L 16.06 52.54 L 11.46 47.94 L 14.21 43.89 L 11.01 36.17 L 6.21 35.26 L 6.21 28.74 L 11.01 27.83 L 14.21 20.11 L 11.46 16.06 L 16.06 11.46 L 20.11 14.21 Z M 49.00 32.00 A 17.00 17.00 0 1 0 15.00 32.00 A 17.00 17.00 0 1 0 49.00 32.00 Z"
        fill="white"
        fillRule="evenodd"
        stroke="white"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M32 25.4 C29 23.3 24.6 23.2 20.8 24.4 C20.1 24.6 19.7 25.2 19.7 25.9 V38.5 C19.7 39.4 20.5 40.1 21.4 39.9 C24.8 39.3 28.8 39.9 32 41.9 Z"
        stroke="white"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M24.4 29.1 C23.3 29.1 23.3 30 23.3 30.9 C23.3 31.6 22.7 32 22.2 32 C22.7 32 23.3 32.4 23.3 33.1 C23.3 34 23.3 34.9 24.4 34.9 M27 29.1 C28.1 29.1 28.1 30 28.1 30.9 C28.1 31.6 28.7 32 29.2 32 C28.7 32 28.1 32.4 28.1 33.1 C28.1 34 28.1 34.9 27 34.9"
        stroke="white"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32.4 41.9 V25.4 C34.8 23.7 37.8 23.4 40 23.8 C42.6 24.3 44 26.2 44 28.7 C44 31.3 42.2 33.5 39.4 33.6 H32.4 M38.2 33.6 L43.4 40.3"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
