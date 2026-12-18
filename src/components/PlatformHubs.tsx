import React, { useState } from 'react';
import { Award, Briefcase, CheckCircle2, FileText, Shield } from 'lucide-react';
import {
  CAREER_OPPORTUNITIES,
  RESEARCH_PUBLICATIONS,
  SUBSCRIPTION_PLANS,
  TRAINING_COURSES,
} from '../data/platformData';
import type { PolicyBriefResponse } from '../types';

/* 1. Research Library */
export const ResearchLibraryView: React.FC<{
  savedBriefs: PolicyBriefResponse[];
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
}> = ({ savedBriefs, onOpenAiWithPrompt }) => {
  const [labFilter, setLabFilter] = useState<'all' | 'Economic Lab' | 'Strategic Studies' | 'Future Lab'>('all');

  const pubs = RESEARCH_PUBLICATIONS.filter(
    (p) => labFilter === 'all' || p.lab === labFilter
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">Research &amp; Policy Archive</div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Research Library &amp; Saved Briefs
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Peer-reviewed institutional briefs and user-authored reports with documented assumptions.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {(['all', 'Economic Lab', 'Strategic Studies', 'Future Lab'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setLabFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                labFilter === tab ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {tab === 'all' ? 'All Labs' : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pubs.map((pub) => (
          <article key={pub.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{pub.lab}</span>
                <span aria-hidden="true">·</span>
                <span>{pub.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{pub.readMinutes} min read</span>
              </div>
              <h2 className="text-lg font-semibold text-navy-900 leading-snug">{pub.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pub.abstract}</p>
              <div className="text-xs text-slate-500 pt-1">
                <strong className="text-navy-900">Key Assumptions:</strong> {pub.keyAssumptions} ·{' '}
                <strong className="text-navy-900">Uncertainty:</strong> {pub.uncertaintyRating}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">{pub.institution}</span>
              <button
                type="button"
                onClick={() =>
                  onOpenAiWithPrompt(
                    `Summarize and critique the policy trade-offs in "${pub.title}". Highlight competing viewpoints and how Rwanda or East Africa could apply these insights.`,
                    pub.lab
                  )
                }
                className="text-xs font-medium text-navy-900 hover:text-gold-600 whitespace-nowrap"
              >
                Discuss With Strategy AI →
              </button>
            </div>
          </article>
        ))}
      </div>

      {savedBriefs.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-lg font-semibold text-navy-900">Your Saved AI Policy Briefs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedBriefs.map((b, i) => (
              <div key={`${b.title}-${i}`} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-gold-600 font-medium">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Saved Brief · Uncertainty: {b.uncertaintyLevel}</span>
                </div>
                <h3 className="text-base font-semibold text-navy-900">{b.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{b.executiveSummary}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

/* 2. Practice Center (10 Courses + Interactive Quiz) */
export const PracticeCenterView: React.FC<{
  completedCourses: string[];
  onToggleCourseComplete: (id: string) => void;
}> = ({ completedCourses, onToggleCourseComplete }) => {
  const [selectedCourseId, setSelectedCourseId] = useState(TRAINING_COURSES[0].id);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const activeCourse =
    TRAINING_COURSES.find((c) => c.id === selectedCourseId) || TRAINING_COURSES[0];
  const isCompleted = completedCourses.includes(activeCourse.id);

  const handleSelectCourse = (id: string) => {
    setSelectedCourseId(id);
    setSelectedAnswer(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Interactive Professional Training · 10 Executive Courses
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Practice Center &amp; Assessments
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Complete structured lessons and policy assessments across economics, diplomacy,
            humanitarian coordination, and 2050 innovation.
          </p>
        </div>

        <div className="text-xs font-mono tabular-nums bg-white border border-slate-200 px-4 py-2 rounded-lg text-navy-900 self-start">
          Completed: {completedCourses.length} / {TRAINING_COURSES.length} Courses
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {TRAINING_COURSES.map((course) => {
            const active = course.id === activeCourse.id;
            const done = completedCourses.includes(course.id);
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => handleSelectCourse(course.id)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                  active ? 'bg-navy-900 text-white' : 'hover:bg-slate-50 text-navy-900'
                }`}
              >
                <div>
                  <div className={`text-[11px] ${active ? 'text-gold-400' : 'text-slate-500'}`}>
                    {course.number}. {course.lab} · {course.level}
                  </div>
                  <div className="text-sm font-medium mt-0.5">{course.title}</div>
                </div>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${active ? 'text-gold-400' : 'text-emerald-600'}`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs text-slate-500">
                Course {activeCourse.number} · {activeCourse.lab} · {activeCourse.durationHours} Hours
              </div>
              <h2 className="text-xl font-semibold text-navy-900 mt-1">{activeCourse.title}</h2>
            </div>
            <span className="text-xs font-medium text-navy-800 inline-flex items-center gap-1">
              <Award className="w-4 h-4 text-gold-600" />
              {isCompleted ? 'Completed' : 'In Progress'}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-navy-900">Core Curriculum Modules</h3>
            {activeCourse.modules.map((mod, idx) => (
              <div key={mod.title} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200/70">
                <div className="text-xs font-semibold text-navy-900">
                  Module {idx + 1}: {mod.title}
                </div>
                <p className="text-xs text-slate-600 mt-1">{mod.summary}</p>
              </div>
            ))}
          </div>

          {/* Interactive Assessment */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h3 className="text-sm font-semibold text-navy-900">Module Competency Check</h3>
            <p className="text-sm text-slate-700">{activeCourse.quiz.question}</p>

            <div className="space-y-2">
              {activeCourse.quiz.options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrect = idx === activeCourse.quiz.correctIndex;
                let style = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                if (selectedAnswer !== null) {
                  if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                  else if (isSelected) style = 'bg-red-50 border-red-400 text-red-900';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedAnswer(idx);
                      if (idx === activeCourse.quiz.correctIndex && !isCompleted) {
                        onToggleCourseComplete(activeCourse.id);
                      }
                    }}
                    className={`w-full text-left p-3 text-xs rounded-lg border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="p-3 bg-navy-900 text-white rounded-lg text-xs leading-relaxed">
                <strong>Assessment Feedback:</strong> {activeCourse.quiz.explanation}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. Career Center & Subscription Plans */
export const CareerCenterView: React.FC<{
  activePlan: string;
  onSelectPlan: (planId: string) => void;
}> = ({ activePlan, onSelectPlan }) => {
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const toggleApply = (id: string) => {
    setAppliedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-medium text-gold-600">
          International Career Network &amp; Membership Plans
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
          Careers, Fellowships &amp; Subscriptions
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Connect academic preparation with regional policy roles, fellowships, and accessible
          Rwanda-to-Global subscription tiers.
        </p>
      </div>

      {/* Career Opportunities */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-navy-900">Featured Policy &amp; Research Roles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAREER_OPPORTUNITIES.map((job) => {
            const applied = appliedIds.includes(job.id);
            return (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{job.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>Due {job.deadline}</span>
                  </div>
                  <h3 className="text-base font-semibold text-navy-900">{job.role}</h3>
                  <div className="text-xs text-slate-600">
                    {job.organization} · {job.location}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleApply(job.id)}
                  className={`py-2 px-4 text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 self-start ${
                    applied
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-navy-900 hover:bg-navy-800 text-white'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{applied ? 'Saved to Shortlist' : 'Express Interest'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subscription Architecture */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-navy-900">
            Accessible Membership Plans (Rwanda Launch Pricing)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Structured in Rwandan Francs (RWF) for local accessibility with global institutional tiers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isActive = activePlan === plan.id;
            return (
              <div
                key={plan.id}
                className={`rounded-xl p-5 border flex flex-col justify-between space-y-5 ${
                  isActive
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-navy-900 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{plan.name}</span>
                    {plan.recommended && (
                      <span className={`text-[11px] font-medium ${isActive ? 'text-gold-400' : 'text-gold-600'}`}>
                        Popular
                      </span>
                    )}
                  </div>
                  <p className={`text-xs ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.audience}
                  </p>
                  <div className="pt-2">
                    <div className="text-xl font-semibold font-mono tabular-nums">
                      {plan.priceRwf}
                    </div>
                    <div className={`text-[11px] ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {plan.cadence} ({plan.priceUsdEquiv})
                    </div>
                  </div>
                  <ul className={`pt-3 space-y-1.5 text-xs ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>
                    {plan.limits.map((lim) => (
                      <li key={lim}>• {lim}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-2 px-3 text-xs font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gold-500 text-navy-950'
                      : 'bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900'
                  }`}
                >
                  {isActive ? 'Active Workspace Plan' : `Select ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* 4. Administration View */
export const AdministrationView: React.FC<{
  activePlan: string;
  savedSimCount: number;
  completedCourseCount: number;
  savedBriefCount: number;
  onResetWorkspace: () => void;
}> = ({
  activePlan,
  savedSimCount,
  completedCourseCount,
  savedBriefCount,
  onResetWorkspace,
}) => {
  const [confirmedReset, setConfirmedReset] = useState(false);

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-medium text-gold-600">
          Platform Governance &amp; Administration
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
          Workspace Administration &amp; Standards Audit
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage local workspace state, review data provenance, and verify AI safety compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Current Workspace Tier</div>
          <div className="text-xl font-semibold text-navy-900 capitalize mt-1">{activePlan}</div>
          <div className="text-xs text-slate-500 mt-1">Rwanda Launch Configuration</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Saved Artifacts</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
            {savedSimCount} Sims · {savedBriefCount} Briefs
          </div>
          <div className="text-xs text-slate-500 mt-1">Stored locally in browser</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Course Certifications</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
            {completedCourseCount} / 10
          </div>
          <div className="text-xs text-slate-500 mt-1">Practice Center Progress</div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
          <Shield className="w-4 h-4 text-gold-600" />
          <span>Institutional Governance &amp; Safety Controls</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 leading-relaxed">
          <div className="p-4 bg-slate-50 rounded-lg">
            <strong className="text-navy-900 block mb-1">Epistemic Honesty Guardrail</strong>
            All AI projections and policy briefs are instructed to enumerate underlying
            assumptions, data gaps, competing viewpoints, and explicit uncertainty ratings.
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <strong className="text-navy-900 block mb-1">Peace &amp; Humanitarian Boundary</strong>
            Strategic Studies and Peace Simulation exercises remain strictly educational,
            historical, diplomatic, and grounded in International Humanitarian Law.
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Founder / Project Lead: <strong className="text-navy-900">Nayituriki Emmanuel</strong> ·
            Global Strategy Lab
          </div>
          {!confirmedReset ? (
            <button
              type="button"
              onClick={() => setConfirmedReset(true)}
              className="px-4 py-2 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-700 text-xs font-medium rounded-lg transition-colors"
            >
              Reset Local Workspace Data
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-700 font-medium">Confirm clear saved data?</span>
              <button
                type="button"
                onClick={() => {
                  onResetWorkspace();
                  setConfirmedReset(false);
                }}
                className="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmedReset(false)}
                className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
