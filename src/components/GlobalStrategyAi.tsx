import React, { useEffect, useState } from 'react';
import { Download, FileText, Loader2, Send, Sparkles } from 'lucide-react';
import type { LanguageCode, PolicyBriefResponse } from '../types';
import { COUNTRY_PROFILES } from '../data/platformData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  context?: string;
}

interface GlobalStrategyAiProps {
  language: LanguageCode;
  initialPrompt: { prompt: string; context: string } | null;
  onClearInitialPrompt: () => void;
  onSaveBriefToLibrary: (brief: PolicyBriefResponse) => void;
}

const STARTER_PROMPTS = [
  {
    context: 'Economic Lab',
    text: 'Compare Rwanda and Singapore’s institutional pathways for transitioning from infrastructure investment to high-value services and exports.',
  },
  {
    context: 'Strategic Studies',
    text: 'Explain how economic interdependence under regional trade blocs reduces interstate conflict risk, citing historical lessons and limitations.',
  },
  {
    context: 'Future Lab',
    text: 'Outline three plausible 2040 employment scenarios for African youth under rapid AI adoption, clearly noting assumptions and uncertainty.',
  },
];

export const GlobalStrategyAi: React.FC<GlobalStrategyAiProps> = ({
  language,
  initialPrompt,
  onClearInitialPrompt,
  onSaveBriefToLibrary,
}) => {
  const [mode, setMode] = useState<'chat' | 'brief'>('chat');
  const [labContext, setLabContext] = useState('Global Overview');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingChat, setLoadingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Brief Generator State
  const [briefTopic, setBriefTopic] = useState(
    'Building Climate-Resilient Agro-Processing & Digital Trade Corridors in East Africa'
  );
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['Rwanda', 'Kenya']);
  const [horizon, setHorizon] = useState('2026–2035');
  const [focusLab, setFocusLab] = useState('Economic & Strategic Synthesis');
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [generatedBrief, setGeneratedBrief] = useState<PolicyBriefResponse | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const sendChatMessage = async (promptText: string, overrideContext?: string) => {
    const clean = promptText.trim();
    if (!clean || loadingChat) return;

    const activeCtx = overrideContext || labContext;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      context: activeCtx,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoadingChat(true);
    setChatError(null);

    try {
      const response = await fetch('/api/ai/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: clean,
          labContext: activeCtx,
          language,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Strategy AI request failed.');
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          context: data.labContext,
        },
      ]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Unable to connect to Global Strategy AI.');
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && initialPrompt.prompt) {
      setMode('chat');
      setLabContext(initialPrompt.context || 'Global Overview');
      void sendChatMessage(initialPrompt.prompt, initialPrompt.context);
      onClearInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const toggleCountry = (name: string) => {
    setSelectedCountries((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name].slice(0, 4)
    );
  };

  const handleGenerateBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefTopic.trim() || loadingBrief) return;
    setLoadingBrief(true);
    setBriefError(null);
    setSavedMsg(null);

    try {
      const response = await fetch('/api/ai/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: briefTopic,
          countries: selectedCountries,
          horizon,
          focusLab,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate structured policy brief.');
      }
      setGeneratedBrief(data.brief);
    } catch (err) {
      setBriefError(err instanceof Error ? err.message : 'Unable to generate policy brief.');
    } finally {
      setLoadingBrief(false);
    }
  };

  const exportBriefText = () => {
    if (!generatedBrief) return;
    const text = [
      generatedBrief.title.toUpperCase(),
      `Horizon: ${horizon} | Focus: ${focusLab} | Countries: ${selectedCountries.join(', ')}`,
      '',
      'EXECUTIVE SUMMARY',
      generatedBrief.executiveSummary,
      '',
      'KEY FINDINGS',
      ...generatedBrief.keyFindings.map((f, i) => `${i + 1}. ${f}`),
      '',
      'STRATEGIC OPTIONS & TRADE-OFFS',
      ...generatedBrief.strategicOptions.map(
        (o) => `- ${o.optionName}: ${o.tradeoffs} (Est. Impact: ${o.estimatedImpact})`
      ),
      '',
      'EXPLICIT ASSUMPTIONS',
      ...generatedBrief.assumptions.map((a) => `- ${a}`),
      '',
      `UNCERTAINTY LEVEL: ${generatedBrief.uncertaintyLevel}`,
      `DATA GAPS: ${generatedBrief.dataGaps}`,
      `COMPETING VIEWPOINTS: ${generatedBrief.competingViewpoints}`,
      `SOURCES: ${generatedBrief.reputableSources.join('; ')}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global-strategy-policy-brief.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Central Intelligence Assistant · Connected to All 3 Labs
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Global Strategy AI
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Analyze economic data, compare countries, study conflict history, or draft structured
            policy briefs with explicit assumptions, sources, and uncertainty ratings.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('chat')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'chat' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            Analytical Dialogue
          </button>
          <button
            type="button"
            onClick={() => setMode('brief')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'brief' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            Policy Brief Generator
          </button>
        </div>
      </div>

      {mode === 'chat' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Context & Starters (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <label className="block">
                <span className="text-xs font-semibold text-navy-900">Active Laboratory Scope</span>
                <select
                  value={labContext}
                  onChange={(e) => setLabContext(e.target.value)}
                  className="mt-1.5 w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
                >
                  <option value="Global Overview">All Three Laboratories (Synthesis)</option>
                  <option value="Economic Lab">Economic Lab (Macro, Trade, Budgets)</option>
                  <option value="War & Strategic Studies Lab">
                    Strategic Studies (History, IHL, Peace)
                  </option>
                  <option value="Future Lab (2030-2050)">Future Lab (2030–2050 Foresight)</option>
                </select>
              </label>
              <p className="text-xs text-slate-500 leading-relaxed">
                Every response states core assumptions, competing viewpoints, data limitations, and
                uncertainty levels.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-navy-900">Recommended Research Prompts</div>
              <div className="space-y-2">
                {STARTER_PROMPTS.map((sp) => (
                  <button
                    key={sp.text}
                    type="button"
                    disabled={loadingChat}
                    onClick={() => {
                      setLabContext(sp.context);
                      void sendChatMessage(sp.text, sp.context);
                    }}
                    className="w-full text-left p-3 text-xs text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                  >
                    <span className="block font-semibold text-gold-600 mb-1">{sp.context}</span>
                    {sp.text}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Viewport (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col min-h-[540px]">
            <div className="flex-1 p-6 space-y-5 overflow-y-auto max-h-[580px]">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-3">
                  <Sparkles className="w-8 h-8 text-gold-500" />
                  <h2 className="text-lg font-semibold text-navy-900">
                    Global Strategy AI Ready
                  </h2>
                  <p className="text-sm text-slate-500 max-w-md">
                    Ask a question about macroeconomics, country comparisons, historical conflict
                    resolutions, international treaties, or 2050 scenarios.
                  </p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div className="text-[11px] text-slate-500 mb-1">
                      {msg.role === 'user' ? 'Researcher' : 'Global Strategy AI'}
                      {msg.context ? ` · ${msg.context}` : ''}
                    </div>
                    <div
                      className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-navy-900 text-white'
                          : 'bg-slate-50 border border-slate-200 text-slate-800'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))
              )}

              {loadingChat && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-navy-900" />
                  <span>Synthesizing evidence, assumptions, and uncertainty bounds...</span>
                </div>
              )}

              {chatError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                  {chatError}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendChatMessage(input);
              }}
              className="p-4 border-t border-slate-200 flex items-center gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about country debt sustainability, peace treaties, or 2040 technology trends..."
                className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
              />
              <button
                type="submit"
                disabled={loadingChat || !input.trim()}
                className="px-4 py-2.5 bg-navy-900 hover:bg-navy-800 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Analyze</span>
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Structured Policy Brief Generator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleGenerateBrief}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <FileText className="w-4 h-4 text-gold-600" />
              <span>Configure Executive Policy Brief</span>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-slate-600">Research Topic or Policy Question</span>
              <textarea
                rows={3}
                value={briefTopic}
                onChange={(e) => setBriefTopic(e.target.value)}
                className="mt-1 w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
              />
            </label>

            <div>
              <span className="text-xs font-medium text-slate-600 block mb-2">
                Select Focus Countries (up to 4)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {COUNTRY_PROFILES.map((c) => {
                  const selected = selectedCountries.includes(c.name);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCountry(c.name)}
                      className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors ${
                        selected
                          ? 'bg-navy-900 text-white border-navy-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-slate-600">Time Horizon</span>
                <select
                  value={horizon}
                  onChange={(e) => setHorizon(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="2026–2030">2026–2030</option>
                  <option value="2026–2035">2026–2035</option>
                  <option value="2030–2050">2030–2050</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-600">Primary Lab</span>
                <select
                  value={focusLab}
                  onChange={(e) => setFocusLab(e.target.value)}
                  className="mt-1 w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="Economic & Strategic Synthesis">All Labs Synthesis</option>
                  <option value="Economic Lab">Economic Lab</option>
                  <option value="War & Strategic Studies">Strategic Studies</option>
                  <option value="Future Lab">Future Lab</option>
                </select>
              </label>
            </div>

            {briefError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                {briefError}
              </div>
            )}

            <button
              type="submit"
              disabled={loadingBrief || !briefTopic.trim()}
              className="w-full py-2.5 px-4 bg-navy-900 hover:bg-navy-800 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              {loadingBrief ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Drafting Structured Brief...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Generate Policy Brief</span>
                </>
              )}
            </button>
          </form>

          {/* Rendered Policy Brief Output */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 min-h-[420px]">
            {!generatedBrief ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-2">
                <FileText className="w-8 h-8 text-slate-300" />
                <div className="text-sm font-medium text-navy-900">No Brief Generated Yet</div>
                <p className="text-xs text-slate-500 max-w-sm">
                  Configure your topic and target countries on the left to produce an executive
                  policy brief with assumptions, trade-offs, and citations.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-xs font-medium text-gold-600">
                      {horizon} · {selectedCountries.join(', ')}
                    </div>
                    <h2 className="text-xl font-semibold text-navy-900 mt-1">
                      {generatedBrief.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSaveBriefToLibrary(generatedBrief);
                        setSavedMsg('Saved to Research Library.');
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-medium rounded-lg"
                    >
                      Save to Library
                    </button>
                    <button
                      type="button"
                      onClick={exportBriefText}
                      className="px-3 py-1.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export</span>
                    </button>
                  </div>
                </div>

                {savedMsg && <p className="text-xs text-emerald-700 font-medium">{savedMsg}</p>}

                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Executive Summary</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mt-1">
                    {generatedBrief.executiveSummary}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Key Findings</h3>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700 list-disc pl-4">
                    {generatedBrief.keyFindings.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-slate-500">
                    Strategic Options &amp; Trade-Offs
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {generatedBrief.strategicOptions.map((opt) => (
                      <div key={opt.optionName} className="p-3.5 bg-slate-50 rounded-lg text-xs space-y-1">
                        <div className="font-semibold text-navy-900">{opt.optionName}</div>
                        <div className="text-slate-600">{opt.tradeoffs}</div>
                        <div className="text-emerald-700 font-medium">
                          Estimated Impact: {opt.estimatedImpact}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <div className="font-semibold text-navy-900">Explicit Assumptions</div>
                    <ul className="mt-1 space-y-1 text-slate-600 list-disc pl-4">
                      {generatedBrief.assumptions.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="font-semibold text-navy-900">Uncertainty Level: </span>
                      <span className="text-amber-700 font-medium">
                        {generatedBrief.uncertaintyLevel}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-navy-900">Competing Viewpoints: </span>
                      <span className="text-slate-600">{generatedBrief.competingViewpoints}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-navy-900">Data Gaps: </span>
                      <span className="text-slate-600">{generatedBrief.dataGaps}</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                  Sources: {generatedBrief.reputableSources.join(' · ')}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
