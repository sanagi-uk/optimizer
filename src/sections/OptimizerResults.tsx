import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import type { OptimizerInputs, OptimizerResults, ScenarioInputs, BenchmarkResult, AppSection } from '../types';
import { calculateScenario, formatCurrency, formatCurrencyFull, formatNumber } from '../utils/calculations';
import { StatCard } from '../components/Card';
import BenchmarkBadge from '../components/BenchmarkBadge';
import SliderInput from '../components/SliderInput';
import Card from '../components/Card';

interface Props {
  inputs: OptimizerInputs;
  results: OptimizerResults;
  scenario: ScenarioInputs;
  benchmarks: BenchmarkResult;
  onScenarioChange: (s: ScenarioInputs) => void;
  onNext: () => void;
  onNav: (section: AppSection) => void;
}

const CHART_COLORS = {
  meeting: '#3cff5a',
  infoFlow: '#60a5fa',
  illness: '#f59e0b',
};

export default function OptimizerResults({
  results,
  scenario,
  benchmarks,
  onScenarioChange,
  onNext,
}: Props) {
  const [useOverall, setUseOverall] = useState(true);
  const scenarioResults = calculateScenario(results, useOverall
    ? { ...scenario, meetingImprovement: 0, infoFlowImprovement: 0, illnessReduction: 0 }
    : { ...scenario, overallImprovement: 0 }
  );

  function setScenario<K extends keyof ScenarioInputs>(key: K, value: ScenarioInputs[K]) {
    onScenarioChange({ ...scenario, [key]: value });
  }

  const breakdownData = [
    { name: 'Meetings', value: Math.round(results.annualMeetingCost), color: CHART_COLORS.meeting },
    { name: 'Information Flow', value: Math.round(results.annualInfoFlowCost), color: CHART_COLORS.infoFlow },
    { name: 'Workforce Health', value: Math.round(results.annualIllnessCost), color: CHART_COLORS.illness },
  ];

  const comparisonData = [
    { name: 'Meetings', baseline: Math.round(results.annualMeetingCost), improved: Math.round(results.annualMeetingCost - scenarioResults.meetingReduction) },
    { name: 'Info Flow', baseline: Math.round(results.annualInfoFlowCost), improved: Math.round(results.annualInfoFlowCost - scenarioResults.infoFlowReduction) },
    { name: 'Health', baseline: Math.round(results.annualIllnessCost), improved: Math.round(results.annualIllnessCost - scenarioResults.illnessReduction) },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">The Optimizer™ — Results</p>
        <h1 className="text-3xl font-bold text-white mb-3">Annual Capacity Consumed by Information Friction</h1>
        <p className="text-white/40 max-w-2xl">
          This represents estimated organisational capacity currently consumed by structural friction in meetings, information flow and work-related illness.
        </p>
      </div>

      {/* Primary metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard
          label="Total Annual Capacity Consumed"
          value={formatCurrency(results.totalAnnualCost)}
          sub="Estimated annual cost"
          accent
        />
        <StatCard
          label="Cost Per Employee"
          value={formatCurrencyFull(results.costPerEmployee)}
          sub="Per person, per year"
        />
        <StatCard
          label="Total Hours Consumed"
          value={formatNumber(results.totalHoursConsumed)}
          sub="Working hours annually"
        />
        <StatCard
          label="FTE Equivalent"
          value={results.fteEquivalent.toFixed(1)}
          sub="Full-time equivalent roles"
        />
      </div>

      {/* Breakdown chart */}
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <Card>
          <h2 className="text-sm font-semibold text-white mb-6">Cost Breakdown by Source</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={breakdownData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => formatCurrency(v)}
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={70}
              />
              <Tooltip
                formatter={(v: unknown) => [formatCurrencyFull(v as number), '']}
                contentStyle={{ background: '#1a1d21', border: '1px solid #2a2d32', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {breakdownData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} fillOpacity={0.9} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-4 flex-wrap">
            {breakdownData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs text-white/50">
                <span className="w-2 h-2 rounded-sm" style={{ background: d.color }} />
                {d.name}: {formatCurrency(d.value)}
              </div>
            ))}
          </div>
        </Card>

        {/* Benchmark */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-6">Benchmark Position</h2>
          <p className="text-xs text-white/40 mb-5">
            How this organisation compares against typical ranges for organisations of a similar size.
          </p>
          <div className="space-y-4">
            <BenchmarkRow label="Meeting Load" badge={benchmarks.meetingLoad} />
            <BenchmarkRow label="Information Flow Overhead" badge={benchmarks.infoFlowOverhead} />
            <BenchmarkRow label="Workforce Health Impact" badge={benchmarks.workforceHealth} />
            <div className="border-t border-brand-border pt-4">
              <BenchmarkRow label="Overall Information Friction" badge={benchmarks.overallFriction} prominent />
            </div>
          </div>
        </Card>
      </div>

      {/* Scenario Modelling */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Scenario Modelling</h2>
            <p className="text-sm text-white/40 mt-1">Potential Capacity Released</p>
          </div>
          <div className="flex items-center gap-1 border border-brand-border rounded-xl p-1">
            <button
              onClick={() => setUseOverall(true)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${useOverall ? 'bg-brand-border text-white' : 'text-white/40 hover:text-white/60'}`}
            >
              Overall
            </button>
            <button
              onClick={() => setUseOverall(false)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${!useOverall ? 'bg-brand-border text-white' : 'text-white/40 hover:text-white/60'}`}
            >
              Individual
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            {useOverall ? (
              <div>
                <h3 className="text-sm font-semibold text-white mb-6">Overall Structural Improvement</h3>
                <div className="grid grid-cols-5 gap-2">
                  {[10, 20, 30, 40, 50].map((pct) => (
                    <button
                      key={pct}
                      onClick={() => setScenario('overallImprovement', pct)}
                      className={`py-3 rounded-xl border text-sm font-semibold transition-all ${
                        scenario.overallImprovement === pct
                          ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                          : 'border-brand-border text-white/50 hover:border-white/30'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
                <p className="text-xs text-white/30 mt-4">
                  Applies the same percentage reduction across meetings, information flow and workforce health.
                </p>
              </div>
            ) : (
              <div className="space-y-7">
                <SliderInput
                  label="Improvement in Meeting Effectiveness"
                  value={scenario.meetingImprovement}
                  min={0}
                  max={50}
                  step={5}
                  unit="%"
                  helper="Reducing unnecessary meetings or improving time spent in meetings."
                  onChange={(v) => setScenario('meetingImprovement', v)}
                />
                <SliderInput
                  label="Improvement in Information Flow"
                  value={scenario.infoFlowImprovement}
                  min={0}
                  max={50}
                  step={5}
                  unit="%"
                  helper="Reducing time spent on reports, updates and status consolidation."
                  onChange={(v) => setScenario('infoFlowImprovement', v)}
                />
                <SliderInput
                  label="Reduction in Work-Related Illness"
                  value={scenario.illnessReduction}
                  min={0}
                  max={50}
                  step={5}
                  unit="%"
                  helper="Reducing sickness absence through healthier organisational conditions."
                  onChange={(v) => setScenario('illnessReduction', v)}
                />
              </div>
            )}
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-white mb-6">Scenario Outputs</h3>
            <div className="space-y-4 mb-6">
              <ScenarioMetric
                label="Total Capacity Released"
                value={formatCurrencyFull(scenarioResults.totalCapacityReleased)}
                accent
              />
              <ScenarioMetric label="Hours Regained" value={formatNumber(scenarioResults.hoursRegained) + ' hrs'} />
              <ScenarioMetric label="FTE Equivalent Released" value={scenarioResults.fteReleased.toFixed(1)} />
              <ScenarioMetric label="Remaining Cost After Improvement" value={formatCurrencyFull(scenarioResults.remainingCost)} />
            </div>

            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={comparisonData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  formatter={(v: unknown) => [formatCurrencyFull(v as number), '']}
                  contentStyle={{ background: '#1a1d21', border: '1px solid #2a2d32', borderRadius: 8, fontSize: 11 }}
                  labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend
                  wrapperStyle={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', paddingTop: 8 }}
                  iconSize={8}
                />
                <Bar dataKey="baseline" name="Baseline" fill="rgba(255,255,255,0.1)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="improved" name="Improved" fill="#3cff5a" fillOpacity={0.8} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <p className="text-xs text-white/25 mt-3">
              These scenarios are illustrative and based on the assumptions entered above.
            </p>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center border border-brand-border rounded-2xl p-6 bg-brand-card">
        <div>
          <p className="text-sm font-semibold text-white">Continue to Leadership Visibility Diagnostic</p>
          <p className="text-xs text-white/40 mt-1">15 questions across five dimensions. Takes three minutes.</p>
        </div>
        <button
          onClick={onNext}
          className="px-8 py-3 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:bg-opacity-90 transition-all text-sm whitespace-nowrap"
        >
          Start Diagnostic →
        </button>
      </div>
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

function ScenarioMetric({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-brand-border pb-3 last:border-0 last:pb-0">
      <span className="text-xs text-white/40">{label}</span>
      <span className={`text-sm font-semibold tabular-nums ${accent ? 'text-brand-accent' : 'text-white'}`}>{value}</span>
    </div>
  );
}
