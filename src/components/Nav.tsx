import type { AppSection } from '../types';

interface NavProps {
  current: AppSection;
  completedOptimizer: boolean;
  completedDiagnostic: boolean;
  onNav: (section: AppSection) => void;
}

export default function Nav({ current, completedOptimizer, completedDiagnostic, onNav }: NavProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => onNav('landing')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="text-brand-accent font-bold text-sm tracking-widest uppercase">Sanagi</span>
          <span className="text-white/30 text-sm">Intelligence</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem label="The Optimizer™" active={current === 'optimizer-input' || current === 'optimizer-results'} onClick={() => onNav('optimizer-input')} />
          {completedOptimizer && (
            <NavItem label="Diagnostic" active={current === 'diagnostic'} onClick={() => onNav('diagnostic')} />
          )}
          {completedOptimizer && completedDiagnostic && (
            <NavItem label="Summary" active={current === 'combined-summary'} onClick={() => onNav('combined-summary')} />
          )}
          <NavItem label="Methodology" active={current === 'methodology'} onClick={() => onNav('methodology')} />
        </nav>

        <button
          onClick={() => onNav('report-upsell')}
          className="text-xs font-semibold px-4 py-2 rounded-full bg-brand-accent text-brand-dark hover:bg-opacity-90 transition-all"
        >
          Intelligence Report
        </button>
      </div>
    </header>
  );
}

function NavItem({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded transition-all ${
        active
          ? 'text-white bg-brand-border'
          : 'text-white/50 hover:text-white/80'
      }`}
    >
      {label}
    </button>
  );
}
