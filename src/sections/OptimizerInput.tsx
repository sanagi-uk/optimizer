import { useState } from 'react';
import type { OptimizerInputs, AppSection, OrgSizeBand } from '../types';
import { SALARY_OPTIONS } from '../utils/calculations';
import SliderInput from '../components/SliderInput';
import Card from '../components/Card';

interface Props {
  inputs: OptimizerInputs;
  onChange: (inputs: OptimizerInputs) => void;
  onNext: () => void;
  onNav: (section: AppSection) => void;
}

const ORG_BANDS: { label: string; value: OrgSizeBand }[] = [
  { label: '50–99', value: '50-99' },
  { label: '100–249', value: '100-249' },
  { label: '250–499', value: '250-499' },
  { label: '500–999', value: '500-999' },
  { label: '1,000+', value: '1000+' },
];

export default function OptimizerInput({ inputs, onChange, onNext }: Props) {
  const [showHeadcountOverride, setShowHeadcountOverride] = useState(!!inputs.headcountOverride);
  const [showSalaryOverride, setShowSalaryOverride] = useState(!!inputs.salaryOverride);

  function set<K extends keyof OptimizerInputs>(key: K, value: OptimizerInputs[K]) {
    onChange({ ...inputs, [key]: value });
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">The Optimizer™</p>
        <h1 className="text-3xl font-bold text-white mb-3">Capacity Friction Analysis</h1>
        <p className="text-white/40 leading-relaxed">
          Enter your organisation's details below. Conservative defaults are pre-set — you can adjust each input or leave as-is for a quick result.
        </p>
      </div>

      <div className="space-y-6">
        {/* Organisation Size */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-4">Organisation Size</h2>
          <div className="grid grid-cols-5 gap-2 mb-4">
            {ORG_BANDS.map((band) => (
              <button
                key={band.value}
                onClick={() => set('orgSizeBand', band.value)}
                className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
                  inputs.orgSizeBand === band.value
                    ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                    : 'border-brand-border text-white/50 hover:border-white/30 hover:text-white/70'
                }`}
              >
                {band.label}
              </button>
            ))}
          </div>
          {!showHeadcountOverride ? (
            <button
              onClick={() => setShowHeadcountOverride(true)}
              className="text-xs text-white/30 hover:text-white/50 underline transition-colors"
            >
              Enter exact headcount instead
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <input
                type="number"
                placeholder="Exact headcount"
                value={inputs.headcountOverride}
                onChange={(e) => set('headcountOverride', e.target.value)}
                className="flex-1 bg-brand-dark border border-brand-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-accent/50"
              />
              <button
                onClick={() => { setShowHeadcountOverride(false); set('headcountOverride', ''); }}
                className="text-xs text-white/30 hover:text-white/50"
              >
                Clear
              </button>
            </div>
          )}
        </Card>

        {/* Average Annual Salary */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-4">Average Annual Salary</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
            {SALARY_OPTIONS.map((salary) => (
              <button
                key={salary}
                onClick={() => { set('salarySetting', salary); set('salaryOverride', ''); }}
                className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
                  inputs.salarySetting === salary && !inputs.salaryOverride
                    ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                    : 'border-brand-border text-white/50 hover:border-white/30 hover:text-white/70'
                }`}
              >
                £{(salary / 1000).toFixed(0)}k
              </button>
            ))}
          </div>
          {!showSalaryOverride ? (
            <button
              onClick={() => setShowSalaryOverride(true)}
              className="text-xs text-white/30 hover:text-white/50 underline transition-colors"
            >
              Enter custom average salary
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 text-sm">£</span>
                <input
                  type="number"
                  placeholder="Custom salary"
                  value={inputs.salaryOverride}
                  onChange={(e) => set('salaryOverride', e.target.value)}
                  className="w-full bg-brand-dark border border-brand-border rounded-xl pl-8 pr-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-accent/50"
                />
              </div>
              <button
                onClick={() => { setShowSalaryOverride(false); set('salaryOverride', ''); }}
                className="text-xs text-white/30 hover:text-white/50"
              >
                Clear
              </button>
            </div>
          )}
          <p className="text-xs text-white/30 mt-3">Default is £30,000 to keep the model conservative.</p>
        </Card>

        {/* Meeting Hours */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-6">Meeting & Information Flow</h2>
          <div className="space-y-8">
            <SliderInput
              label="Average Weekly Meeting Hours"
              value={inputs.weeklyMeetingHours}
              min={0}
              max={25}
              unit=" hrs"
              helper="Average time spent in meetings each week."
              onChange={(v) => set('weeklyMeetingHours', v)}
            />
            <SliderInput
              label="Meetings That Do Not Materially Move Work Forward"
              value={inputs.meetingWastePercent}
              min={10}
              max={60}
              step={5}
              unit="%"
              helper="A conservative estimate of meeting time that does not meaningfully advance decisions, clarity or delivery."
              onChange={(v) => set('meetingWastePercent', v)}
            />
            <SliderInput
              label="Weekly Hours Managing Information Flow"
              value={inputs.weeklyInfoFlowHours}
              min={0}
              max={15}
              unit=" hrs"
              helper="Time spent preparing reports, building slide decks, consolidating updates, responding to status requests or searching for information. Excludes time already counted in meetings."
              onChange={(v) => set('weeklyInfoFlowHours', v)}
            />
          </div>
        </Card>

        {/* Illness Days */}
        <Card>
          <h2 className="text-sm font-semibold text-white mb-4">Workforce Health</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-white/80">Work-Related Illness Days Per Year</label>
              <span className="text-sm font-semibold text-brand-accent tabular-nums">{inputs.illnessDays} days</span>
            </div>
            <p className="text-xs text-white/40">Based on UK Office for National Statistics averages.</p>
            <input
              type="number"
              min={0}
              max={30}
              step={0.1}
              value={inputs.illnessDays}
              onChange={(e) => set('illnessDays', parseFloat(e.target.value) || 0)}
              className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent/50"
            />
          </div>
        </Card>

        <div className="flex justify-end pt-2">
          <button
            onClick={onNext}
            className="px-10 py-4 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:bg-opacity-90 transition-all"
          >
            Calculate Results →
          </button>
        </div>
      </div>
    </div>
  );
}
