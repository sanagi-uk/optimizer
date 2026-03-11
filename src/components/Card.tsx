import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

export default function Card({ children, className = '', accent = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl border p-6 ${
        accent
          ? 'border-brand-accent/20 bg-brand-accent/5'
          : 'border-brand-border bg-brand-card'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-6 ${accent ? 'border-brand-accent/30 bg-brand-accent/5' : 'border-brand-border bg-brand-card'}`}>
      <p className="text-xs text-white/40 uppercase tracking-widest mb-2">{label}</p>
      <p className={`text-3xl font-bold tabular-nums ${accent ? 'text-brand-accent' : 'text-white'}`}>
        {value}
      </p>
      {sub && <p className="text-xs text-white/40 mt-1">{sub}</p>}
    </div>
  );
}
