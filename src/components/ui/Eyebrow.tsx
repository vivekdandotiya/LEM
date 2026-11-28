import React from 'react';

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: 'light' | 'dark' | 'media' | 'auto';
  children: React.ReactNode;
  className?: string;
  badge?: boolean;
}

export function Eyebrow({
  children,
  className = '',
  badge = false,
  ...props
}: EyebrowProps) {
  if (badge) {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-grotesk uppercase tracking-[0.2em] font-semibold bg-[#171717] border border-[#C8FF32]/25 text-[#C8FF32] ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`text-xs font-grotesk uppercase tracking-[0.2em] font-semibold text-[#C8FF32] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
