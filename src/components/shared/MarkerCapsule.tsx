import React from 'react';

interface MarkerCapsuleProps {
  children: React.ReactNode;
  tone?: 0 | 1 | 2 | 3;
  active?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MarkerCapsule: React.FC<MarkerCapsuleProps> = ({
  children,
  tone = 0,
  active = false,
  onClick,
  href,
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const baseClass = `marker-capsule whitespace-nowrap shrink-0 text-xs sm:text-[13px] font-medium px-3.5 py-1.5 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e61] ${className}`;

  if (href) {
    return (
      <a
        href={href}
        data-tone={tone}
        data-active={active ? 'true' : undefined}
        aria-label={ariaLabel}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      data-tone={tone}
      data-active={active ? 'true' : undefined}
      aria-pressed={active}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {children}
    </button>
  );
};
