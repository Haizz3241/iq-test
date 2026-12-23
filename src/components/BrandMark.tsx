import type { ReactElement } from 'react';

export function BrandMark({ size = 40, className }: { readonly size?: number; readonly className?: string }): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className ? `brand-mark ${className}` : 'brand-mark'}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="48" height="48" rx="14" fill="#12151F" />
      <rect x="9" y="9" width="13" height="13" rx="4" fill="#FCFAF5" />
      <rect x="26" y="9" width="13" height="13" rx="4" fill="#FCFAF5" />
      <rect x="9" y="26" width="13" height="13" rx="4" fill="#FCFAF5" />
      <rect x="26" y="26" width="13" height="13" rx="4" fill="#F2542D" />
    </svg>
  );
}
