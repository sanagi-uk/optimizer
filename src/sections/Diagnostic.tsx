import type { DiagnosticAnswers, AppSection } from '../types';
import { DIAGNOSTIC_QUESTIONS, SCALE_LABELS } from '../utils/diagnostic';
import Card from '../components/Card';

interface Props {
  answers: DiagnosticAnswers;
  onChange: (answers: DiagnosticAnswers) => void;
  onComplete: () => void;
  onNav: (section: AppSection) => void;
}

const CATEGORIES = [
  'Strategic Visibility',
  'Portfolio Transparency',
  'Delivery Visibility',
  'Risk & Constraint Visibility',
  'Decision Effectiveness',
];

export default function Diagnostic({ answers, onChange, onComplete }: Props) {
  const allAnswered = DIAGNOSTIC_QUESTIONS.every((q) => answers[q.id] !== undefined);
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / DIAGNOSTIC_QUESTIONS.length) * 100;

  function setAnswer(questionId: number, value: number) {
    onChange({ ...answers, [questionId]: value });
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-8">
        <p className="text-xs text-brand-accent uppercase tracking-widest mb-3">Leadership Visibility Diagnostic</p>
        <h1 className="text-3xl font-bold text-white mb-3">Where does your leadership visibility stand?</h1>
        <p className="text-white/40 leading-relaxed mb-6">
          15 questions across five dimensions. Respond based on your honest assessment of current conditions across your leadership tier.
        </p>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-brand-border rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-accent rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-white/40 tabular-nums">{answeredCount} / {DIAGNOSTIC_QUESTIONS.length}</span>
        </div>
      </div>

      <div className="space-y-8">
        {CATEGORIES.map((category, catIndex) => {
          const questions = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === category);
          return (
            <Card key={category}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs text-white/30 tabular-nums">{String(catIndex + 1).padStart(2, '0')}</span>
                <h2 className="text-sm font-semibold text-white">{category}</h2>
              </div>
              <div className="space-y-6">
                {questions.map((q) => (
                  <div key={q.id}>
                    <p className="text-sm text-white/70 mb-3">{q.text}</p>
                    <div className="flex gap-2">
                      {SCALE_LABELS.map((label, idx) => {
                        const value = idx + 1;
                        const selected = answers[q.id] === value;
                        return (
                          <button
                            key={label}
                            onClick={() => setAnswer(q.id, value)}
                            title={label}
                            className={`flex-1 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                              selected
                                ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                                : 'border-brand-border text-white/30 hover:border-white/20 hover:text-white/50'
                            }`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-white/20">Strongly Disagree</span>
                      <span className="text-xs text-white/20">Strongly Agree</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-8 pt-4">
        {!allAnswered && (
          <p className="text-xs text-white/30">{DIAGNOSTIC_QUESTIONS.length - answeredCount} questions remaining</p>
        )}
        <div className="ml-auto">
          <button
            onClick={onComplete}
            disabled={!allAnswered}
            className={`px-10 py-4 font-semibold rounded-xl transition-all text-sm ${
              allAnswered
                ? 'bg-brand-accent text-brand-dark hover:bg-opacity-90'
                : 'bg-brand-border text-white/30 cursor-not-allowed'
            }`}
          >
            View Results →
          </button>
        </div>
      </div>
    </div>
  );
}
