import { useEffect, useState } from 'react';

interface PortalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function PortalImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'image',
  fallbackLabel,
}: PortalImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-blue text-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[36px] text-secondary mb-2" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm text-on-surface-variant max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
