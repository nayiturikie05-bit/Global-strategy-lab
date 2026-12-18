import React, { useState } from 'react';
import { Loader2, RotateCcw, Scale, Send } from 'lucide-react';
import { DIPLOMACY_SCENARIOS } from '../data/platformData';

interface TurnLog {
  turn: number;
  proposal: string;
  envoyResponse: string;
  mediatorAssessment: string;
  legalPrincipleCited: string;
  tensionDelta: number;
  trustDelta: number;
  recommendedNextStep: string;
}

export const PeaceSimulationLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(DIPLOMACY_SCENARIOS[0].id);
  const scenario =
    DIPLOMACY_SCENARIOS.find((s) => s.id === selectedId) || DIPLOMACY_SCENARIOS[0];

  const [tension, setTension] = useState(scenario.initialTension);
  const [trust, setTrust] = useState(scenario.initialTrust);
  const [proposal, setProposal] = useState('');
  const [turns, setTurns] = useState<TurnLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSelectScenario = (id: string) => {
    const next = DIPLOMACY_SCENARIOS.find((s) => s.id === id) || DIPLOMACY_SCENARIOS[0];
    setSelectedId(id);
    setTension(next.initialTension);
    setTrust(next.initialTrust);
    setTurns([]);
    setProposal('');
    setErrorMsg(null);
  };

  const handleReset = () => {
    setTension(scenario.initialTension);
    setTrust(scenario.initialTrust);
    setTurns([]);
    setProposal('');
    setErrorMsg(null);
  };

  const submitProposal = async (textToSubmit?: string) => {
    const cleanText = (textToSubmit ?? proposal).trim();
    if (!cleanText || loading) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ai/diplomacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioTitle: scenario.title,
          scenarioBrief: scenario.brief,
          proposal: cleanText,
          currentTension: tension,
          currentTrust: trust,
          turnNumber: turns.length + 1,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to evaluate diplomatic proposal.');
      }

      const out = data.outcome;
      const nextTension = Math.max(5, Math.min(100, tension + Number(out.tensionDelta || 0)));
      const nextTrust = Math.max(5, Math.min(100, trust + Number(out.trustDelta || 0)));

      setTension(nextTension);
      setTrust(nextTrust);
      setTurns((prev) => [
        {
          turn: prev.length + 1,
          proposal: cleanText,
          envoyResponse: out.envoyResponse,
          mediatorAssessment: out.mediatorAssessment,
          legalPrincipleCited: out.legalPrincipleCited,
          tensionDelta: out.tensionDelta,
          trustDelta: out.trustDelta,
          recommendedNextStep: out.recommendedNextStep,
        },
        ...prev,
      ]);
      if (!textToSubmit) setProposal('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach diplomacy engine.');
    } finally {
      setLoading(false);
    }
  };

  const statusLabel =
    tension <= 35 && trust >= 65
      ? 'TREATY READY'
      : tension <= 55
      ? 'CONSTRUCTIVE DIALOGUE'
      : 'ELEVATED TENSION';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Peace &amp; Diplomatic Simulation Sandbox
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Interactive Mediation, Humanitarian Relief &amp; Reconstruction
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Practice peaceful negotiation and crisis coordination in five fictional scenarios powered
            by Global Strategy AI and international humanitarian law principles.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Negotiation</span>
        </button>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {DIPLOMACY_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => handleSelectScenario(sc.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              sc.id === scenario.id
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Briefing & Gauges (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-gold-600">{scenario.category}</span>
              <span
                className={`text-xs font-semibold ${
                  tension <= 35 && trust >= 65
                    ? 'text-emerald-700'
                    : tension <= 55
                    ? 'text-navy-800'
                    : 'text-amber-700'
                }`}
              >
                {statusLabel}
              </span>
            </div>

            <h2 className="text-xl font-semibold text-navy-900">{scenario.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{scenario.brief}</p>

            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
              <div>
                <span className="text-slate-500">Objective: </span>
                <span className="text-navy-900 font-medium">{scenario.keyObjective}</span>
              </div>
              <div>
                <span className="text-slate-500">Legal Framework: </span>
                <span className="text-slate-700">{scenario.legalFramework}</span>
              </div>
              <div>
                <span className="text-slate-500">Parties: </span>
                <span className="text-slate-700">{scenario.parties.join(' · ')}</span>
              </div>
            </div>
          </div>

          {/* Tension & Trust Meters */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-slate-600">Conflict Tension Index (Lower is calmer)</span>
                <span className="font-mono tabular-nums text-navy-900">{tension} / 100</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    tension > 65 ? 'bg-red-600' : tension > 40 ? 'bg-amber-500' : 'bg-emerald-600'
                  }`}
                  style={{ width: `${tension}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-slate-600">Mutual Diplomatic Trust (Higher is stronger)</span>
                <span className="font-mono tabular-nums text-navy-900">{trust} / 100</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-navy-900 transition-all duration-300"
                  style={{ width: `${trust}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Negotiation Floor (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <Scale className="w-4 h-4 text-gold-600" />
              <span>Submit Diplomatic Proposal or Relief Plan</span>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-slate-500">Suggested Starting Clauses:</div>
              <div className="grid grid-cols-1 gap-2">
                {scenario.starterProposals.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    disabled={loading}
                    onClick={() => submitProposal(starter)}
                    className="text-left p-3 text-xs text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitProposal();
              }}
              className="space-y-3 pt-2"
            >
              <textarea
                rows={3}
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                placeholder="Draft your diplomatic clause, ceasefire verification mechanism, or humanitarian corridor plan..."
                className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
              />

              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !proposal.trim()}
                  className="px-5 py-2.5 bg-navy-900 hover:bg-navy-800 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Convening Mediation Desk...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Present Proposal</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Turn Log */}
          {turns.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              Select a starter clause or write your own diplomatic proposal above to begin Round 1.
            </div>
          ) : (
            <div className="space-y-4">
              {turns.map((t) => (
                <div
                  key={t.turn}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <span className="text-xs font-semibold text-navy-900">
                      Negotiation Round {t.turn}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                      <span className={t.tensionDelta <= 0 ? 'text-emerald-700' : 'text-red-700'}>
                        Tension {t.tensionDelta > 0 ? `+${t.tensionDelta}` : t.tensionDelta}
                      </span>
                      <span className={t.trustDelta >= 0 ? 'text-emerald-700' : 'text-red-700'}>
                        Trust {t.trustDelta > 0 ? `+${t.trustDelta}` : t.trustDelta}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500">
                    <strong className="text-navy-900">Your Proposal:</strong> {t.proposal}
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg space-y-1.5">
                    <div className="text-xs font-semibold text-navy-900">Counterpart Envoy Response</div>
                    <p className="text-sm text-slate-700 leading-relaxed">{t.envoyResponse}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="font-semibold text-navy-900 block">Mediator Assessment</span>
                      <span className="text-slate-600 mt-0.5 block">{t.mediatorAssessment}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-navy-900 block">Legal Principle &amp; Next Step</span>
                      <span className="text-gold-600 font-medium block mt-0.5">
                        {t.legalPrincipleCited}
                      </span>
                      <span className="text-slate-600 block mt-0.5">{t.recommendedNextStep}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
