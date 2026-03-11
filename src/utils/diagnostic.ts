import type { DiagnosticAnswers, DiagnosticResults } from '../types';

export const DIAGNOSTIC_QUESTIONS = [
  // Category 1: Strategic Visibility (Q1-3)
  { id: 1, category: 'Strategic Visibility', text: 'Are strategic priorities clearly visible across leadership teams?' },
  { id: 2, category: 'Strategic Visibility', text: 'Can leaders see progress against strategic outcomes in one place?' },
  { id: 3, category: 'Strategic Visibility', text: 'Are strategic priorities consistently understood across departments?' },
  // Category 2: Portfolio Transparency (Q4-6)
  { id: 4, category: 'Portfolio Transparency', text: 'Can leadership see the full portfolio of initiatives?' },
  { id: 5, category: 'Portfolio Transparency', text: 'Is capacity versus demand clearly visible?' },
  { id: 6, category: 'Portfolio Transparency', text: 'Are dependencies between initiatives visible?' },
  // Category 3: Delivery Visibility (Q7-9)
  { id: 7, category: 'Delivery Visibility', text: 'Can leaders see progress across major initiatives?' },
  { id: 8, category: 'Delivery Visibility', text: 'Are delivery risks surfaced early?' },
  { id: 9, category: 'Delivery Visibility', text: 'Are teams aligned around shared priorities?' },
  // Category 4: Risk and Constraint Visibility (Q10-12)
  { id: 10, category: 'Risk & Constraint Visibility', text: 'Do leadership teams see emerging risks early?' },
  { id: 11, category: 'Risk & Constraint Visibility', text: 'Are constraints escalated quickly enough?' },
  { id: 12, category: 'Risk & Constraint Visibility', text: 'Is cross-functional coordination clear?' },
  // Category 5: Decision Effectiveness (Q13-15)
  { id: 13, category: 'Decision Effectiveness', text: 'Do leadership meetings focus on decisions rather than updates?' },
  { id: 14, category: 'Decision Effectiveness', text: 'Is leadership time used effectively?' },
  { id: 15, category: 'Decision Effectiveness', text: 'Are decisions made with sufficient visibility?' },
];

export const SCALE_LABELS = [
  'Strongly Disagree',
  'Disagree',
  'Neutral',
  'Agree',
  'Strongly Agree',
];

function categoryScore(answers: DiagnosticAnswers, qIds: number[]): number {
  const total = qIds.reduce((sum, id) => sum + (answers[id] ?? 3), 0);
  // Max possible = 5 * count. Normalise to 0-100.
  return Math.round((total / (qIds.length * 5)) * 100);
}

export function calculateDiagnosticResults(answers: DiagnosticAnswers): DiagnosticResults {
  const strategicVisibility = categoryScore(answers, [1, 2, 3]);
  const portfolioTransparency = categoryScore(answers, [4, 5, 6]);
  const deliveryVisibility = categoryScore(answers, [7, 8, 9]);
  const riskConstraintVisibility = categoryScore(answers, [10, 11, 12]);
  const decisionEffectiveness = categoryScore(answers, [13, 14, 15]);

  const overallScore = Math.round(
    (strategicVisibility +
      portfolioTransparency +
      deliveryVisibility +
      riskConstraintVisibility +
      decisionEffectiveness) / 5
  );

  return {
    strategicVisibility,
    portfolioTransparency,
    deliveryVisibility,
    riskConstraintVisibility,
    decisionEffectiveness,
    overallScore,
  };
}

export function interpretDiagnosticScore(score: number): { band: string; text: string } {
  if (score >= 80) {
    return {
      band: 'High leadership visibility',
      text: 'Your responses indicate strong leadership visibility across strategic, portfolio and delivery dimensions. Maintaining this level of clarity requires ongoing investment in information systems and disciplined governance.',
    };
  }
  if (score >= 60) {
    return {
      band: 'Moderate visibility',
      text: 'Your responses suggest adequate visibility in some areas, but structural gaps likely exist in others. Leaders may be compensating through informal channels, meetings or manual consolidation – creating friction that is difficult to see but measurable in cost.',
    };
  }
  return {
    band: 'Structural visibility gaps',
    text: 'Your responses indicate material visibility gaps across leadership. This typically correlates with elevated coordination costs, slower decisions, and reactive rather than anticipatory leadership. Structural intervention is likely to release meaningful capacity.',
  };
}

export function getWeakestCategories(results: DiagnosticResults): string[] {
  const categories = [
    { name: 'Strategic Visibility', score: results.strategicVisibility },
    { name: 'Portfolio Transparency', score: results.portfolioTransparency },
    { name: 'Delivery Visibility', score: results.deliveryVisibility },
    { name: 'Risk & Constraint Visibility', score: results.riskConstraintVisibility },
    { name: 'Decision Effectiveness', score: results.decisionEffectiveness },
  ];
  return categories
    .sort((a, b) => a.score - b.score)
    .slice(0, 2)
    .map((c) => c.name);
}
