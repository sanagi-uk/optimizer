import type { AppSection } from '../types';

interface Props {
  onNav: (section: AppSection) => void;
}

export default function Landing({ onNav }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-brand-border rounded-full px-4 py-1.5 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-xs text-white/50 tracking-widest uppercase">Leadership Intelligence Platform</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            How much organisational<br />
            <span className="text-brand-accent">capacity is being consumed</span><br />
            by structural friction?
          </h1>

          <p className="text-lg text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            Sanagi Intelligence helps senior leaders understand the measurable cost of information friction — across meetings, information flow and workforce health — and where structural improvement is realistic.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNav('optimizer-input')}
              className="px-8 py-4 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:bg-opacity-90 transition-all text-sm"
            >
              Run The Optimizer™
            </button>
            <button
              onClick={() => onNav('methodology')}
              className="px-8 py-4 border border-brand-border text-white/60 font-medium rounded-xl hover:border-white/30 hover:text-white/80 transition-all text-sm"
            >
              View Methodology
            </button>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="border-t border-brand-border py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs text-white/30 uppercase tracking-widest text-center mb-12">What the platform measures</p>
          <div className="grid md:grid-cols-3 gap-6">
            <Pillar
              number="01"
              title="Capacity Friction"
              desc="The Optimizer™ estimates the annual cost of unproductive meetings, manual information flow and work-related illness — using conservative UK assumptions and your organisation's own inputs."
            />
            <Pillar
              number="02"
              title="Leadership Visibility"
              desc="The Visibility Diagnostic assesses how clearly leadership teams can see strategy, portfolio, delivery, risk and decisions — revealing where structural gaps may be creating coordination drag."
            />
            <Pillar
              number="03"
              title="Improvement Potential"
              desc="Scenario modelling explores what realistic structural improvements could release in capacity and cost — without exaggeration, presented as directional ranges rather than precise predictions."
            />
          </div>
        </div>
      </section>

      {/* Free experience summary */}
      <section className="border-t border-brand-border py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs text-brand-accent uppercase tracking-widest mb-4">Free Experience</p>
              <h2 className="text-3xl font-bold text-white mb-6">
                Two diagnostic tools, available immediately
              </h2>
              <p className="text-white/50 mb-8 leading-relaxed">
                The free experience is designed to give you a credible, data-led view of friction in under ten minutes. No registration required. Results update in real time.
              </p>
              <ul className="space-y-3">
                {[
                  'The Optimizer™ — annual capacity and cost estimate',
                  'Benchmark position against typical organisations',
                  'Scenario modelling — capacity that could be released',
                  'Leadership Visibility Diagnostic — 15 questions, five dimensions',
                  'Combined Intelligence Summary',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/60">
                    <span className="mt-0.5 text-brand-accent">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="border border-brand-border rounded-2xl p-6 bg-brand-card">
                <p className="text-xs text-white/30 uppercase tracking-widest mb-1">Free</p>
                <p className="text-2xl font-bold text-white mb-1">The Optimizer™</p>
                <p className="text-sm text-white/40">Capacity friction analysis with scenario modelling and benchmarking</p>
              </div>
              <div className="border border-brand-accent/20 rounded-2xl p-6 bg-brand-accent/5">
                <p className="text-xs text-brand-accent/60 uppercase tracking-widest mb-1">£195</p>
                <p className="text-2xl font-bold text-white mb-1">Intelligence Report</p>
                <p className="text-sm text-white/40">Board-style analysis combining optimizer outputs, diagnostic results and company intelligence signals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-brand-border py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Begin with The Optimizer™</h2>
          <p className="text-white/40 mb-8 text-sm">Takes under five minutes. Uses sensible defaults. Results are immediate.</p>
          <button
            onClick={() => onNav('optimizer-input')}
            className="px-10 py-4 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:bg-opacity-90 transition-all"
          >
            Start Free Analysis
          </button>
        </div>
      </section>
    </div>
  );
}

function Pillar({ number, title, desc }: { number: string; title: string; desc: string }) {
  return (
    <div className="border border-brand-border rounded-2xl p-6 bg-brand-card">
      <p className="text-3xl font-bold text-brand-accent/20 mb-4 tabular-nums">{number}</p>
      <h3 className="text-base font-semibold text-white mb-3">{title}</h3>
      <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
    </div>
  );
}
