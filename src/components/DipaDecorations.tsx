import React, { useState } from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';

export function DipaLogoMark({ className = 'h-12 w-auto' }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/aistudio/logo_d98e4740.png`}
      alt="Dipa Learning Center — One Stop Learning Course For Kids"
      className={`object-contain shrink-0 ${className}`}
    />
  );
}

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'outline' | 'solid-primary' | 'solid-white';
  className?: string;
}

export function PillActionButton({
  label,
  onClick,
  variant = 'outline',
  className = '',
}: ActionButtonProps) {
  if (variant === 'solid-primary') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group font-display inline-flex items-center gap-2.5 rounded-full bg-[#eda724] pl-5 pr-1.5 py-1.5 text-sm font-semibold text-[#272A5E] transition-all duration-200 hover:bg-[#dc9616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eda724] cursor-pointer whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(237,167,36,0.28)] ${className}`}
      >
        <span>{label}</span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#494c97] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </span>
      </button>
    );
  }

  if (variant === 'solid-white') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group font-display inline-flex items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 py-1.5 text-sm font-semibold text-[#494c97] transition-all duration-200 hover:bg-[#FFF9EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eda724] cursor-pointer whitespace-nowrap shrink-0 shadow-xs ${className}`}
      >
        <span>{label}</span>
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#eda724] text-[#272A5E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group font-display inline-flex items-center gap-2.5 rounded-full border border-[#494c97] bg-white pl-4 pr-1.5 py-1.5 text-sm font-semibold text-[#494c97] transition-all duration-200 hover:border-[#eda724] hover:bg-[#FFF9EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eda724] cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      <span>{label}</span>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#eda724] text-[#272A5E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
      </span>
    </button>
  );
}

export function ConcentricArcs({
  color = 'rgba(255,255,255,0.35)',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width="92"
      height="92"
      viewBox="0 0 92 92"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="0" cy="0" r="18" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="0" r="32" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="0" r="46" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="0" r="60" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="0" r="74" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

export function YellowSquiggleLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      width="68"
      height="34"
      viewBox="0 0 68 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 16C11 6 24 6 26 17C28 28 16 28 19 16C22 4 38 6 44 18C49 28 60 22 65 14"
        stroke="#eda724"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function YellowSquiggleRight({ className = '' }: { className?: string }) {
  return (
    <svg
      width="74"
      height="48"
      viewBox="0 0 74 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 38C12 20 30 16 32 28C34 38 22 36 27 22C33 7 54 6 69 18"
        stroke="#eda724"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleDoodle({
  color = '#eda724',
  size = 18,
  className = '',
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
    </svg>
  );
}

export function HeartOutlineDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="18"
      viewBox="0 0 24 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 19.5C12 19.5 3 13.6 3 7.4C3 4.6 5.2 2.5 7.9 2.5C9.6 2.5 11.1 3.4 12 4.8C12.9 3.4 14.4 2.5 16.1 2.5C18.8 2.5 21 4.6 21 7.4C21 13.6 12 19.5 12 19.5Z"
        stroke="#df0f31"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle = 'Dipa Learning Center',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF9EB] to-[#FEF2CC] text-[#eda724] p-4 text-center ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="h-8 w-8 mb-2 text-[#494c97]" />
        <span className="text-xs font-semibold text-[#494c97]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

export function AvatarBadge({
  bg,
  accent,
  initials,
  size = 44,
}: {
  bg: string;
  accent: string;
  initials: string;
  size?: number;
}) {
  return (
    <div
      className="inline-flex items-center justify-center rounded-full font-display font-bold shrink-0 border-2 border-white shadow-xs select-none"
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        color: accent,
        fontSize: Math.round(size * 0.34),
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
