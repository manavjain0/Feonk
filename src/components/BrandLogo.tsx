import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

/**
 * Exact FeonkPay logo & typography matching the official brand mark:
 * - Open geometric "FP" monogram (no outer box) in #7D3BED
 * - Crisp horizontal mint-green (#5ECD9F) bar across the middle of the F stem
 * - Clean Inter wordmark: "Feonk" (#1C1136) + "Pay" (#7D3BED)
 * - Clean Title-Case Inter tagline: "Your Growth, Our Technology" (#5A546E)
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  animated = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  const dims = {
    sm: {
      icon: 'h-7 w-7',
      word: 'text-[19px]',
      tag: 'text-[9.5px]',
      gap: 'gap-2',
    },
    md: {
      icon: 'h-9 w-9',
      word: 'text-[23px]',
      tag: 'text-[10.5px]',
      gap: 'gap-2.5',
    },
    lg: {
      icon: 'h-12 w-12',
      word: 'text-[32px]',
      tag: 'text-[13px]',
      gap: 'gap-3.5',
    },
    xl: {
      icon: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
      word: 'text-[40px] sm:text-[48px]',
      tag: 'text-[13px] sm:text-[15px]',
      gap: 'gap-4 sm:gap-5',
    },
  }[size];

  const primaryViolet = isLight ? '#9E6BFF' : '#7D3BED';
  const feonkInk = isLight ? '#FFFFFF' : '#1C1136';
  const payColor = isLight ? '#A97BFF' : '#7D3BED';
  const taglineColor = isLight ? '#C9C1DF' : '#5A546E';

  return (
    <div className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
      {/* Exact geometric FP Monogram SVG (viewBox 177x171 matching official brand mark) */}
      <svg
        viewBox="0 0 177 171"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dims.icon} shrink-0 overflow-visible`}
        aria-hidden="true"
      >
        {/* Main continuous FP Violet structure:
            Left F stem + continuous top bar + rounded P bowl + inner P stem */}
        <path
          d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z"
          fill={primaryViolet}
          fillRule="evenodd"
          clipRule="evenodd"
          className={animated ? 'animate-fp-path' : ''}
        />
        {/* Exact Mint (#5ECD9F) horizontal bar intersecting middle of F stem */}
        <rect
          x="10"
          y="74"
          width="46"
          height="28"
          rx="1.5"
          fill="#5ECD9F"
          className={animated ? 'animate-mint-bar' : ''}
        />
      </svg>

      {/* Exact Inter Typography Stack */}
      <div className="flex flex-col justify-center leading-none">
        <div className={animated ? 'overflow-hidden pb-0.5' : ''}>
          <span
            className={`notranslate inline-block font-sans font-bold tracking-[-0.035em] leading-[1.02] ${dims.word} ${
              animated ? 'animate-wordmark-rise' : ''
            }`}
          >
            <span style={{ color: feonkInk }}>Feonk</span>
            <span style={{ color: payColor }} className="font-semibold">
              Pay
            </span>
          </span>
        </div>

        {showTagline && (
          <span
            style={{ color: taglineColor }}
            className={`mt-1 font-sans font-normal tracking-[0.005em] leading-none ${dims.tag} ${
              animated ? 'animate-tagline-settle' : ''
            }`}
          >
            Your Growth, Our Technology
          </span>
        )}
      </div>
    </div>
  );
};
