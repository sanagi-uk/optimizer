export type OrgSizeBand = '50-99' | '100-249' | '250-499' | '500-999' | '1000+';

export interface OptimizerInputs {
  orgSizeBand: OrgSizeBand;
  headcountOverride: string;
  salarySetting: number;
  salaryOverride: string;
  weeklyMeetingHours: number;
  meetingWastePercent: number;
  weeklyInfoFlowHours: number;
  illnessDays: number;
}

export interface OptimizerResults {
  headcount: number;
  annualSalary: number;
  hourlyRate: number;
  annualMeetingCost: number;
  annualInfoFlowCost: number;
  annualIllnessCost: number;
  totalAnnualCost: number;
  costPerEmployee: number;
  totalHoursConsumed: number;
  fteEquivalent: number;
}

export interface ScenarioInputs {
  overallImprovement: number;
  meetingImprovement: number;
  infoFlowImprovement: number;
  illnessReduction: number;
}

export interface ScenarioResults {
  meetingReduction: number;
  infoFlowReduction: number;
  illnessReduction: number;
  totalCapacityReleased: number;
  hoursRegained: number;
  fteReleased: number;
  remainingCost: number;
}

export interface BenchmarkResult {
  meetingLoad: BenchmarkLabel;
  infoFlowOverhead: BenchmarkLabel;
  workforceHealth: BenchmarkLabel;
  overallFriction: BenchmarkLabel;
}

export type BenchmarkLabel = 'Below Typical' | 'Typical' | 'Above Typical' | 'High';

export interface DiagnosticAnswers {
  [questionId: number]: number; // 1-5 scale (1=Strongly Disagree, 5=Strongly Agree)
}

export interface DiagnosticResults {
  strategicVisibility: number;
  portfolioTransparency: number;
  deliveryVisibility: number;
  riskConstraintVisibility: number;
  decisionEffectiveness: number;
  overallScore: number;
}

export type AppSection =
  | 'landing'
  | 'optimizer-input'
  | 'optimizer-results'
  | 'diagnostic'
  | 'combined-summary'
  | 'report-upsell'
  | 'methodology';

export interface AppState {
  currentSection: AppSection;
  optimizerInputs: OptimizerInputs;
  optimizerResults: OptimizerResults | null;
  scenarioInputs: ScenarioInputs;
  benchmarkResult: BenchmarkResult | null;
  diagnosticAnswers: DiagnosticAnswers;
  diagnosticResults: DiagnosticResults | null;
  companyName: string;
  companyDomain: string;
}
