import { useId } from 'react';

interface LogoWatermarkProps {
  variant?: 'light-pastel' | 'hero-glow' | 'rich-gradient';
  className?: string;
}

/**
 * Oversized translucent double-chevron Captrion logo shadow watermark
 * used across section backdrops in website navy, royal blue, and warm orange gradients.
 */
export function LogoWatermark({ variant = 'light-pastel', className = '' }: LogoWatermarkProps) {
  const uid = useId().replace(/:/g, '');
  const leftId = `wmLeft-${uid}`;
  const rightId = `wmRight-${uid}`;

  const colors =
    variant === 'hero-glow'
      ? {
          l1: '#FFFFFF',
          l1o: 0.14,
          l2: '#93C5FD',
          l2o: 0.06,
          r1: '#FDBA74',
          r1o: 0.22,
          r2: '#FFFFFF',
          r2o: 0.08,
        }
      : variant === 'rich-gradient'
        ? {
            l1: '#092B5B',
            l1o: 0.22,
            l2: '#1677D2',
            l2o: 0.34,
            r1: '#C24D00',
            r1o: 0.28,
            r2: '#EA6D1A',
            r2o: 0.42,
          }
        : {
            l1: '#BFDBFE',
            l1o: 0.45,
            l2: '#E0F2FE',
            l2o: 0.55,
            r1: '#FED7AA',
            r1o: 0.48,
            r2: '#FFEDD5',
            r2o: 0.58,
          };

  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leftId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors.l1} stopOpacity={colors.l1o} />
          <stop offset="100%" stopColor={colors.l2} stopOpacity={colors.l2o} />
        </linearGradient>
        <linearGradient id={rightId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors.r1} stopOpacity={colors.r1o} />
          <stop offset="100%" stopColor={colors.r2} stopOpacity={colors.r2o} />
        </linearGradient>
      </defs>
      <path
        d="M10 14C8 11.4 9.8 8 13 8H39C41.6 8 44 9.2 45.6 11.2L77 51.5C79.4 54.5 79.4 59.5 77 62.5L45.6 102.8C44 104.8 41.6 106 39 106H13C9.8 106 8 102.6 10 100L40.5 60C42 58.2 42 55.8 40.5 54L10 14Z"
        fill={`url(#${leftId})`}
      />
      <path
        d="M54 14C52 11.4 53.8 8 57 8H83C85.6 8 88 9.2 89.6 11.2L121 51.5C123.4 54.5 123.4 59.5 121 62.5L89.6 102.8C88 104.8 85.6 106 83 106H57C53.8 106 52 102.6 54 100L84.5 60C86 58.2 86 55.8 84.5 54L54 14Z"
        fill={`url(#${rightId})`}
      />
    </svg>
  );
}
