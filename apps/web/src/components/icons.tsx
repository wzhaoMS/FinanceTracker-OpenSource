/**
 * Inline SVG icons. Lucide-style: 24×24 viewBox, currentColor stroke,
 * 1.5 stroke-width, round caps + joins. We render at 16×16 by default.
 *
 * Kept in one file as named exports so the bundle ships only the icons
 * actually imported (Vite tree-shakes unused exports).
 *
 * Why inline SVG vs pulling lucide-react: this app already has a small
 * dependency footprint and these icons are static. A handful of named
 * components is cheaper than a 200KB peer dep + tree-shake config.
 */
import type { SVGProps } from 'react';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'strokeWidth'> {
  size?: number | string;
  strokeWidth?: number;
}

function Base({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...rest,
  };
}

export function ChevronRight(props: IconProps) {
  return (<svg {...Base(props)}><path d="m9 18 6-6-6-6" /></svg>);
}

export function ChevronDown(props: IconProps) {
  return (<svg {...Base(props)}><path d="m6 9 6 6 6-6" /></svg>);
}

export function TrendUp(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="m5 14 4-4 3 3 7-7" />
      <path d="M14 6h5v5" />
    </svg>
  );
}

export function TrendDown(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="m5 10 4 4 3-3 7 7" />
      <path d="M14 18h5v-5" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (<svg {...Base(props)}><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></svg>);
}

export function ArrowDown(props: IconProps) {
  return (<svg {...Base(props)}><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>);
}

export function LineChart(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 6-6" />
    </svg>
  );
}

export function RefreshCw(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="M21 12a9 9 0 1 1-3.5-7.1" />
      <path d="M21 4v5h-5" />
    </svg>
  );
}

export function Info(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function AlertTriangle(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="M10.3 4.2 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HelpCircle(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Lock(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function MoreVertical(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <circle cx="12" cy="6" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (<svg {...Base(props)}><path d="M12 5v14M5 12h14" /></svg>);
}

export function X(props: IconProps) {
  return (<svg {...Base(props)}><path d="m6 6 12 12M18 6 6 18" /></svg>);
}

export function Trash2(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 15H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </svg>
  );
}

