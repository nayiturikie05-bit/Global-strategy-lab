import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { CONFLICT_CASE_STUDIES } from '../data/platformData';

interface StrategicStudiesLabProps {
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
  onNavigateToPeaceSim: () => void;
}

const TRAINING_MATRIX = [
  { area: 'Military History', activity: 'Analyze historical conflict causes, logistics, and post-war settlements' },
  { area: 'Geopolitics', activity: 'Evaluate regional alliances, trade corridors, and resource interdependence' },
  { area: 'Defense Economics', activity: 'Study public defense budgeting, parliamentary oversight, and procurement integrity' },
  { area: 'Peacekeeping', activity: 'Design civilian protection mandates and neutral humanitarian corridors' },
  { area: 'Diplomacy', activity: 'Practice interest-based treaty negotiation between fictional states' },
  { area: 'Crisis Management', activity: 'Coordinate emergency relief during floods, displacement, or supply shocks' },
  { area: 'International Law', activity: 'Apply Geneva Conventions and UN Charter Chapter VI peaceful settlement' },
  { area: 'Reconstruction', activity: 'Sequence judicial trust, schools, roads, and youth employment post-conflict' },
  { area: 'Intelligence Studies', activity: 'Audit open-source evidence reliability and filter misinformation bias' },
  { area: 'Strategic Leadership', activity: 'Practice ethical high-level governance under uncertainty' },
];

export const StrategicStudiesLab: React.FC<StrategicStudiesLabProps> = ({
  onOpenAiWithPrompt,
  onNavigateToPeaceSim,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState(CONFLICT_CASE_STUDIES[0].id);
  const selectedCase =
    CONFLICT_CASE_STUDIES.find((c) => c.id === selectedCaseId) || CONFLICT_CASE_STUDIES[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Laboratory 02 · War, Peace &amp; Strategic Studies
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Conflict History, International Law &amp; Peacebuilding
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Educational and analytical study of military history, international security, defense
            governance, humanitarian protection, and conflict prevention.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateToPeaceSim}
          className="px-4 py-2.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
        >
          Open Peace &amp; Diplomacy Simulator →
        </button>
      </div>

      {/* Educational & Humanitarian Mandate Notice */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
        <div className="text-sm text-slate-600 leading-relaxed">
          <strong className="text-navy-900">Educational &amp; Peacebuilding Mandate:</strong> All
          strategic studies modules focus strictly on historical comprehension, international
          humanitarian law, lawful institutional governance, conflict prevention, and civilian
          protection. Operational targeting or weapons guidance is excluded.
        </div>
      </div>

      {/* Case Studies Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-sm font-semibold text-navy-900 px-1">Historical &amp; Policy Case Archive</h2>
          {CONFLICT_CASE_STUDIES.map((cs) => {
            const active = cs.id === selectedCase.id;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setSelectedCaseId(cs.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  active
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-navy-900 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`text-xs ${active ? 'text-gold-400' : 'text-slate-500'}`}>
                  {cs.category} · {cs.era}
                </div>
                <div className="text-sm font-semibold mt-1 leading-snug">{cs.title}</div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{selectedCase.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCase.region}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCase.era}</span>
            </div>
            <h2 className="text-2xl font-semibold text-navy-900">{selectedCase.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">{selectedCase.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-navy-900">Structural Root Causes</h3>
              <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                {selectedCase.rootCauses.map((cause) => (
                  <li key={cause}>{cause}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-navy-900">Key Strategic Lessons</h3>
              <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                {selectedCase.keyLessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
            <div>
              <h3 className="text-xs font-semibold text-slate-500">Humanitarian Impact</h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {selectedCase.humanitarianImpact}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-500">Diplomatic &amp; Legal Resolution</h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {selectedCase.diplomaticResolution}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Sources: {selectedCase.sources}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenAiWithPrompt(
                  `Provide a deeper scholarly analysis of "${selectedCase.title}" (${selectedCase.era}). Compare competing historical interpretations, outline institutional peacebuilding lessons for contemporary Africa, and state data limitations.`,
                  'War & Strategic Studies Lab'
                )
              }
              className="px-4 py-2 bg-gold-100 hover:bg-gold-400/30 text-navy-900 border border-gold-500/30 text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Examine Case With Strategy AI</span>
            </button>
          </div>
        </article>
      </div>

      {/* 10 Training Areas Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-navy-900">
            Strategic Studies Competency Matrix
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Ten core analytical domains practiced across historical review and peace exercises.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4">Training Area</th>
                <th className="py-2.5 pl-4">Practical Analytical Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TRAINING_MATRIX.map((row) => (
                <tr key={row.area} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-medium text-navy-900 whitespace-nowrap">
                    {row.area}
                  </td>
                  <td className="py-2.5 pl-4 text-slate-600">{row.activity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
