import { SITE_CONFIG } from '../config/site';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'card';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const sizeClass =
    variant === 'header'
      ? 'h-12 sm:h-14 w-auto'
      : variant === 'footer'
        ? 'h-16 w-auto'
        : 'h-14 w-auto';

  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-sm bg-white px-4 py-2.5 shadow-sm ${className}`}
      >
        <img
          src="/logo.png"
          alt={`${SITE_CONFIG.firmName} — ${SITE_CONFIG.tagline}`}
          className={`${sizeClass} object-contain`}
        />
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt={`${SITE_CONFIG.firmName} — ${SITE_CONFIG.tagline}`}
      className={`${sizeClass} object-contain ${className}`}
    />
  );
}
