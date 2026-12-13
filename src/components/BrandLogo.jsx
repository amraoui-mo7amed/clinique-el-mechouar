import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="34" height="34" stroke="#F59E0B" strokeWidth="1.5" />
        <path d="M18 6V30M6 18H30" stroke="#F1F5F9" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="13" y="13" width="10" height="10" stroke="#F59E0B" strokeWidth="1.6" />
      </svg>
      <div className="leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white block">
          EL MECHOUAR
        </span>
        <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#F59E0B]">
          Chirurgie &amp; Imagerie
        </span>
      </div>
    </div>
  );
}
