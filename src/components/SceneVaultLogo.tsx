interface SceneVaultLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Primary SCENE VAULT vector emblem + wordmark lockup.
 * Replace the contents of this component (or swap to an <img>) if a raster logo file is supplied later.
 */
export function SceneVaultLogo({
  variant = 'dark',
  showWordmark = true,
  className = '',
}: SceneVaultLogoProps) {
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#000000';
  const textColor = variant === 'dark' ? 'text-white' : 'text-black';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          fill={variant === 'dark' ? '#000000' : '#FFFFFF'}
          stroke={strokeColor}
          strokeWidth="3.5"
        />
        <path d="M16 20H48M16 44H48" stroke={strokeColor} strokeWidth="2.5" />
        <circle cx="32" cy="32" r="7.5" fill="#EC168C" />
        <rect x="11" y="11" width="4" height="4" fill="#EC168C" />
        <rect x="49" y="49" width="4" height="4" fill="#EC168C" />
      </svg>

      {showWordmark && (
        <span className={`flex flex-col leading-none tracking-[-0.04em] ${textColor}`}>
          <span className="text-[15px] font-black uppercase tracking-[-0.03em]">
            SCENE
          </span>
          <span className="text-[15px] font-black uppercase tracking-[-0.03em]">
            VAULT<span className="text-[#EC168C]">.</span>
          </span>
        </span>
      )}
    </span>
  );
}
