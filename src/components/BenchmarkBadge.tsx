import type { BenchmarkLabel } from '../types';

interface Props {
  label: BenchmarkLabel;
  size?: 'sm' | 'md';
}

const COLOR_MAP: Record<BenchmarkLabel, string> = {
  'Below Typical': 'text-brand-accent bg-brand-accent/10 border-brand-accent/20',
  'Typical': 'text-lime-400 bg-lime-400/10 border-lime-400/20',
  'Above Typical': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'High': 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function BenchmarkBadge({ label, size = 'md' }: Props) {
  return (
    <span
      className={`inline-flex items-center border rounded-full font-medium ${
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-3 py-1'
      } ${COLOR_MAP[label]}`}
    >
      {label}
    </span>
  );
}
