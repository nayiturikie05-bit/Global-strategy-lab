import React from 'react';
import { ArrowRight, BookOpen, Compass, Globe2, Landmark, Scale, Sparkles } from 'lucide-react';
import type { NavSection } from '../types';
import { COUNTRY_PROFILES, RESEARCH_PUBLICATIONS } from '../data/platformData';

interface GlobalDashboardProps {
  onNavigate: (section: NavSection) => void;
  onOpenAiWithPrompt: (prompt: string, context: string) => void;
  completedCoursesCount: number;
  savedSimsCount: number;
}

export const GlobalDashboard: React.FC<GlobalDashboardProps> = ({
  onNavigate,
  onOpenAiWithPrompt,
  completedCoursesCount,
  savedSimsCount,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-xl overflow-hidden items-stretch">
        <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Global Strategy Lab</span>
              <span aria-hidden="true">·</span>
              <span>Kigali Origin · International Mandate</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-navy-900 leading-tight">
              Understand the Economy. Study Conflict. Prepare for the Future.
            </h1>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              An international economic intelligence, strategic studies, diplomatic simulation, and
              2050 foresight platform founded by Nayituriki Emmanuel for students, economists,
              policymakers, and global institutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('economic-lab')}
              className="px-5 py-2.5 bg-navy-900 text-white text-sm font-medium rounded-lg hover:bg-navy-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Launch Economic Lab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenAiWithPrompt(
                  'Compare Rwanda’s 2025 macroeconomic growth drivers with Kenya and Singapore, explicitly noting assumptions, data sources, and uncertainty.',
                  'Global Dashboard'
                )
              }
              className="px-5 py-2.5 bg-gold-100 text-navy-900 border border-gold-500/30 text-sm font-medium rounded-lg hover:bg-gold-400/30 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4 text-gold-600" />
              <span>Run Comparative AI Brief</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] bg-navy-900">
          <img
            src="/src/assets/images/hero_global_strategy_1797573212583.jpg"
            alt="International Economic and Strategic Forum Chamber"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/20 to-transparent flex items-end p-6">
            <div className="text-white">
              <div className="text-xs text-gold-400 font-medium">Three Integrated Laboratories</div>
              <div className="text-sm font-medium mt-0.5">
                Economy · Peace &amp; Strategy · 2050 Foresight
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip Below Hero */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Tracked Economies</div>
          <div className="text-2xl font-semibold text-navy-900 font-mono tabular-nums mt-1">
            {COUNTRY_PROFILES.length} Profiles
          </div>
          <div className="text-xs text-slate-500 mt-1">World Bank · IMF · NISR</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Saved Budget Runs</div>
          <div className="text-2xl font-semibold text-navy-900 font-mono tabular-nums mt-1">
            {savedSimsCount} Scenarios
          </div>
          <div className="text-xs text-slate-500 mt-1">Economic Simulation Engine</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Diplomacy Exercises</div>
          <div className="text-2xl font-semibold text-navy-900 font-mono tabular-nums mt-1">
            5 Treaties
          </div>
          <div className="text-xs text-slate-500 mt-1">Strictly Peaceful &amp; IHL Grounded</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Training Progress</div>
          <div className="text-2xl font-semibold text-navy-900 font-mono tabular-nums mt-1">
            {completedCoursesCount} / 10
          </div>
          <div className="text-xs text-slate-500 mt-1">Executive &amp; Academic Modules</div>
        </div>
      </section>

      {/* Three Major Laboratories Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">Three Core Laboratories</h2>
            <p className="text-sm text-slate-600 mt-1">
              Connected intelligence workspaces powered by empirical indicators and Global Strategy AI.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('data-center')}
            className="text-sm font-medium text-navy-800 hover:text-gold-600 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Explore World Data Center</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lab 1 */}
          <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <div className="h-44 bg-navy-900 relative overflow-hidden">
              <img
                src="/src/assets/images/lab_economic_banner_1797573213633.jpg"
                alt="Economic Laboratory research center"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-gold-600">01. Economic Lab</div>
                <h3 className="text-lg font-semibold text-navy-900">
                  Global Economic Intelligence &amp; Budget Simulator
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Simulate a $10B+ national budget, adjust inflation and interest rates, model trade
                  balances, and stress-test development strategies.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('economic-lab')}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900 text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Landmark className="w-4 h-4" />
                <span>Open Economic Lab</span>
              </button>
            </div>
          </article>

          {/* Lab 2 */}
          <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <div className="h-44 bg-navy-900 relative overflow-hidden">
              <img
                src="/src/assets/images/lab_strategic_peace_1797573213721.jpg"
                alt="Peace and diplomatic roundtable hall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-gold-600">02. War &amp; Strategic Studies</div>
                <h3 className="text-lg font-semibold text-navy-900">
                  Conflict History, IHL &amp; Peace Negotiations
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Analyze historical conflicts, defense economics, and humanitarian law—plus practice
                  live diplomatic mediation with an AI envoy.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('strategic-studies')}
                  className="py-2.5 px-3 bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900 text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Case Archive</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('peace-simulation')}
                  className="py-2.5 px-3 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Peace Sim</span>
                </button>
              </div>
            </div>
          </article>

          {/* Lab 3 */}
          <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <div className="h-44 bg-navy-900 relative overflow-hidden">
              <img
                src="/src/assets/images/lab_future_horizons_1797573214000.jpg"
                alt="Sustainable future African metropolis 2045"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-gold-600">03. Future Lab</div>
                <h3 className="text-lg font-semibold text-navy-900">
                  2030, 2040 &amp; 2050 Scenario Foresight
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Explore alternative trajectories for African urbanization, AI labor transformation,
                  clean energy grids, food security, and space telemetry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('future-lab')}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900 text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Compass className="w-4 h-4" />
                <span>Open Future Lab</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Country Snapshot Table + Recent Research Briefs */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">Selected Global Indicators</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                World Bank WDI &amp; IMF WEO (2025 Estimates) · Click any economy in World Data Center
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('data-center')}
              className="text-xs font-medium text-navy-800 hover:text-gold-600 whitespace-nowrap shrink-0"
            >
              View All {COUNTRY_PROFILES.length} →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium">
                  <th className="py-2.5 pr-4">Country</th>
                  <th className="py-2.5 px-3 text-right">GDP ($B)</th>
                  <th className="py-2.5 px-3 text-right">Growth</th>
                  <th className="py-2.5 px-3 text-right">Inflation</th>
                  <th className="py-2.5 pl-3 text-right">Renewables</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COUNTRY_PROFILES.slice(0, 5).map((country) => (
                  <tr
                    key={country.id}
                    onClick={() => onNavigate('data-center')}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 pr-4 font-medium text-navy-900">
                      {country.name}
                      <span className="block text-xs text-slate-500 font-normal">{country.region}</span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                      ${country.gdpBillionsUsd.toLocaleString()}B
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-emerald-700">
                      +{country.gdpGrowthPct.toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                      {country.inflationPct.toFixed(1)}%
                    </td>
                    <td className="py-2.5 pl-3 text-right font-mono tabular-nums text-slate-700">
                      {country.energyRenewablePct.toFixed(0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">Latest Policy Briefs</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every brief documents assumptions and uncertainty
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('research-library')}
              className="text-xs font-medium text-navy-800 hover:text-gold-600 whitespace-nowrap shrink-0"
            >
              Library →
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {RESEARCH_PUBLICATIONS.slice(0, 3).map((pub) => (
              <div key={pub.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{pub.lab}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>Uncertainty: {pub.uncertaintyRating}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('research-library')}
                  className="text-left text-sm font-medium text-navy-900 hover:text-gold-600 transition-colors"
                >
                  {pub.title}
                </button>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-navy-700" />
              Founder Vision: Nayituriki Emmanuel
            </span>
            <span>Rwanda → Africa → World</span>
          </div>
        </div>
      </section>
    </div>
  );
};
