import React, { useMemo, useState } from 'react';
import { AlertCircle, Compass, Sparkles } from 'lucide-react';

interface FutureLabProps {
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
}

const HORIZON_THEMES = {
  2030: {
    label: '2030 Near-Term Inflection',
    summary:
      'Focuses on AfCFTA customs digitization, grid reliability, foundational AI literacy, and climate-resilient smallholder agriculture.',
  },
  2040: {
    label: '2040 Structural Transformation',
    summary:
      'Explores regional high-speed rail corridors, domestic green hydrogen & solar manufacturing, and mid-century urban demographic shifts.',
  },
  2050: {
    label: '2050 Long-Horizon Vision',
    summary:
      'Assesses continental industrial maturity, African space-telemetry ecosystems, automated service economies, and sovereign food/water security.',
  },
} as const;

const FUTURE_DOMAINS = [
  {
    id: 'africa-econ',
    title: 'Future African Economies & Trade',
    signal: 'Continental industrial corridors & intra-African value chains',
    keyDriver: 'AfCFTA rules-of-origin harmonization and regional payment rails',
  },
  {
    id: 'ai-work',
    title: 'AI, Automation & Future Employment',
    signal: 'Human-AI augmentation across fintech, healthcare triage & agri-advisory',
    keyDriver: 'Broadband affordability and adaptive STEM/TVET curricula',
  },
  {
    id: 'energy-climate',
    title: 'Energy Transition & Climate Resilience',
    signal: 'Geothermal, solar microgrids & critical mineral local refining',
    keyDriver: 'Blended green financing and grid storage cost curves',
  },
  {
    id: 'cities-space',
    title: 'Smart Cities, Water & Space Tech',
    signal: 'Satellite Earth observation for drought forecasting and urban transit',
    keyDriver: 'Municipal governance capacity and regional space data sharing',
  },
];

