import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div className={`rounded-[28px] border border-slate-200/70 bg-white shadow-soft ${className}`} {...props}>
      {children}
    </div>
  );
}
