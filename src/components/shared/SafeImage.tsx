import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  onImageError?: () => void;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  onImageError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ede7d9] to-[#dcd4c2] text-[#5c5346] p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Media preview'}
      >
        <ImageOff className="w-6 h-6 mb-2 opacity-60" aria-hidden="true" />
        {fallbackTitle && <span className="text-xs font-semibold">{fallbackTitle}</span>}
        {fallbackSubtitle && <span className="text-[11px] opacity-75 mt-0.5">{fallbackSubtitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        setFailed(true);
        onImageError?.();
      }}
      className={className}
      {...rest}
    />
  );
};
