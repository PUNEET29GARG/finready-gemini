import React from 'react';

export default function RiyaAvatar({ size = 72, className = '' }) {
  return (
    <div
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`rounded-full border-[3px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC] flex-none box-border ${className}`}
      aria-label="Riya, AI interviewer"
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" className="block">
        <rect x="0" y="0" width="200" height="200" fill="#FFE3CC" />
        <path d="M50 96c0-44 24-62 50-62s50 18 50 62v40H50z" fill="#2A1A14" />
        <path d="M30 200c4-38 30-54 70-54s66 16 70 54z" fill="#1E2A5A" />
        <rect x="87" y="118" width="26" height="36" rx="11" fill="#C98B6B" />
        <path d="M82 148l18 30l18-30z" fill="#FF6A00" />
        <ellipse cx="100" cy="94" rx="34" ry="40" fill="#D9A07F" />
        <path d="M64 88c2-28 20-42 40-40c18 2 32 14 32 36c-14-12-32-18-48-14c-10 2-18 8-24 18z" fill="#2A1A14" />
        <ellipse cx="87" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
        <ellipse cx="113" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
        <path d="M88 116q12 10 24 0" stroke="#8A3E2A" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
