import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { COUNTRY_PROFILES } from '../data/platformData';

interface DataCenterProps {
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
}

export const DataCenter: React.FC<DataCenterProps> = ({ onOpenAiWithPrompt }) => {
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | 'africa' | 'global'>('all');
  const [selectedId, setSelectedId] = useState(COUNTRY_PROFILES[0].id);
  const [compareId, setCompareId] = useState('sgp');

  const filteredCountries = useMemo(() => {
    return COUNTRY_PROFILES.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.region.toLowerCase().includes(search.toLowerCase());
      const isAfrica = c.region.includes('Africa');
      const matchesRegion =
        regionFilter === 'all' ||
        (regionFilter === 'africa' && isAfrica) ||
        (regionFilter === 'global' && !isAfrica);
      return matchesSearch && matchesRegion;
    });
  }, [search, regionFilter]);

  const primary =
    COUNTRY_PROFILES.find((c) => c.id === selectedId) || COUNTRY_PROFILES[0];
  const secondary =
    COUNTRY_PROFILES.find((c) => c.id === compareId) || COUNTRY_PROFILES[5];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-gold-600">
            Country Intelligence &amp; Global Data Center
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-navy-900 mt-1">
            Macroeconomic, Trade &amp; Development Profiles
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Verified national baselines citing World Bank, IMF, African Development Bank, UN, and
            national statistical agencies with publication dates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country..."
              className="pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['all', 'africa', 'global'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md capitalize whitespace-nowrap ${
                  regionFilter === r ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Country Selector Pills & Main Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {filteredCountries.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No countries match your filter.
            </div>
          ) : (
            filteredCountries.map((c) => {
              const active = c.id === primary.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between transition-colors ${
                    active ? 'bg-navy-900 text-white' : 'hover:bg-slate-50 text-navy-900'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{c.name}</div>
                    <div className={`text-xs ${active ? 'text-gold-400' : 'text-slate-500'}`}>
                      {c.region} · {c.capital}
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-xs font-semibold">${c.gdpBillionsUsd}B</div>
                    <div className={`text-[11px] ${active ? 'text-slate-300' : 'text-emerald-700'}`}>
                      +{c.gdpGrowthPct}%
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detailed Country Profile */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs text-slate-500">
                  {primary.region} · Capital: {primary.capital} · {primary.dataYear}
                </div>
                <h2 className="text-2xl font-semibold text-navy-900 mt-1">{primary.name}</h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenAiWithPrompt(
                    `Analyze ${primary.name} vs ${secondary.name} across GDP growth (${primary.gdpGrowthPct}% vs ${secondary.gdpGrowthPct}%), inflation (${primary.inflationPct}% vs ${secondary.inflationPct}%), public debt (${primary.publicDebtPctGdp}% vs ${secondary.publicDebtPctGdp}%), and energy mix. Cite sources and highlight structural policy lessons.`,
                    'World Data Center'
                  )
                }
                className="px-4 py-2 bg-gold-100 hover:bg-gold-400/30 text-navy-900 border border-gold-500/30 text-xs font-medium rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                <span>Compare {primary.name} &amp; {secondary.name} via AI</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-slate-500">Nominal GDP</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  ${primary.gdpBillionsUsd.toLocaleString()}B
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">GDP Per Capita</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  ${primary.gdpPerCapitaUsd.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Population</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  {primary.populationMillions}M
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Public Debt / GDP</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  {primary.publicDebtPctGdp}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Inflation Rate</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  {primary.inflationPct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Unemployment</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-navy-900 mt-0.5">
                  {primary.unemploymentPct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Exports / Imports</div>
                <div className="text-sm font-semibold font-mono tabular-nums text-navy-900 mt-1">
                  ${primary.tradeExportsBillionsUsd}B / ${primary.tradeImportsBillionsUsd}B
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Renewable Power</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-emerald-700 mt-0.5">
                  {primary.energyRenewablePct}%
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-slate-500">
                  Historical &amp; Institutional Background
                </h3>
                <p className="text-slate-700 mt-1 leading-relaxed">{primary.historicalContext}</p>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    Regional Cooperation &amp; Blocs
                  </h3>
                  <p className="text-slate-700 mt-1">{primary.regionalCooperation}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">Life Exp.</span>
                    <strong className="font-mono text-navy-900">{primary.lifeExpectancyYears} yrs</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">Literacy</span>
                    <strong className="font-mono text-navy-900">{primary.literacyRatePct}%</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-500 block">Food Index</span>
                    <strong className="font-mono text-navy-900">{primary.foodSecurityIndex}/100</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 pt-3 border-t border-slate-100">
              Verified Sources: {primary.sourceCitation} · Publication Window: {primary.dataYear}
            </div>
          </div>

          {/* Side-by-Side Comparison Matrix */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-navy-900">
                Country Benchmark Comparison
              </h3>
              <label className="flex items-center gap-2 text-xs text-slate-600">
                <span>Compare against:</span>
                <select
                  value={compareId}
                  onChange={(e) => setCompareId(e.target.value)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-navy-900 font-medium"
                >
                  {COUNTRY_PROFILES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-4">Indicator</th>
                    <th className="py-2 px-3 text-right">{primary.name}</th>
                    <th className="py-2 pl-3 text-right">{secondary.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums text-xs">
                  <tr>
                    <td className="py-2.5 pr-4 font-sans text-slate-600">GDP Growth (%)</td>
                    <td className="py-2.5 px-3 text-right text-navy-900">+{primary.gdpGrowthPct}%</td>
                    <td className="py-2.5 pl-3 text-right text-navy-900">+{secondary.gdpGrowthPct}%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-sans text-slate-600">GDP Per Capita (USD)</td>
                    <td className="py-2.5 px-3 text-right text-navy-900">
                      ${primary.gdpPerCapitaUsd.toLocaleString()}
                    </td>
                    <td className="py-2.5 pl-3 text-right text-navy-900">
                      ${secondary.gdpPerCapitaUsd.toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-sans text-slate-600">Infrastructure Score</td>
                    <td className="py-2.5 px-3 text-right text-navy-900">{primary.infrastructureScore}/100</td>
                    <td className="py-2.5 pl-3 text-right text-navy-900">{secondary.infrastructureScore}/100</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-sans text-slate-600">Food Security Index</td>
                    <td className="py-2.5 px-3 text-right text-navy-900">{primary.foodSecurityIndex}/100</td>
                    <td className="py-2.5 pl-3 text-right text-navy-900">{secondary.foodSecurityIndex}/100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
