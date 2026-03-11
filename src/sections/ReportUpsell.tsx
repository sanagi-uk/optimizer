import { useState } from 'react';
import type { AppSection, OptimizerResults, DiagnosticResults, BenchmarkResult } from '../types';
import { formatCurrency } from '../utils/calculations';
import { interpretDiagnosticScore } from '../utils/diagnostic';
import Card from '../components/Card';
import BenchmarkBadge from '../components/BenchmarkBadge';

interface Props {
  optimizerResults: OptimizerResults | null;
  diagnosticResults: DiagnosticResults | null;
  benchmarks: BenchmarkResult | null;
  onNav: (section: AppSection) => void;
}

export default function ReportUpsell({ optimizerResults, diagnosticResults, benchmarks, onNav }: Props) {
  const [companyName, setCompanyName] = useState('');
  const [companyDomain, setCompanyDomain] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const hasData = optimizerResults && diagnosticResults && benchmarks;
  const interpretation = diagnosticResults ? interpretDiagnosticScore(diagnosticResults.overallScore) : null;

  function handlePurchase() {
    if (!companyName) return;
    setSubmitted(true);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">Sanagi Intelligence Report</p>
        <h1 className="text-4xl font-bold text-white mb-4">
          Board-level intelligence.<br />Not a generic diagnostic.
        </h1>
        <p className="text-white/40 max-w-2xl leading-relaxed">
          The Intelligence Report is a structured analytical document combining your capacity analysis, leadership visibility assessment and company-specific intelligence signals.
        </p>
      </div>

      {submitted ? (
        <SubmittedState companyName={companyName} onNav={onNav} />
      ) : (
        <>
          {/* What's included */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div>
              <h2 className="text-lg font-bold text-white mb-6">What the report contains</h2>
              <div className="space-y-4">
                {[
                  {
                    n: '01',
                    title: 'Executive Summary',
                    desc: 'Capacity consumed, FTE equivalent, benchmark position, visibility score and realistic improvement range.',
                  },
                  {
                    n: '02',
                    title: 'Capacity Friction Analysis',
                    desc: 'Breakdown of the three friction sources with interpretation of which is dominant and what that typically indicates.',
                  },
                  {
                    n: '03',
                    title: 'Leadership Visibility Assessment',
                    desc: 'Summary of diagnostic results across five dimensions with explanation of where gaps appear structurally embedded.',
                  },
                  {
                    n: '04',
                    title: 'Benchmark Comparison',
                    desc: 'How this organisation compares on key friction and visibility dimensions relative to comparable organisations.',
                  },
                  {
                    n: '05',
                    title: 'Organisational Intelligence Signals',
                    desc: 'Structured observations drawn from public signals about complexity, workforce, transformation and coordination.',
                  },
                  {
                    n: '06',
                    title: 'Realistic Improvement Scenarios',
                    desc: 'Practical ranges — not performance projections — presented as directional opportunities rather than guarantees.',
                  },
                  {
                    n: '07',
                    title: 'Strategic Implications',
                    desc: 'What the results may mean for leadership effectiveness, coordination burden and decision speed.',
                  },
                  {
                    n: '08',
                    title: 'Recommended Next Step',
                    desc: 'A clear, unpressured signpost toward more structured evaluation or conversation.',
                  },
                ].map((item) => (
                  <div key={item.n} className="flex gap-4 items-start">
                    <span className="text-xs text-white/20 tabular-nums mt-0.5 flex-shrink-0 w-6">{item.n}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                      <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preview panel */}
            <div className="space-y-4">
              {hasData && (
                <Card accent>
                  <p className="text-xs text-brand-accent/60 uppercase tracking-widest mb-4">Your Data Summary</p>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Annual Capacity Consumed</span>
                      <span className="font-semibold text-white">{formatCurrency(optimizerResults.totalAnnualCost)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">FTE Equivalent</span>
                      <span className="font-semibold text-white">{optimizerResults.fteEquivalent.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-white/50">Overall Friction</span>
                      <BenchmarkBadge label={benchmarks.overallFriction} size="sm" />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Visibility Score</span>
                      <span className="font-semibold text-white">{diagnosticResults.overallScore}/100</span>
                    </div>
                    {interpretation && (
                      <div className="pt-2 border-t border-brand-border/50">
                        <p className="text-xs text-white/30">{interpretation.band}</p>
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {!hasData && (
                <Card>
                  <p className="text-sm text-white/40 mb-4">
                    Complete The Optimizer™ and Leadership Visibility Diagnostic first to include your data in the report.
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => onNav('optimizer-input')}
                      className="w-full py-2.5 border border-brand-border rounded-xl text-xs text-white/50 hover:text-white/70 hover:border-white/30 transition-all"
                    >
                      Run The Optimizer™ →
                    </button>
                    <button
                      onClick={() => onNav('diagnostic')}
                      className="w-full py-2.5 border border-brand-border rounded-xl text-xs text-white/50 hover:text-white/70 hover:border-white/30 transition-all"
                    >
                      Complete Diagnostic →
                    </button>
                  </div>
                </Card>
              )}

              {/* Purchase card */}
              <Card>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-white">£195</span>
                  <span className="text-white/30 text-sm">one-time</span>
                </div>
                <p className="text-sm font-semibold text-white mb-1">Sanagi Intelligence Report</p>
                <p className="text-xs text-white/40 mb-6">
                  Includes all eight sections outlined above. Delivered as a structured PDF document within 2 working days.
                </p>

                <div className="space-y-3 mb-6">
                  <input
                    type="text"
                    placeholder="Organisation name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-accent/50"
                  />
                  <input
                    type="text"
                    placeholder="Website domain (optional)"
                    value={companyDomain}
                    onChange={(e) => setCompanyDomain(e.target.value)}
                    className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-accent/50"
                  />
                </div>

                <button
                  onClick={handlePurchase}
                  disabled={!companyName}
                  className={`w-full py-4 rounded-xl font-semibold text-sm transition-all ${
                    companyName
                      ? 'bg-brand-accent text-brand-dark hover:bg-opacity-90'
                      : 'bg-brand-border text-white/30 cursor-not-allowed'
                  }`}
                >
                  Order Intelligence Report — £195
                </button>
                <p className="text-xs text-white/20 text-center mt-3">
                  We will be in contact within one working day to confirm payment and gather any additional context.
                </p>
              </Card>
            </div>
          </div>

          {/* Why it's different */}
          <div className="border-t border-brand-border pt-10">
            <h2 className="text-sm font-semibold text-white mb-6">What makes it different</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Not a generic report',
                  desc: 'Every report is based on your actual inputs, diagnostic responses and company-specific signals — not a template.',
                },
                {
                  title: 'Analytically grounded',
                  desc: 'Outputs are directional and clearly framed as estimates or observations — never inflated or fabricated.',
                },
                {
                  title: 'Built for leadership conversations',
                  desc: 'The format and language are calibrated for board and senior leadership — not middle management metrics.',
                },
              ].map((item) => (
                <div key={item.title} className="border border-brand-border rounded-xl p-5 bg-brand-card">
                  <p className="text-sm font-semibold text-white mb-2">{item.title}</p>
                  <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function SubmittedState({ companyName, onNav }: { companyName: string; onNav: (s: AppSection) => void }) {
  return (
    <div className="max-w-xl mx-auto text-center py-12">
      <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center mx-auto mb-6">
        <span className="text-brand-accent text-xl">✓</span>
      </div>
      <h2 className="text-2xl font-bold text-white mb-4">Request received</h2>
      <p className="text-white/50 mb-6 leading-relaxed">
        Thank you. We have received your request for an Intelligence Report for <strong className="text-white">{companyName}</strong>.
      </p>
      <p className="text-white/40 text-sm mb-8">
        We will be in contact within one working day to confirm payment details and gather any additional context needed to prepare the report.
      </p>
      <button
        onClick={() => onNav('combined-summary')}
        className="text-sm text-brand-accent underline hover:no-underline"
      >
        Return to your summary →
      </button>
    </div>
  );
}
