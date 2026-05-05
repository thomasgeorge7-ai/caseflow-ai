import React from 'react';
import { CheckCircle2, AlertCircle, ListChecks, Info, ArrowRightCircle } from 'lucide-react';

export interface CaseBreakdownProps {
  summary: string;
  issues: string[];
  actionPlan: string[];
  considerations: string[];
  nextSteps: string[];
}

const CaseBreakdown: React.FC<CaseBreakdownProps> = ({
  summary,
  issues,
  actionPlan,
  considerations,
  nextSteps,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <section>
        <div className="flex items-center gap-2 mb-2 text-primary-700">
          <Info className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Situation Summary</h3>
        </div>
        <p className="text-neutral-700 leading-relaxed bg-primary-50/50 p-4 rounded-xl border border-primary-100">
          {summary}
        </p>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-3 text-rose-700">
          <AlertCircle className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Key Issues Identified</h3>
        </div>
        <ul className="grid gap-2">
          {issues.map((issue, index) => (
            <li key={index} className="flex gap-3 bg-rose-50/50 p-3 rounded-lg border border-rose-100 text-neutral-700 text-sm">
              <span className="font-bold text-rose-500">{index + 1}.</span>
              {issue}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-3 text-indigo-700">
          <ListChecks className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Step-by-Step Action Plan</h3>
        </div>
        <div className="space-y-3">
          {actionPlan.map((step, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
              <div className="pt-1 text-neutral-700 text-sm">
                {step}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <section className="bg-amber-50/50 p-5 rounded-2xl border border-amber-100">
          <div className="flex items-center gap-2 mb-3 text-amber-700">
            <AlertCircle className="w-5 h-5" />
            <h3 className="font-semibold">Considerations & Risks</h3>
          </div>
          <ul className="space-y-2">
            {considerations.map((item, index) => (
              <li key={index} className="flex gap-2 text-sm text-neutral-700">
                <span className="text-amber-500">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100">
          <div className="flex items-center gap-2 mb-3 text-emerald-700">
            <ArrowRightCircle className="w-5 h-5" />
            <h3 className="font-semibold">Suggested Next Steps</h3>
          </div>
          <ul className="space-y-2">
            {nextSteps.map((step, index) => (
              <li key={index} className="flex gap-2 text-sm text-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                {step}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 pt-6 border-t border-neutral-100">
        <p className="text-[11px] text-neutral-400 italic text-center">
          Disclaimer: This breakdown is for educational purposes only. It is generated based on your input and does not constitute legal advice. Always consult with a qualified legal professional before taking action.
        </p>
      </div>
    </div>
  );
};

export default CaseBreakdown;
