import Card from '../components/Card';

export default function Methodology() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">Transparency</p>
        <h1 className="text-3xl font-bold text-white mb-3">Methodology & Conservative Assumptions</h1>
        <p className="text-white/40 leading-relaxed">
          The Optimizer™ is built on conservative, UK-grounded assumptions. This page explains the model in full — what it measures, what assumptions it uses, and how results should be interpreted.
        </p>
      </div>

      <div className="space-y-6">
        <Section title="What The Optimizer™ Measures">
          <p>The Optimizer™ estimates the annual organisational capacity consumed by three sources of structural information friction:</p>
          <ul className="mt-3 space-y-2">
            <Li>Unproductive meeting time — the proportion of weekly meeting hours that do not materially advance decisions, clarity or delivery</Li>
            <Li>Information flow overhead — time spent consolidating updates, preparing reports, building status slide decks and searching for information</Li>
            <Li>Work-related illness — sickness absence attributable to work-related conditions, based on UK ONS averages</Li>
          </ul>
          <p className="mt-3">
            The model does not attempt to capture all sources of organisational waste. It is scoped deliberately to information and coordination-related friction, which is the area most directly addressed through structural leadership intervention.
          </p>
        </Section>

        <Section title="Working Assumptions">
          <div className="space-y-3">
            <Assumption label="Working weeks per year" value="46" note="Allows for public holidays and typical leave." />
            <Assumption label="Working hours per week" value="37.5" note="Standard UK full-time working week." />
            <Assumption label="Annual working hours" value="1,725" note="46 × 37.5. Used as the denominator for hourly rate calculations." />
            <Assumption label="Default average salary" value="£30,000" note="Conservative UK average. Users should adjust to their actual average." />
            <Assumption label="Default meeting hours" value="8 per week" note="Midpoint for a typical professional worker. Adjustable." />
            <Assumption label="Default meeting waste" value="30%" note="Conservative estimate of unproductive meeting time. Research suggests this figure is often higher." />
            <Assumption label="Default information flow" value="5 hours per week" note="Time outside meetings spent on status, reporting and information retrieval." />
            <Assumption label="Default illness days" value="7.8 per year" note="Based on UK ONS average work-related illness absence." />
          </div>
        </Section>

        <Section title="Calculation Formulas">
          <div className="space-y-4 font-mono text-sm">
            <Formula
              label="Hourly Rate"
              formula="Annual Salary ÷ 1,725"
            />
            <Formula
              label="Unproductive Weekly Meeting Hours"
              formula="Weekly Meeting Hours × (Meeting Waste % ÷ 100)"
            />
            <Formula
              label="Annual Meeting Cost"
              formula="Unproductive Weekly Meeting Hours × Hourly Rate × Headcount × 46"
            />
            <Formula
              label="Annual Information Flow Cost"
              formula="Weekly Information Flow Hours × Hourly Rate × Headcount × 46"
            />
            <Formula
              label="Illness Hours Per Employee"
              formula="Illness Days × 7.5"
            />
            <Formula
              label="Annual Illness Cost"
              formula="Illness Hours Per Employee × Hourly Rate × Headcount"
            />
            <Formula
              label="Total Annual Capacity Consumed"
              formula="Meeting Cost + Information Flow Cost + Illness Cost"
            />
            <Formula
              label="Cost Per Employee"
              formula="Total Annual Cost ÷ Headcount"
            />
            <Formula
              label="Total Hours Consumed"
              formula="Total Annual Cost ÷ Hourly Rate"
            />
            <Formula
              label="FTE Equivalent"
              formula="Total Hours Consumed ÷ 1,725"
            />
          </div>
        </Section>

        <Section title="Scenario Modelling">
          <p>Scenario modelling estimates what capacity could be released if structural improvements were made.</p>
          <div className="mt-3 space-y-3 font-mono text-sm">
            <Formula label="Meeting Reduction" formula="Annual Meeting Cost × Improvement %" />
            <Formula label="Information Flow Reduction" formula="Annual Info Flow Cost × Improvement %" />
            <Formula label="Illness Reduction" formula="Annual Illness Cost × Reduction %" />
            <Formula label="Total Capacity Released" formula="Sum of all three reductions" />
            <Formula label="Hours Regained" formula="Total Capacity Released ÷ Hourly Rate" />
            <Formula label="FTE Released" formula="Hours Regained ÷ 1,725" />
          </div>
          <p className="mt-3 text-white/40 text-sm">
            Scenario outputs are illustrative. They represent the mathematical implication of applying the selected improvement percentages to the estimated costs. They do not constitute a performance forecast or guarantee.
          </p>
        </Section>

        <Section title="Benchmark Logic">
          <p>Benchmark positions compare user inputs and calculated outputs against conservative internal thresholds.</p>
          <div className="mt-4 space-y-4">
            <BenchmarkTable
              title="Meeting Load (weekly hours total)"
              rows={[
                ['Below Typical', 'Under 7 hours'],
                ['Typical', '7–10 hours'],
                ['Above Typical', '11–14 hours'],
                ['High', '15 hours or more'],
              ]}
            />
            <BenchmarkTable
              title="Information Flow Overhead (weekly hours)"
              rows={[
                ['Below Typical', 'Under 4 hours'],
                ['Typical', '4–5 hours'],
                ['Above Typical', '6–8 hours'],
                ['High', '9 hours or more'],
              ]}
            />
            <BenchmarkTable
              title="Workforce Health Impact (illness days)"
              rows={[
                ['Below Typical', 'Under 5 days'],
                ['Typical', '5–8 days'],
                ['Above Typical', '8–10 days'],
                ['High', 'Over 10 days'],
              ]}
            />
            <p className="text-sm text-white/40">
              Overall Information Friction is benchmarked by comparing cost per employee against expected ranges for the selected organisation size band. Thresholds vary by band to reflect structural differences in coordination complexity at different scales.
            </p>
          </div>
        </Section>

        <Section title="Leadership Visibility Diagnostic — Scoring">
          <p>The diagnostic uses a 1–5 agreement scale (1 = Strongly Disagree, 5 = Strongly Agree) across 15 questions in five categories.</p>
          <p className="mt-3">Each category score is calculated as the sum of its three question scores divided by the maximum possible (15), expressed as a percentage out of 100.</p>
          <p className="mt-3">The Overall Leadership Visibility Score is the mean of the five category scores.</p>
          <div className="mt-4 space-y-2">
            <BandRow band="80–100" label="High leadership visibility" />
            <BandRow band="60–79" label="Moderate visibility" />
            <BandRow band="Below 60" label="Structural visibility gaps" />
          </div>
          <p className="mt-3 text-sm text-white/40">
            The diagnostic is a self-assessment instrument. Results reflect leadership perception rather than independently verified operational data. They should be treated as directional indicators.
          </p>
        </Section>

        <Section title="Organisational Intelligence Signals">
          <p>
            The Sanagi Intelligence Report incorporates structured signals drawn from publicly available information about the organisation. These signals are interpreted through the lens of information friction, coordination complexity and leadership visibility.
          </p>
          <p className="mt-3">
            Intelligence signals are framed as observations or hypotheses — not definitive facts — unless a specific, verifiable source is cited. They are designed to contextualise the quantitative outputs with directional organisational intelligence.
          </p>
          <p className="mt-3">
            Signal categories include: organisational complexity, growth and restructuring signals, hiring and workforce patterns, transformation indicators, market pressure signals and coordination-related public statements.
          </p>
          <p className="mt-3 text-white/40 text-sm">
            These observations are intended to enrich analytical thinking, not to make authoritative claims about the organisation.
          </p>
        </Section>

        <Section title="General Limitations">
          <ul className="space-y-2">
            <Li>The model uses midpoint values for organisation size bands — users with known headcount should use the exact headcount override for greater accuracy.</Li>
            <Li>All costs are labour-cost proxies only. They do not capture opportunity costs, management overhead, decision latency or coordination failures that do not appear in time use.</Li>
            <Li>The model does not distinguish between different types of work or role levels. Applying a single average salary across the whole organisation may over or understate friction costs in organisations with very wide salary distributions.</Li>
            <Li>Illness costs are based on ONS UK averages and may not reflect your organisation's actual absence data.</Li>
            <Li>Results should be treated as directional estimates suitable for framing leadership conversations, not as precise financial calculations.</Li>
          </ul>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <h2 className="text-base font-semibold text-white mb-4">{title}</h2>
      <div className="text-sm text-white/50 leading-relaxed space-y-2">{children}</div>
    </Card>
  );
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="text-white/20 mt-0.5 flex-shrink-0">—</span>
      <span>{children}</span>
    </li>
  );
}

