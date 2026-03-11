import { useState, useCallback } from 'react';
import type { AppSection, OptimizerInputs, ScenarioInputs, DiagnosticAnswers } from './types';
import { calculateResults } from './utils/calculations';
import { calculateBenchmarks } from './utils/benchmarks';
import { calculateDiagnosticResults } from './utils/diagnostic';
import Nav from './components/Nav';
import Landing from './sections/Landing';
import OptimizerInput from './sections/OptimizerInput';
import OptimizerResults from './sections/OptimizerResults';
import Diagnostic from './sections/Diagnostic';
import CombinedSummary from './sections/CombinedSummary';
import ReportUpsell from './sections/ReportUpsell';
import Methodology from './sections/Methodology';

const DEFAULT_INPUTS: OptimizerInputs = {
  orgSizeBand: '250-499',
  headcountOverride: '',
  salarySetting: 30000,
  salaryOverride: '',
  weeklyMeetingHours: 8,
  meetingWastePercent: 30,
  weeklyInfoFlowHours: 5,
  illnessDays: 7.8,
};

const DEFAULT_SCENARIO: ScenarioInputs = {
  overallImprovement: 20,
  meetingImprovement: 20,
  infoFlowImprovement: 20,
  illnessReduction: 20,
};

export default function App() {
  const [section, setSection] = useState<AppSection>('landing');
  const [inputs, setInputs] = useState<OptimizerInputs>(DEFAULT_INPUTS);
  const [scenario, setScenario] = useState<ScenarioInputs>(DEFAULT_SCENARIO);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<DiagnosticAnswers>({});
  const [completedOptimizer, setCompletedOptimizer] = useState(false);
  const [completedDiagnostic, setCompletedDiagnostic] = useState(false);

  const optimizerResults = calculateResults(inputs);
  const benchmarks = calculateBenchmarks(inputs, optimizerResults);
  const diagnosticResults = completedDiagnostic
    ? calculateDiagnosticResults(diagnosticAnswers)
    : null;

  const navigate = useCallback((s: AppSection) => {
    setSection(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  function handleOptimizerNext() {
    setCompletedOptimizer(true);
    navigate('optimizer-results');
  }

  function handleDiagnosticComplete() {
    setCompletedDiagnostic(true);
    navigate('combined-summary');
  }

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans">
      <Nav
        current={section}
        completedOptimizer={completedOptimizer}
        completedDiagnostic={completedDiagnostic}
        onNav={navigate}
      />
      <main className="pt-14">
        {section === 'landing' && (
          <Landing onNav={navigate} />
        )}
        {section === 'optimizer-input' && (
          <OptimizerInput
            inputs={inputs}
            onChange={setInputs}
            onNext={handleOptimizerNext}
            onNav={navigate}
          />
        )}
        {section === 'optimizer-results' && (
          <OptimizerResults
            inputs={inputs}
            results={optimizerResults}
            scenario={scenario}
            benchmarks={benchmarks}
            onScenarioChange={setScenario}
            onNext={() => navigate('diagnostic')}
            onNav={navigate}
          />
        )}
        {section === 'diagnostic' && (
          <Diagnostic
            answers={diagnosticAnswers}
            onChange={setDiagnosticAnswers}
            onComplete={handleDiagnosticComplete}
            onNav={navigate}
          />
        )}
        {section === 'combined-summary' && diagnosticResults && (
          <CombinedSummary
            optimizerResults={optimizerResults}
            benchmarks={benchmarks}
            diagnosticResults={diagnosticResults}
            onNav={navigate}
          />
        )}
        {section === 'combined-summary' && !diagnosticResults && (
          <div className="max-w-xl mx-auto px-6 py-24 text-center">
            <p className="text-white/40 mb-6">Complete the Leadership Visibility Diagnostic to view your combined summary.</p>
            <button
              onClick={() => navigate('diagnostic')}
              className="px-8 py-3 bg-brand-accent text-brand-dark font-semibold rounded-xl text-sm"
            >
              Start Diagnostic →
            </button>
          </div>
        )}
        {section === 'report-upsell' && (
          <ReportUpsell
            optimizerResults={completedOptimizer ? optimizerResults : null}
            diagnosticResults={diagnosticResults}
            benchmarks={completedOptimizer ? benchmarks : null}
            onNav={navigate}
          />
        )}
        {section === 'methodology' && (
          <Methodology />
        )}
      </main>
    </div>
  );
}