export const FutureLab: React.FC<FutureLabProps> = ({ onOpenAiWithPrompt }) => {
  const [horizon, setHorizon] = useState<2030 | 2040 | 2050>(2040);
  const [selectedDomain, setSelectedDomain] = useState(FUTURE_DOMAINS[0].id);
  const [aiAdoption, setAiAdoption] = useState(55);
  const [cleanEnergyShare, setCleanEnergyShare] = useState(62);
  const [tradeIntegration, setTradeIntegration] = useState(70);
  const [stemInvestment, setStemInvestment] = useState(60);

  const projections = useMemo(() => {
    const yearsFactor = horizon === 2030 ? 0.55 : horizon === 2040 ? 1.0 : 1.45;
    const weightedDriver =
      (aiAdoption * 0.25 +
        cleanEnergyShare * 0.25 +
        tradeIntegration * 0.25 +
        stemInvestment * 0.25) /
      100;

    const gdpMultiplier = Number((1 + yearsFactor * (0.45 + weightedDriver * 1.45)).toFixed(2));
    const formalEmploymentPct = Math.min(
      88,
      Math.round(32 + yearsFactor * 14 + (stemInvestment * 0.22 + aiAdoption * 0.12))
    );
    const cleanPowerOutput = Math.min(
      96,
      Math.round(cleanEnergyShare * 0.85 + yearsFactor * 14)
    );
    const foodWaterSecurity = Math.min(
      92,
      Math.round(45 + (cleanEnergyShare * 0.18 + tradeIntegration * 0.16 + stemInvestment * 0.12) * yearsFactor * 0.65)
    );

    const uncertaintyBand =
      horizon === 2030 ? '±12% (Moderate)' : horizon === 2040 ? '±22% (Elevated)' : '±34% (High)';

    return {
      gdpMultiplier,
      formalEmploymentPct,
      cleanPowerOutput,
      foodWaterSecurity,
      uncertaintyBand,
    };
  }, [horizon, aiAdoption, cleanEnergyShare, tradeIntegration, stemInvestment]);

  const activeDomain =
    FUTURE_DOMAINS.find((d) => d.id === selectedDomain) || FUTURE_DOMAINS[0];

  return (
    <div className="space-y-8">
      {/* Header & Horizon Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Laboratory 03 · Global Futures &amp; Innovation Foresight
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            2030, 2040 &amp; 2050 Alternative Scenario Explorer
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Explore plausible long-term trajectories—never fixed predictions—across AI labor shifts,
            African economic integration, clean energy, and urban sustainability.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {([2030, 2040, 2050] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setHorizon(yr)}
              className={`px-4 py-2 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                horizon === yr
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-900'
              }`}
            >
              {yr} Horizon
            </button>
          ))}
        </div>
      </div>

      {/* Uncertainty Disclosure Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5">
        <AlertCircle className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
        <div className="text-sm text-slate-600 leading-relaxed">
          <strong className="text-navy-900">Foresight Methodology Notice:</strong> Scenarios model
          directional sensitivity under explicit policy assumptions. Uncertainty widens from{' '}
          <span className="font-mono text-navy-900">{projections.uncertaintyBand}</span> at{' '}
          {horizon}. Treat outputs as stress-testing benchmarks, not guaranteed forecasts.
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Stage Output & Domains (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-medium text-gold-600">
                {HORIZON_THEMES[horizon].label}
              </div>
              <span className="text-xs font-mono text-slate-500">
                Band: {projections.uncertaintyBand}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {HORIZON_THEMES[horizon].summary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/60">
                <div className="text-xs text-slate-500">GDP Scale Index</div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                  {projections.gdpMultiplier}x
                </div>
                <div className="text-xs text-slate-500 mt-0.5">vs. 2025 Baseline</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/60">
                <div className="text-xs text-slate-500">Formal &amp; Tech Jobs</div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                  {projections.formalEmploymentPct}%
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Workforce Share</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/60">
                <div className="text-xs text-slate-500">Clean Grid Share</div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-emerald-700 mt-1">
                  {projections.cleanPowerOutput}%
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Solar / Hydro / Geo</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/60">
                <div className="text-xs text-slate-500">Food &amp; Water Index</div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                  {projections.foodWaterSecurity}/100
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Resilience Score</div>
              </div>
            </div>
          </div>

          {/* 4 Thematic Foresight Domains */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FUTURE_DOMAINS.map((dom) => {
              const active = dom.id === activeDomain.id;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setSelectedDomain(dom.id)}
                  className={`text-left p-5 rounded-xl border transition-colors ${
                    active
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Compass className={`w-4 h-4 ${active ? 'text-gold-400' : 'text-navy-700'}`} />
                    <span className={`text-xs font-mono ${active ? 'text-gold-400' : 'text-slate-500'}`}>
                      {horizon}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mt-3">{dom.title}</h3>
                  <p className={`text-xs mt-1.5 leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                    {dom.signal}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">Structural Transition Drivers</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Adjust long-run policy execution assumptions to test scenario sensitivity.
            </p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <div className="flex justify-between text-xs text-slate-600">
                <span>AI &amp; Digital Public Infrastructure Adoption</span>
                <span className="font-mono tabular-nums font-medium text-navy-900">{aiAdoption}%</span>
              </div>
              <input
                type="range"
                min={15}
                max={95}
                value={aiAdoption}
                onChange={(e) => setAiAdoption(Number(e.target.value))}
                className="w-full mt-1.5 accent-navy-900"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Renewable Grid &amp; Storage Transition</span>
                <span className="font-mono tabular-nums font-medium text-navy-900">{cleanEnergyShare}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={95}
                value={cleanEnergyShare}
                onChange={(e) => setCleanEnergyShare(Number(e.target.value))}
                className="w-full mt-1.5 accent-navy-900"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Regional Trade &amp; Logistics Corridors (AfCFTA)</span>
                <span className="font-mono tabular-nums font-medium text-navy-900">{tradeIntegration}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={95}
                value={tradeIntegration}
                onChange={(e) => setTradeIntegration(Number(e.target.value))}
                className="w-full mt-1.5 accent-gold-600"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs text-slate-600">
                <span>STEM, Healthcare &amp; Workforce Readiness</span>
                <span className="font-mono tabular-nums font-medium text-navy-900">{stemInvestment}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={95}
                value={stemInvestment}
                onChange={(e) => setStemInvestment(Number(e.target.value))}
                className="w-full mt-1.5 accent-gold-600"
              />
            </label>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/70 space-y-1.5 text-xs">
            <div className="font-semibold text-navy-900">Active Focus: {activeDomain.title}</div>
            <div className="text-slate-600">Primary Catalyst: {activeDomain.keyDriver}</div>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenAiWithPrompt(
                `Explore a ${horizon} strategic foresight scenario focused on "${activeDomain.title}" (starting from Rwanda and East Africa to global benchmarks). Parameters: AI adoption ${aiAdoption}%, Clean energy ${cleanEnergyShare}%, Trade integration ${tradeIntegration}%, STEM readiness ${stemInvestment}%. Identify key assumptions, potential disruption risks, data gaps, and competing policy viewpoints.`,
                `Future Lab (${horizon} Horizon)`
              )
            }
            className="w-full py-2.5 px-4 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Generate {horizon} Foresight Analysis With AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
