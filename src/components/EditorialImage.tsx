import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  fallbackTitle: string;
  className?: string;
  aspectClassName?: string;
  darkSurface?: boolean;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  fallbackTitle,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  darkSurface = false,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden ${aspectClassName} ${
          darkSurface
            ? 'bg-[#1b3a3e] border border-[#D8B77A]/20'
            : 'bg-[#F5F1E8] border border-[#142D30]/12'
        }`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-start justify-end p-6 ${
              darkSurface
                ? 'bg-gradient-to-br from-[#142D30] to-[#315D58] text-[#F5F1E8]'
                : 'bg-gradient-to-br from-[#F5F1E8] to-[#e7e0d0] text-[#142D30]'
            }`}
          >
            <p className="font-editorial text-lg font-medium">{fallbackTitle}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-3 text-xs leading-relaxed ${
            darkSurface ? 'text-[#F5F1E8]/70' : 'text-[#315D58]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
