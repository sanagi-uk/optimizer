import type {
  OptimizerInputs,
  OptimizerResults,
  OrgSizeBand,
  ScenarioInputs,
  ScenarioResults,
} from '../types';

export const ORG_SIZE_MIDPOINTS: Record<OrgSizeBand, number> = {
  '50-99': 75,
  '100-249': 175,
  '250-499': 375,
  '500-999': 750,
  '1000+': 1250,
};

export const SALARY_OPTIONS = [30000, 40000, 50000, 60000, 75000, 100000];
export const WORKING_WEEKS = 46;
export const WORKING_HOURS_PER_WEEK = 37.5;
export const ANNUAL_HOURS = 1725;

export function getHeadcount(inputs: OptimizerInputs): number {
  const override = parseInt(inputs.headcountOverride, 10);
  if (!isNaN(override) && override > 0) return override;
  return ORG_SIZE_MIDPOINTS[inputs.orgSizeBand];
}

export function getAnnualSalary(inputs: OptimizerInputs): number {
  const override = parseInt(inputs.salaryOverride, 10);
  if (!isNaN(override) && override > 0) return override;
  return inputs.salarySetting;
}

export function calculateResults(inputs: OptimizerInputs): OptimizerResults {
  const headcount = getHeadcount(inputs);
  const annualSalary = getAnnualSalary(inputs);
  const hourlyRate = annualSalary / ANNUAL_HOURS;

  const unproductiveWeeklyMeetingHours =
    inputs.weeklyMeetingHours * (inputs.meetingWastePercent / 100);

  const annualMeetingCost =
    unproductiveWeeklyMeetingHours * hourlyRate * headcount * WORKING_WEEKS;

  const annualInfoFlowCost =
    inputs.weeklyInfoFlowHours * hourlyRate * headcount * WORKING_WEEKS;

  const illnessHoursPerEmployee = inputs.illnessDays * 7.5;
  const annualIllnessCost = illnessHoursPerEmployee * hourlyRate * headcount;

  const totalAnnualCost = annualMeetingCost + annualInfoFlowCost + annualIllnessCost;
  const costPerEmployee = totalAnnualCost / headcount;
  const totalHoursConsumed = totalAnnualCost / hourlyRate;
  const fteEquivalent = totalHoursConsumed / ANNUAL_HOURS;

  return {
    headcount,
    annualSalary,
    hourlyRate,
    annualMeetingCost,
    annualInfoFlowCost,
    annualIllnessCost,
    totalAnnualCost,
    costPerEmployee,
    totalHoursConsumed,
    fteEquivalent,
  };
}

export function calculateScenario(
  results: OptimizerResults,
  scenario: ScenarioInputs
): ScenarioResults {
  const overallFactor = scenario.overallImprovement / 100;

  const effectiveMeetingPct = overallFactor > 0
    ? overallFactor
    : scenario.meetingImprovement / 100;
  const effectiveInfoPct = overallFactor > 0
    ? overallFactor
    : scenario.infoFlowImprovement / 100;
  const effectiveIllnessPct = overallFactor > 0
    ? overallFactor
    : scenario.illnessReduction / 100;

  const meetingReduction = results.annualMeetingCost * effectiveMeetingPct;
  const infoFlowReduction = results.annualInfoFlowCost * effectiveInfoPct;
  const illnessReduction = results.annualIllnessCost * effectiveIllnessPct;

  const totalCapacityReleased = meetingReduction + infoFlowReduction + illnessReduction;
  const hoursRegained = totalCapacityReleased / results.hourlyRate;
  const fteReleased = hoursRegained / ANNUAL_HOURS;
  const remainingCost = results.totalAnnualCost - totalCapacityReleased;

  return {
    meetingReduction,
    infoFlowReduction,
    illnessReduction,
    totalCapacityReleased,
    hoursRegained,
    fteReleased,
    remainingCost,
  };
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `£${(value / 1_000_000).toFixed(1)}m`;
  }
  return `£${Math.round(value).toLocaleString('en-GB')}`;
}

export function formatCurrencyFull(value: number): string {
  return `£${Math.round(value).toLocaleString('en-GB')}`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-GB');
}
