import React, { useMemo, useState } from 'react';
import { RotateCcw, Save, Sparkles, Trash2 } from 'lucide-react';
import type { SavedBudgetSimulation } from '../types';

interface EconomicLabProps {
  savedSimulations: SavedBudgetSimulation[];
  onSaveSimulation: (sim: SavedBudgetSimulation) => void;
  onDeleteSimulation: (id: string) => void;
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
}

const DEFAULT_ALLOCATIONS = {
  education: 22,
  healthcare: 16,
  agriculture: 15,
  infrastructure: 24,
  defenseGovernance: 11,
  energyTech: 12,
};

export const EconomicLab: React.FC<EconomicLabProps> = ({
  savedSimulations,
  onSaveSimulation,
  onDeleteSimulation,
  onOpenAiWithPrompt,
}) => {
  const [activeTab, setActiveTab] = useState<'budget' | 'trade'>('budget');
  const [countryName, setCountryName] = useState('Republic of Kivu-Horizon');
  const [totalBudgetBillions, setTotalBudgetBillions] = useState(10);
  const [allocations, setAllocations] = useState(DEFAULT_ALLOCATIONS);
  const [taxRatePct, setTaxRatePct] = useState(18);
  const [interestRatePct, setInterestRatePct] = useState(6.5);
  const [tradeOpennessPct, setTradeOpennessPct] = useState(65);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  // Trade & Startup Calculator state
  const [exportVolumeUsdM, setExportVolumeUsdM] = useState(420);
  const [importVolumeUsdM, setImportVolumeUsdM] = useState(510);
  const [fxRatePerUsd, setFxRatePerUsd] = useState(1350);
  const [startupCapitalUsd, setStartupCapitalUsd] = useState(25000);
  const [annualMarginPct, setAnnualMarginPct] = useState(18);

  const totalAllocationPct =
    allocations.education +
    allocations.healthcare +
    allocations.agriculture +
    allocations.infrastructure +
    allocations.defenseGovernance +
    allocations.energyTech;

  const modelOutputs = useMemo(() => {
    const normFactor = totalAllocationPct > 0 ? 100 / totalAllocationPct : 1;
    const edu = allocations.education * normFactor;
    const health = allocations.healthcare * normFactor;
    const agri = allocations.agriculture * normFactor;
    const infra = allocations.infrastructure * normFactor;
    const def = allocations.defenseGovernance * normFactor;
    const tech = allocations.energyTech * normFactor;

    const productivityBoost =
      edu * 0.11 + infra * 0.13 + tech * 0.12 + agri * 0.08 + health * 0.07;
    const taxDrag = Math.max(0, taxRatePct - 20) * 0.14;
    const rateDrag = Math.max(0, interestRatePct - 7) * 0.22;
    const tradeBoost = (tradeOpennessPct - 50) * 0.035;

    const baseGdpGrowth = Math.max(
      -2.0,
      Math.min(11.5, Number((productivityBoost * 0.62 - taxDrag - rateDrag + tradeBoost).toFixed(1)))
    );

    const demandInflation = Math.max(0, 10 - interestRatePct) * 0.75;
    const supplyDampener = (agri + infra + tech) * 0.05;
    const projectedInflation = Math.max(
      1.2,
      Math.min(22.0, Number((6.4 + demandInflation - supplyDampener + (totalAllocationPct > 100 ? (totalAllocationPct - 100) * 0.18 : 0)).toFixed(1)))
    );

    const fiscalDeficitPct = Number(
      ((totalAllocationPct / 100) * 21 - taxRatePct * 0.88).toFixed(1)
    );

    const stabilityScore = Math.max(
      15,
      Math.min(
        98,
        Math.round(
          55 +
            Math.min(def, 18) * 0.8 +
            health * 0.4 +
            agri * 0.4 -
            Math.max(0, projectedInflation - 6) * 2.1 -
            Math.max(0, fiscalDeficitPct - 4) * 2.5
        )
      )
    );

    const yearlySeries = Array.from({ length: 10 }, (_, idx) => {
      const year = idx + 1;
      const compoundFactor = Math.pow(1 + baseGdpGrowth / 100, year);
      const gdpIndex = Number((100 * compoundFactor).toFixed(1));
      const povertyRate = Math.max(
        6,
        Number((34 - year * (baseGdpGrowth * 0.28 + agri * 0.03 + edu * 0.03)).toFixed(1))
      );
      return { year: `Y${year}`, gdpIndex, povertyRate };
    });

    return {
      baseGdpGrowth,
      projectedInflation,
      fiscalDeficitPct,
      stabilityScore,
      yearlySeries,
    };
  }, [allocations, taxRatePct, interestRatePct, tradeOpennessPct, totalAllocationPct]);

  const handleSliderChange = (key: keyof typeof allocations, value: number) => {
    setAllocations((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setCountryName('Republic of Kivu-Horizon');
    setTotalBudgetBillions(10);
    setAllocations(DEFAULT_ALLOCATIONS);
    setTaxRatePct(18);
    setInterestRatePct(6.5);
    setTradeOpennessPct(65);
  };

  const handleSave = () => {
    const newSim: SavedBudgetSimulation = {
      id: `sim-${Date.now()}`,
      countryName: countryName.trim() || 'Untitled Nation',
      totalBudgetBillions,
      allocations: { ...allocations },
      taxRatePct,
      interestRatePct,
      projectedGdpGrowth: modelOutputs.baseGdpGrowth,
      projectedInflation: modelOutputs.projectedInflation,
      stabilityScore: modelOutputs.stabilityScore,
      savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    onSaveSimulation(newSim);
    setSaveFeedback('Scenario saved to local workspace.');
    window.setTimeout(() => setSaveFeedback(null), 2600);
  };

  const loadSimulation = (sim: SavedBudgetSimulation) => {
    setCountryName(sim.countryName);
    setTotalBudgetBillions(sim.totalBudgetBillions);
    setAllocations(sim.allocations);
    setTaxRatePct(sim.taxRatePct);
    setInterestRatePct(sim.interestRatePct);
    setActiveTab('budget');
  };

  // SVG Chart geometry for 10-year GDP Index & Poverty Trajectory
  const maxGdp = Math.max(...modelOutputs.yearlySeries.map((d) => d.gdpIndex), 140);
  const minGdp = Math.min(...modelOutputs.yearlySeries.map((d) => d.gdpIndex), 90);
  const gdpPoints = modelOutputs.yearlySeries
    .map((d, i) => {
      const x = 40 + (i / 9) * 520;
      const y = 170 - ((d.gdpIndex - minGdp) / Math.max(1, maxGdp - minGdp)) * 130;
      return `${x},${y}`;
    })
    .join(' ');

  const povertyPoints = modelOutputs.yearlySeries
    .map((d, i) => {
      const x = 40 + (i / 9) * 520;
      const y = 170 - ((d.povertyRate - 5) / 35) * 130;
      return `${x},${y}`;
    })
    .join(' ');

  const tradeBalanceUsdM = exportVolumeUsdM - importVolumeUsdM;
  const localCurrencyExportsB = ((exportVolumeUsdM * fxRatePerUsd) / 1000).toFixed(1);
  const fiveYearStartupValue = Math.round(
    startupCapitalUsd * Math.pow(1 + annualMarginPct / 100, 5)
  );

  return (
    <div className="space-y-8">
      {/* Header & Sub-Navigation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">Laboratory 01 · Economic Intelligence</div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            National Economic Planning &amp; Policy Simulator
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Allocate a national budget, calibrate fiscal and monetary levers, and inspect 10-year
            illustrative growth, inflation, and poverty trade-offs.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setActiveTab('budget')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'budget'
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            National Budget Simulator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('trade')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'trade'
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            Trade, FX &amp; Investment Lab
          </button>
        </div>
      </div>

      {activeTab === 'budget' ? (
        <div className="space-y-8">
          {/* Two-Zone Sandbox Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left/Main Interactive Stage (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Primary 4-Metric Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-500">Projected GDP Growth</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                    {modelOutputs.baseGdpGrowth >= 0 ? '+' : ''}
                    {modelOutputs.baseGdpGrowth}%
                  </div>
                  <div className="text-xs font-medium mt-1 text-emerald-700">
                    {modelOutputs.baseGdpGrowth >= 5 ? 'EXPANSION' : 'MODERATE'}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-500">Projected Inflation</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                    {modelOutputs.projectedInflation}%
                  </div>
                  <div
                    className={`text-xs font-medium mt-1 ${
                      modelOutputs.projectedInflation > 8 ? 'text-amber-700' : 'text-emerald-700'
                    }`}
                  >
                    {modelOutputs.projectedInflation > 8 ? 'ELEVATED' : 'NOMINAL'}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-500">Fiscal Balance</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                    {modelOutputs.fiscalDeficitPct > 0 ? `-${modelOutputs.fiscalDeficitPct}%` : `+${Math.abs(modelOutputs.fiscalDeficitPct)}%`}
                  </div>
                  <div
                    className={`text-xs font-medium mt-1 ${
                      modelOutputs.fiscalDeficitPct > 5 ? 'text-red-700' : 'text-slate-600'
                    }`}
                  >
                    {modelOutputs.fiscalDeficitPct > 5 ? 'DEFICIT RISK' : 'SUSTAINABLE'}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-500">Macro Resilience</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                    {modelOutputs.stabilityScore}/100
                  </div>
                  <div className="text-xs font-medium mt-1 text-navy-700">COMPOSITE</div>
                </div>
              </div>

              {/* 10-Year Dynamic Trajectory Curve */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-navy-900">
                      10-Year Illustrative Trajectory — {countryName}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Real GDP Index (Base Y0 = 100) vs. Headcount Poverty Rate (%)
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-navy-900 inline-block" />
                      GDP Index
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-gold-500 inline-block" />
                      Poverty (%)
                    </span>
                  </div>
                </div>

                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox="0 0 600 210"
                    className="w-full h-56"
                    role="img"
                    aria-label="10-year projected GDP and poverty chart"
                  >
                    {[40, 83, 126, 170].map((y) => (
                      <line
                        key={y}
                        x1="40"
                        y1={y}
                        x2="565"
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="3 3"
                      />
                    ))}
                    <polyline
                      fill="none"
                      stroke="#0B192C"
                      strokeWidth="2.5"
                      points={gdpPoints}
                    />
                    <polyline
                      fill="none"
                      stroke="#C69214"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                      points={povertyPoints}
                    />
                    {modelOutputs.yearlySeries.map((pt, idx) => {
                      const x = 40 + (idx / 9) * 520;
                      const yGdp =
                        170 - ((pt.gdpIndex - minGdp) / Math.max(1, maxGdp - minGdp)) * 130;
                      return (
                        <g key={pt.year}>
                          <circle cx={x} cy={yGdp} r="3.5" fill="#0B192C" />
                          <text
                            x={x}
                            y="194"
                            textAnchor="middle"
                            className="fill-slate-500 text-[10px] font-mono"
                          >
                            {pt.year}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Year 10 GDP Index:{' '}
                    <strong className="font-mono text-navy-900">
                      {modelOutputs.yearlySeries[9].gdpIndex}
                    </strong>{' '}
                    · Est. Poverty:{' '}
                    <strong className="font-mono text-navy-900">
                      {modelOutputs.yearlySeries[9].povertyRate}%
                    </strong>
                  </span>
                  <span>Model assumption: stable institutional execution &amp; no external shocks</span>
                </div>
              </div>

              {/* Dollar Breakdown Table */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-navy-900">
                    Annual Dollar Allocation (${totalBudgetBillions}B Envelope)
                  </h3>
                  <span
                    className={`text-xs font-mono tabular-nums font-medium ${
                      totalAllocationPct === 100 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    Allocated: {totalAllocationPct}%
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {(
                    [
                      ['Education & Skills', allocations.education],
                      ['Healthcare Systems', allocations.healthcare],
                      ['Agriculture & Food', allocations.agriculture],
                      ['Infrastructure & Rail', allocations.infrastructure],
                      ['Defense & Rule of Law', allocations.defenseGovernance],
                      ['Clean Energy & AI R&D', allocations.energyTech],
                    ] as const
                  ).map(([label, pct]) => (
                    <div key={label} className="p-3 bg-slate-50 rounded-lg border border-slate-200/70">
                      <div className="text-slate-500">{label}</div>
                      <div className="font-mono tabular-nums font-semibold text-navy-900 text-sm mt-1">
                        ${((totalBudgetBillions * pct) / 100).toFixed(2)}B ({pct}%)
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Control & Policy Deck (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-3">
                <label className="block">
                  <span className="text-xs font-medium text-slate-600">Simulated Nation Name</span>
                  <input
                    type="text"
                    value={countryName}
                    onChange={(e) => setCountryName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-medium text-slate-600">
                    <span>National Budget Envelope</span>
                    <span className="font-mono tabular-nums text-navy-900">${totalBudgetBillions} Billion</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={1}
                    value={totalBudgetBillions}
                    onChange={(e) => setTotalBudgetBillions(Number(e.target.value))}
                    className="w-full mt-1.5 accent-navy-900"
                  />
                </label>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3.5">
                <div className="text-xs font-semibold text-navy-900">Sector Budget Shares (%)</div>
                {(
                  [
                    ['education', 'Education & Human Capital'],
                    ['healthcare', 'Public Health & Sanitation'],
                    ['agriculture', 'Agriculture & Food Security'],
                    ['infrastructure', 'Transport & Digital Infrastructure'],
                    ['defenseGovernance', 'Defense & Institutional Governance'],
                    ['energyTech', 'Renewable Energy & Innovation'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="block">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>{label}</span>
                      <span className="font-mono tabular-nums font-medium text-navy-900">
                        {allocations[key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={40}
                      step={1}
                      value={allocations[key]}
                      onChange={(e) => handleSliderChange(key, Number(e.target.value))}
                      className="w-full mt-1 accent-navy-900"
                    />
                  </label>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3.5">
                <div className="text-xs font-semibold text-navy-900">Monetary &amp; Fiscal Levers</div>
                <label className="block">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Effective Tax Revenue (% of GDP)</span>
                    <span className="font-mono tabular-nums text-navy-900">{taxRatePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={35}
                    step={1}
                    value={taxRatePct}
                    onChange={(e) => setTaxRatePct(Number(e.target.value))}
                    className="w-full mt-1 accent-gold-600"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Central Bank Policy Rate (%)</span>
                    <span className="font-mono tabular-nums text-navy-900">{interestRatePct.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={18}
                    step={0.5}
                    value={interestRatePct}
                    onChange={(e) => setInterestRatePct(Number(e.target.value))}
                    className="w-full mt-1 accent-gold-600"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Regional Trade Openness Index</span>
                    <span className="font-mono tabular-nums text-navy-900">{tradeOpennessPct}/100</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={95}
                    step={1}
                    value={tradeOpennessPct}
                    onChange={(e) => setTradeOpennessPct(Number(e.target.value))}
                    className="w-full mt-1 accent-gold-600"
                  />
                </label>
              </div>

              <div className="pt-2 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="py-2.5 px-4 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Scenario</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Baseline</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenAiWithPrompt(
                      `Analyze this fictional economic simulation for "${countryName}" ($${totalBudgetBillions}B budget): Education ${allocations.education}%, Health ${allocations.healthcare}%, Agriculture ${allocations.agriculture}%, Infrastructure ${allocations.infrastructure}%, Defense/Governance ${allocations.defenseGovernance}%, Clean Energy/R&D ${allocations.energyTech}%, Tax-to-GDP ${taxRatePct}%, Policy Rate ${interestRatePct}%. Evaluate risks, inflation trade-offs, and African/global policy lessons.`,
                      'Economic Simulation Lab'
                    )
                  }
                  className="w-full py-2.5 px-4 bg-gold-100 hover:bg-gold-400/30 text-navy-900 border border-gold-500/30 text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                  <span>Evaluate Budget With Strategy AI</span>
                </button>

                {saveFeedback && (
                  <p className="text-xs text-emerald-700 font-medium text-center">{saveFeedback}</p>
                )}
              </div>
            </div>
          </div>

          {/* Saved Scenarios Table */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">Saved Budget Simulations</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Compare historical simulation runs and reload any scenario into the modeling stage.
              </p>
            </div>
            {savedSimulations.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No saved scenarios yet. Adjust the policy sliders above and select Save Scenario.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4">Scenario Name</th>
                      <th className="py-2.5 px-3 text-right">Budget</th>
                      <th className="py-2.5 px-3 text-right">Growth</th>
                      <th className="py-2.5 px-3 text-right">Inflation</th>
                      <th className="py-2.5 px-3 text-right">Resilience</th>
                      <th className="py-2.5 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {savedSimulations.map((sim) => (
                      <tr key={sim.id} className="hover:bg-slate-50">
                        <td className="py-2.5 pr-4 font-medium text-navy-900">
                          {sim.countryName}
                          <span className="block text-xs text-slate-500 font-normal">{sim.savedAt}</span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                          ${sim.totalBudgetBillions}B
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-emerald-700">
                          +{sim.projectedGdpGrowth}%
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                          {sim.projectedInflation}%
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                          {sim.stabilityScore}/100
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => loadSimulation(sim)}
                              className="text-xs font-medium text-navy-800 hover:text-gold-600"
                            >
                              Load
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteSimulation(sim.id)}
                              aria-label={`Delete ${sim.countryName}`}
                              className="text-slate-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Trade, FX & Entrepreneurship Investment Simulator */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">
                International Trade &amp; Exchange-Rate Lab
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Model current-account balance and local-currency export revenue sensitivity.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Monthly Exports ($ Millions)</span>
                  <span className="font-mono tabular-nums font-medium text-navy-900">${exportVolumeUsdM}M</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={2000}
                  step={10}
                  value={exportVolumeUsdM}
                  onChange={(e) => setExportVolumeUsdM(Number(e.target.value))}
                  className="w-full mt-1 accent-navy-900"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Monthly Imports ($ Millions)</span>
                  <span className="font-mono tabular-nums font-medium text-navy-900">${importVolumeUsdM}M</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={2000}
                  step={10}
                  value={importVolumeUsdM}
                  onChange={(e) => setImportVolumeUsdM(Number(e.target.value))}
                  className="w-full mt-1 accent-navy-900"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Exchange Rate (Local Units per $1 USD)</span>
                  <span className="font-mono tabular-nums font-medium text-navy-900">{fxRatePerUsd}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={2500}
                  step={25}
                  value={fxRatePerUsd}
                  onChange={(e) => setFxRatePerUsd(Number(e.target.value))}
                  className="w-full mt-1 accent-gold-600"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-xs text-slate-500">Monthly Trade Balance</div>
                <div
                  className={`text-xl font-semibold font-mono tabular-nums mt-1 ${
                    tradeBalanceUsdM >= 0 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {tradeBalanceUsdM >= 0 ? '+' : '-'}${Math.abs(tradeBalanceUsdM)}M
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {tradeBalanceUsdM >= 0 ? 'SURPLUS' : 'DEFICIT'}
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-xs text-slate-500">Local Export Value</div>
                <div className="text-xl font-semibold font-mono tabular-nums text-navy-900 mt-1">
                  {localCurrencyExportsB}B Units
                </div>
                <div className="text-xs text-slate-500 mt-0.5">FX Translation</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">
                Business Startup &amp; Reinvestment Simulator
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Explore how initial SME capital and annual net compounding margins affect 5-year scale.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Initial Startup Capital ($ USD)</span>
                  <span className="font-mono tabular-nums font-medium text-navy-900">
                    ${startupCapitalUsd.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={250000}
                  step={1000}
                  value={startupCapitalUsd}
                  onChange={(e) => setStartupCapitalUsd(Number(e.target.value))}
                  className="w-full mt-1 accent-navy-900"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Annual Reinvested Return (%)</span>
                  <span className="font-mono tabular-nums font-medium text-navy-900">{annualMarginPct}%</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={40}
                  step={1}
                  value={annualMarginPct}
                  onChange={(e) => setAnnualMarginPct(Number(e.target.value))}
                  className="w-full mt-1 accent-gold-600"
                />
              </label>
            </div>

            <div className="p-5 bg-navy-900 text-white rounded-xl space-y-2">
              <div className="text-xs text-gold-400">5-Year Projected Enterprise Equity</div>
              <div className="text-3xl font-semibold font-mono tabular-nums">
                ${fiveYearStartupValue.toLocaleString()}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Assumes consistent reinvestment without exogenous FX devaluation or demand shocks.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