export function Search(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function Package(props: IconProps) {
  return (
    <svg {...Base(props)}>
      <path d="m3 7.5 9-4.5 9 4.5-9 4.5-9-4.5Z" />
      <path d="M3 7.5v9l9 4.5 9-4.5v-9" />
      <path d="M12 12v9" />
    </svg>
  );
}

/**
 * Small ▲ / ▼ glyph beside signed numbers. Renders nothing when value is 0.
 * 10×10 by default so it sits next to a 14px line of text without dominating.
 */
export function Trend({ value, size = 10 }: { value: number; size?: number }) {
  if (value === 0) return null;
  const Cmp = value > 0 ? ArrowUp : ArrowDown;
  return <Cmp size={size} strokeWidth={2.4} aria-hidden style={{ verticalAlign: '-1px', marginRight: 2 }} />;
}

/**
 * The Holdr lockup: architectural "Holdr Vault" mark (chamfered squircle vault cheeks framing a 45-deg ascending
 * channel) paired with "Holdr" in Geist 650 (SIL Open Font License 1.1) outlined to paths. Vault cheeks and wordmark
 * take currentColor and the ascending beam takes --logo-beam (#34D399 on dark, #0F766E on light), matching the
 * brand icons while keeping interactive UI chrome neutral. Pass `title` to make it the accessible name (role img);
 * without it the SVG is decorative.
 */
export function HoldrLogotype({ height = 20, className, title }: { height?: number; className?: string; title?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 121.67 40"
      width={Math.round((height * 121.67) / 40 * 100) / 100}
      height={height}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M9.78 32L14.88 26.9L19.3 26.9C20.18 26.9 20.9 26.18 20.9 25.3L20.9 20.88L26 15.78L26 26.8C26 29.67 23.67 32 20.8 32ZM7.2 8L18.22 8L13.12 13.1L8.7 13.1C7.82 13.1 7.1 13.82 7.1 14.7L7.1 19.12L2 24.22L2 13.2C2 10.33 4.33 8 7.2 8Z"
      />
      <path
        d="M25.73 11.53L5.53 31.73C4 31.21 2.79 30 2.27 28.47L22.47 8.27C24 8.79 25.21 10 25.73 11.53Z"
        style={{ fill: 'var(--logo-beam, #34D399)' }}
      />
      <path
        fill="currentColor"
        d="M35.6 32V8H40.37V17.87H49.97V8H54.73V32H49.97V21.96H40.37V32ZM67.05 32.41Q64.33 32.41 62.3 31.24Q60.26 30.07 59.14 27.94Q58.01 25.81 58.01 22.96Q58.01 20.08 59.14 17.97Q60.26 15.86 62.3 14.68Q64.33 13.51 67.05 13.51Q69.77 13.51 71.8 14.68Q73.83 15.86 74.95 17.97Q76.08 20.08 76.08 22.96Q76.08 25.81 74.95 27.94Q73.83 30.07 71.8 31.24Q69.77 32.41 67.05 32.41ZM67.05 28.7Q69.05 28.7 70.14 27.19Q71.23 25.68 71.23 22.96Q71.23 20.25 70.14 18.73Q69.05 17.21 67.05 17.21Q65.06 17.21 63.96 18.73Q62.86 20.25 62.86 22.96Q62.86 25.68 63.96 27.19Q65.06 28.7 67.05 28.7ZM79.27 32V8H83.97V32ZM94.71 32.41Q92.41 32.41 90.74 31.25Q89.06 30.09 88.16 27.97Q87.25 25.85 87.25 22.96Q87.25 20.07 88.17 17.95Q89.08 15.83 90.76 14.67Q92.44 13.51 94.71 13.51Q96.62 13.51 98.04 14.3Q99.46 15.08 100.18 16.48V8H104.88V32H100.4L100.3 29.33Q99.56 30.78 98.08 31.59Q96.6 32.41 94.71 32.41ZM96.19 28.7Q97.48 28.7 98.37 28.05Q99.25 27.39 99.72 26.1Q100.18 24.82 100.18 22.96Q100.18 21.06 99.72 19.79Q99.25 18.51 98.37 17.86Q97.48 17.21 96.19 17.21Q94.32 17.21 93.21 18.75Q92.1 20.29 92.1 22.96Q92.1 25.58 93.22 27.14Q94.34 28.7 96.19 28.7ZM109.16 32V13.92H113.59L113.69 17.5Q114.16 15.94 114.94 15.1Q116.05 13.92 118.01 13.92H119.67V17.87H118.01Q116.59 17.87 115.68 18.26Q114.77 18.65 114.31 19.48Q113.86 20.3 113.86 21.69V32Z"
      />
    </svg>
  );
}

/**
 * Holdr brand tile mark (`docs/assets/brand/mark.svg`): rounded dark Ink tile
 * with chamfered squircle vault cheeks framing a 45-deg ascending emerald beam.
 */
export function HoldrMark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#0B1220" />
      <rect x=".5" y=".5" width="63" height="63" rx="13.5" fill="none" stroke="#FFFFFF" strokeOpacity=".14" />
      <path
        fill="#F8FAFC"
        d="M24.4 56L34.8 45.6L42.4 45.6C44.16 45.6 45.6 44.16 45.6 42.4L45.6 34.8L56 24.4L56 45.6C56 51.34 51.34 56 45.6 56ZM18.4 8L39.6 8L29.2 18.4L21.6 18.4C19.84 18.4 18.4 19.84 18.4 21.6L18.4 29.2L8 39.6L8 18.4C8 12.66 12.66 8 18.4 8Z"
      />
      <path
        d="M55.46 15.06L15.06 55.46C12 54.42 9.58 52 8.54 48.94L48.94 8.54C52 9.58 54.42 12 55.46 15.06Z"
        style={{ fill: 'var(--logo-beam, #34D399)' }}
      />
    </svg>
  );
}
