import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'download'
  | 'clock'
  | 'plus'
  | 'check'
  | 'close'
  | 'chevronRight'
  | 'chevronLeft'
  | 'mail'
  | 'copy'
  | 'printer'
  | 'image'
  | 'fileJson'
  | 'install'
  | 'arrowRight'
  | 'refresh'
  | 'info'
  | 'shield'
  | 'sparkles'
  | 'globe'
  | 'home'
  | 'external'
  | 'matrix'
  | 'numerical'
  | 'analogy'
  | 'spatial';

const PATHS: Record<IconName, ReactNode> = {
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  chevronRight: <path d="m9 5 7 7-7 7" />,
  chevronLeft: <path d="m15 5-7 7 7 7" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V4h10v4" />
      <rect x="4" y="8" width="16" height="9" rx="2.5" />
      <path d="M7 14h10v6H7z" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
    </>
  ),
  fileJson: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4" />
      <path d="M10 12c-1.2 0-1.2 1.5-1.2 1.5S8.8 15 10 15M14 12c1.2 0 1.2 1.5 1.2 1.5S15.2 15 14 15" />
    </>
  ),
  install: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.6" />
      <path d="M12 7v7" />
      <path d="m9.2 11.4 2.8 2.8 2.8-2.8" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.6-3.5L4 9" />
      <path d="M4 4v5h5" />
      <path d="M4 13a8 8 0 0 0 14.6 3.5L20 15" />
      <path d="M20 20v-5h-5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.2c0 4.4 2.8 7.6 7 9.8 4.2-2.2 7-5.4 7-9.8V6z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.8 9l5.2 1.8-5.2 1.8L12 18l-1.8-5.4L5 10.8 10.2 9z" />
      <path d="m19 16 .7 2 2 .7-2 .7L19 22l-.7-2.6-2-.7 2-.7z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17" />
      <path d="M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
    </>
  ),
  home: (
    <>
      <path d="m3.5 11 8.5-7 8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="m20 4-9 9" />
      <path d="M19 14v4.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5v-11A1.5 1.5 0 0 1 6.5 6H11" />
    </>
  ),
  matrix: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M9.2 3.8v16.4M14.8 3.8v16.4M3.8 9.2h16.4M3.8 14.8h14.8" />
      <circle cx="17.2" cy="17.2" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  numerical: (
    <>
      <path d="M9.5 4 7.5 20M16.5 4l-2 16" />
      <path d="M4 9h16M4 15h16" />
    </>
  ),
  analogy: (
    <>
      <circle cx="6.8" cy="7" r="3" />
      <rect x="14.2" y="4" width="6" height="6" rx="1.2" />
      <path d="M4.8 17.5h5.4M4.8 20.5h3.4" />
      <path d="m15.2 17.5 2.2 2.2 2.2-2.2M17.4 19.7v-3.2" />
      <path d="M9.2 8.2c2 0 2.8.8 2.8 2.8v1.2" />
    </>
  ),
  spatial: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4.5h-4.5" />
      <path d="m10 8 4.5 4-4.5 4z" fill="currentColor" stroke="none" />
    </>
  ),
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  readonly name: IconName;
  readonly size?: number;
}

export function Icon({ name, size = 22, ...rest }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