function Assumption({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="flex gap-4 items-start border-b border-brand-border pb-3 last:border-0 last:pb-0">
      <div className="w-40 flex-shrink-0">
        <p className="text-white/60 text-xs">{label}</p>
      </div>
      <div>
        <p className="text-white text-sm font-medium">{value}</p>
        <p className="text-white/30 text-xs mt-0.5">{note}</p>
      </div>
    </div>
  );
}

function Formula({ label, formula }: { label: string; formula: string }) {
  return (
    <div className="border border-brand-border rounded-xl p-3">
      <p className="text-xs text-white/30 mb-1 font-sans">{label}</p>
      <p className="text-white/70">{formula}</p>
    </div>
  );
}

function BenchmarkTable({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <p className="text-xs text-white/50 font-medium mb-2">{title}</p>
      <div className="border border-brand-border rounded-xl overflow-hidden">
        {rows.map(([band, range]) => (
          <div key={band} className="flex items-center justify-between px-4 py-2 border-b border-brand-border last:border-0">
            <span className="text-xs text-white/60">{band}</span>
            <span className="text-xs text-white/40">{range}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BandRow({ band, label }: { band: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-brand-accent tabular-nums w-20 text-xs">{band}</span>
      <span className="text-white/50">{label}</span>
    </div>
  );
}
