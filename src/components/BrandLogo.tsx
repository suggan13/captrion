interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 select-none shrink-0 max-w-full ${className}`}>
      {/* Official Captrion double-chevron mark recolored to website Deep Navy & Warm Orange with soft depth shadow */}
      <svg
        viewBox="0 0 68 56"
        fill="none"
        className="w-8 h-7 sm:w-11 sm:h-9 shrink-0 drop-shadow-[0_3px_6px_rgba(9,43,91,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="captrionChevronOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C24D00" />
            <stop offset="100%" stopColor="#EA6D1A" />
          </linearGradient>
        </defs>

        {/* Left Chevron - Website Deep Navy */}
        <path
          d="M5.5 7.5C4.5 6.2 5.4 4.5 7 4.5H19.8C21.1 4.5 22.3 5.1 23.1 6.1L38.3 25.5C39.4 26.9 39.4 29.1 38.3 30.5L23.1 49.9C22.3 50.9 21.1 51.5 19.8 51.5H7C5.4 51.5 4.5 49.8 5.5 48.5L20.4 29.2C21.1 28.4 21.1 27.6 20.4 26.8L5.5 7.5Z"
          fill="#092B5B"
        />

        {/* Right Chevron - Website Warm Orange Gradient */}
        <path
          d="M27.5 7.5C26.5 6.2 27.4 4.5 29 4.5H41.8C43.1 4.5 44.3 5.1 45.1 6.1L60.3 25.5C61.4 26.9 61.4 29.1 60.3 30.5L45.1 49.9C44.3 50.9 43.1 51.5 41.8 51.5H29C27.4 51.5 26.5 49.8 27.5 48.5L42.4 29.2C43.1 28.4 43.1 27.6 42.4 26.8L27.5 7.5Z"
          fill="url(#captrionChevronOrange)"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none min-w-0">
          <span className="font-display text-[1.06rem] sm:text-[1.32rem] font-extrabold tracking-[0.12em] sm:tracking-[0.14em] text-[#092B5B] whitespace-nowrap">
            CAPTRION
          </span>
          <span className="font-display text-[0.44rem] sm:text-[0.56rem] font-semibold tracking-[0.1em] sm:tracking-[0.13em] text-[#475569] mt-0.5 sm:mt-1 whitespace-nowrap">
            MANPOWER &amp; PAYROLL SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
