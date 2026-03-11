import type { BenchmarkLabel, BenchmarkResult, OrgSizeBand, OptimizerInputs, OptimizerResults } from '../types';

function getBenchmarkLabel(value: number, thresholds: [number, number, number]): BenchmarkLabel {
  if (value < thresholds[0]) return 'Below Typical';
  if (value < thresholds[1]) return 'Typical';
  if (value < thresholds[2]) return 'Above Typical';
  return 'High';
}

// Cost per employee benchmarks by org size band
const COST_PER_EMPLOYEE_HIGH: Record<OrgSizeBand, number> = {
  '50-99': 12000,
  '100-249': 11000,
  '250-499': 10500,
  '500-999': 10000,
  '1000+': 9500,
};

export function calculateBenchmarks(
  inputs: OptimizerInputs,
  results: OptimizerResults
): BenchmarkResult {
  // Meeting load benchmark (weekly hours total)
  const meetingLoad = getBenchmarkLabel(inputs.weeklyMeetingHours, [7, 11, 15]);

  // Info flow overhead benchmark (weekly hours)
  const infoFlowOverhead = getBenchmarkLabel(inputs.weeklyInfoFlowHours, [4, 6, 9]);

  // Workforce health benchmark (illness days)
  const workforceHealth = getBenchmarkLabel(inputs.illnessDays, [5, 8, 10]);

  // Overall friction benchmark (cost per employee vs band)
  const highThreshold = COST_PER_EMPLOYEE_HIGH[inputs.orgSizeBand];
  const overallFriction = getBenchmarkLabel(results.costPerEmployee, [
    highThreshold * 0.5,
    highThreshold * 0.75,
    highThreshold,
  ]);

  return {
    meetingLoad,
    infoFlowOverhead,
    workforceHealth,
    overallFriction,
  };
}

export function benchmarkColor(label: BenchmarkLabel): string {
  switch (label) {
    case 'Below Typical': return '#3cff5a';
    case 'Typical': return '#a3e635';
    case 'Above Typical': return '#f59e0b';
    case 'High': return '#ef4444';
  }
}

export function benchmarkScore(label: BenchmarkLabel): number {
  switch (label) {
    case 'Below Typical': return 1;
    case 'Typical': return 2;
    case 'Above Typical': return 3;
    case 'High': return 4;
  }
}
