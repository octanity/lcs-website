import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#3D2566] text-[#FAF7F1] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#F3D97E]/60 flex items-center justify-center text-[#F3D97E]">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm tracking-wide text-[#FAF7F1]/90 max-w-[20ch]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
