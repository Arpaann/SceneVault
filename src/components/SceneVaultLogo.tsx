interface SceneVaultLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

/**
 * Primary SCENE VAULT brand mark using the official circular logo asset.
 * Proportions are strictly locked to 1:1 with object-contain.
 */
export function SceneVaultLogo({
  variant = 'dark',
  showWordmark = true,
  size = 42,
  className = '',
}: SceneVaultLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-black';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/images/scene-vault-logo.png"
        alt="SCENE VAULT Logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="aspect-square shrink-0 rounded-full bg-black object-contain"
      />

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
