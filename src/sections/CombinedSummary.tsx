import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip
} from 'recharts';
import type { OptimizerResults, BenchmarkResult, DiagnosticResults, AppSection } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';
import { interpretDiagnosticScore, getWeakestCategories } from '../utils/diagnostic';
import BenchmarkBadge from '../components/BenchmarkBadge';
import Card, { StatCard } from '../components/Card';

interface Props {
  optimizerResults: OptimizerResults;
  benchmarks: BenchmarkResult;
  diagnosticResults: DiagnosticResults;
  onNav: (section: AppSection) => void;
}

export default function CombinedSummary({ optimizerResults, benchmarks, diagnosticResults, onNav }: Props) {
  const interpretation = interpretDiagnosticScore(diagnosticResults.overallScore);
  const weakestCategories = getWeakestCategories(diagnosticResults);

  const radarData = [
    { subject: 'Strategic\nVisibility', score: diagnosticResults.strategicVisibility },
    { subject: 'Portfolio\nTransparency', score: diagnosticResults.portfolioTransparency },
    { subject: 'Delivery\nVisibility', score: diagnosticResults.deliveryVisibility },
    { subject: 'Risk &\nConstraints', score: diagnosticResults.riskConstraintVisibility },
    { subject: 'Decision\nEffectiveness', score: diagnosticResults.decisionEffectiveness },
  ];

  const frictionSignals: string[] = [];
  if (benchmarks.meetingLoad === 'High' || benchmarks.meetingLoad === 'Above Typical') {
    frictionSignals.push('Meeting load is elevated — unproductive meeting time is a primary cost driver');
  }
  if (benchmarks.infoFlowOverhead === 'High' || benchmarks.infoFlowOverhead === 'Above Typical') {
    frictionSignals.push('Information flow overhead is high — manual reporting and status consolidation is consuming significant capacity');
  }
  if (benchmarks.workforceHealth === 'High' || benchmarks.workforceHealth === 'Above Typical') {
    frictionSignals.push('Workforce health impact is above typical — work-related illness is a material cost factor');
  }
  if (benchmarks.overallFriction === 'High') {
    frictionSignals.push('Overall information friction is at a high level relative to organisations of comparable size');
  }
  if (frictionSignals.length === 0) {
    frictionSignals.push('Overall friction levels are within typical ranges for this organisation size');
  }

  const visibilityGaps = weakestCategories.map(
    (cat) => `${cat} appears to be a structural gap based on diagnostic responses`
  );

  const improvementLow = Math.round(optimizerResults.totalAnnualCost * 0.1);
  const improvementHigh = Math.round(optimizerResults.totalAnnualCost * 0.3);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">Combined Intelligence Summary</p>
        <h1 className="text-3xl font-bold text-white mb-3">Your Organisational Friction Profile</h1>
        <p className="text-white/40 max-w-2xl leading-relaxed">
          A consolidated view of capacity consumed by structural friction and leadership visibility gaps — combining Optimizer outputs with your Diagnostic results.
        </p>
      </div>

      {/* Primary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Annual Capacity Consumed"
          value={formatCurrency(optimizerResults.totalAnnualCost)}
          sub="Estimated annual cost"
          accent
        />
        <StatCard
          label="FTE Equivalent"
          value={optimizerResults.fteEquivalent.toFixed(1)}
          sub="Full-time roles consumed"
        />
        <StatCard
          label="Hours Consumed"
          value={formatNumber(optimizerResults.totalHoursConsumed)}
          sub="Working hours annually"
        />
        <StatCard
          label="Visibility Score"
          value={`${diagnosticResults.overallScore}/100`}
          sub={interpretation.band}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Benchmark summary */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-5">Benchmark Position</h2>
          <div className="space-y-4">
            <BenchmarkRow label="Meeting Load" badge={benchmarks.meetingLoad} />
            <BenchmarkRow label="Information Flow Overhead" badge={benchmarks.infoFlowOverhead} />
            <BenchmarkRow label="Workforce Health Impact" badge={benchmarks.workforceHealth} />
            <div className="border-t border-brand-border pt-4">
              <BenchmarkRow label="Overall Information Friction" badge={benchmarks.overallFriction} prominent />
            </div>
          </div>
        </Card>

        {/* Radar chart */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-2">Leadership Visibility Profile</h2>
          <p className="text-xs text-white/40 mb-4">{interpretation.band}</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 9 }}
              />
              <Radar
                dataKey="score"
                stroke="#3cff5a"
                fill="#3cff5a"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{ background: '#1a1d21', border: '1px solid #2a2d32', borderRadius: 8, fontSize: 11 }}
                formatter={(v: unknown) => [`${v}/100`, 'Score']}
                labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
                itemStyle={{ color: '#fff' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Signals and gaps */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="text-sm font-semibold text-white mb-4">Top Friction Signals</h2>
          <ul className="space-y-3">
            {frictionSignals.slice(0, 3).map((signal, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                {signal}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="text-sm font-semibold text-white mb-4">Top Visibility Gaps</h2>
          <ul className="space-y-3">
            {visibilityGaps.map((gap, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                {gap}
              </li>
            ))}
          </ul>
          <div className="border-t border-brand-border mt-4 pt-4">
            <p className="text-xs text-white/40 mb-1">Visibility interpretation</p>
            <p className="text-sm text-white/60">{interpretation.text}</p>
          </div>
        </Card>
      </div>

      {/* Improvement range */}
      <Card accent>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-brand-accent/60 uppercase tracking-widest mb-2">Indicative Improvement Opportunity</p>
            <p className="text-3xl font-bold text-white">
              {formatCurrency(improvementLow)} – {formatCurrency(improvementHigh)}
            </p>
            <p className="text-sm text-white/40 mt-1">
              Realistic annual capacity release at 10–30% structural improvement. Directional range only.
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-white/30 mb-1">FTE equivalent range</p>
            <p className="text-xl font-bold text-white/80">
              {(optimizerResults.fteEquivalent * 0.1).toFixed(1)} – {(optimizerResults.fteEquivalent * 0.3).toFixed(1)}
            </p>
          </div>
        </div>
      </Card>

      {/* Report upsell bridge */}
      <div className="mt-8 border border-brand-border rounded-2xl p-8 bg-brand-card">
        <div className="max-w-2xl">
          <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">Sanagi Intelligence Report — £195</p>
          <h2 className="text-2xl font-bold text-white mb-4">
            From diagnostic to board-level intelligence
          </h2>
          <p className="text-white/50 mb-6 leading-relaxed">
            The Intelligence Report takes your Optimizer outputs and Diagnostic results further — adding a structured capacity friction analysis, benchmark comparison, company-specific intelligence signals and realistic improvement scenarios.
          </p>
          <p className="text-white/40 text-sm mb-6">
            It is designed to support leadership conversations where data-led clarity matters — without the noise of a generic benchmarking report.
          </p>
          <button
            onClick={() => onNav('report-upsell')}
            className="px-8 py-4 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:bg-opacity-90 transition-all text-sm"
          >
            View Intelligence Report →
          </button>
        </div>
      </div>

      {/* Next step */}
      <NextStepSection />
    </div>
  );
}

function BenchmarkRow({ label, badge, prominent = false }: { label: string; badge: any; prominent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${prominent ? 'font-semibold text-white' : 'text-white/60'}`}>{label}</span>
      <BenchmarkBadge label={badge} />
    </div>
  );
}

function NextStepSection() {
  return (
    <div className="mt-8 border-t border-brand-border pt-10">
      <p className="text-xs text-white/30 uppercase tracking-widest mb-8">Next Step – From Insight to Action</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-brand-border rounded-2xl p-6 bg-brand-card">
          <p className="text-sm font-semibold text-white mb-3">Book a 30-Minute Conversation</p>
          <p className="text-sm text-white/50 leading-relaxed mb-4">
            In this session we will review your results, pressure-test the assumptions, explore where friction is structurally embedded, and outline practical next steps.
          </p>
          <button className="text-xs text-brand-accent underline hover:no-underline transition-all">
            Get in touch →
          </button>
        </div>
        <div className="border border-brand-border rounded-2xl p-6 bg-brand-card">
          <p className="text-sm font-semibold text-white mb-3">Watch the Obeya Visual Systems Demonstration</p>
          <p className="text-sm text-white/50 leading-relaxed mb-3">
            If you would prefer to explore the concept first, you can watch a short recorded walkthrough showing how organisations redesign their leadership information systems using Obeya.
          </p>
          <ul className="space-y-1.5 mb-4">
            {[
              'How strategic and operational information is visualised as a connected system',
              'How organisations reduce meeting waste and coordination overhead',
              'How leaders gain faster visibility of risks, priorities and dependencies',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-white/40">
                <span className="mt-0.5 text-white/20">—</span>
                {item}
              </li>
            ))}
          </ul>
          <button className="text-xs text-brand-accent underline hover:no-underline transition-all">
            View demonstration →
          </button>
        </div>
      </div>
    </div>
  );
}
