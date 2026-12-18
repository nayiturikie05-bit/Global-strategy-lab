import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Database,
  Globe2,
  Landmark,
  LayoutDashboard,
  Menu,
  Scale,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { UI_LABELS } from './data/platformData';
import type {
  LanguageCode,
  NavSection,
  PolicyBriefResponse,
  SavedBudgetSimulation,
} from './types';
import { GlobalDashboard } from './components/GlobalDashboard';
import { EconomicLab } from './components/EconomicLab';
import { StrategicStudiesLab } from './components/StrategicStudiesLab';
import { PeaceSimulationLab } from './components/PeaceSimulationLab';
import { FutureLab } from './components/FutureLab';
import { GlobalStrategyAi } from './components/GlobalStrategyAi';
import { DataCenter } from './components/DataCenter';
import {
  AdministrationView,
  CareerCenterView,
  PracticeCenterView,
  ResearchLibraryView,
} from './components/PlatformHubs';

const STORAGE_KEYS = {
  simulations: 'gsl_saved_simulations_v1',
  courses: 'gsl_completed_courses_v1',
  briefs: 'gsl_saved_briefs_v1',
  plan: 'gsl_active_plan_v1',
  language: 'gsl_language_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>(() =>
    loadJson<LanguageCode>(STORAGE_KEYS.language, 'en')
  );

  const [savedSimulations, setSavedSimulations] = useState<SavedBudgetSimulation[]>(() =>
    loadJson<SavedBudgetSimulation[]>(STORAGE_KEYS.simulations, [
      {
        id: 'sim-baseline-rwa',
        countryName: 'East African Benchmark ($10B)',
        totalBudgetBillions: 10,
        allocations: {
          education: 22,
          healthcare: 16,
          agriculture: 15,
          infrastructure: 24,
          defenseGovernance: 11,
          energyTech: 12,
        },
        taxRatePct: 18,
        interestRatePct: 6.5,
        projectedGdpGrowth: 7.4,
        projectedInflation: 4.8,
        stabilityScore: 76,
        savedAt: 'Baseline Preset',
      },
    ])
  );
  const [completedCourses, setCompletedCourses] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.courses, [])
  );
  const [savedBriefs, setSavedBriefs] = useState<PolicyBriefResponse[]>(() =>
    loadJson<PolicyBriefResponse[]>(STORAGE_KEYS.briefs, [])
  );
  const [activePlan, setActivePlan] = useState<string>(() =>
    loadJson<string>(STORAGE_KEYS.plan, 'student')
  );

  const [pendingAiPrompt, setPendingAiPrompt] = useState<{
    prompt: string;
    context: string;
  } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.simulations, JSON.stringify(savedSimulations));
  }, [savedSimulations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(completedCourses));
  }, [completedCourses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.briefs, JSON.stringify(savedBriefs));
  }, [savedBriefs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.plan, JSON.stringify(activePlan));
  }, [activePlan]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
  }, [language]);

  const labels = UI_LABELS[language];

  const navGroups: {
    heading: string;
    items: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[];
  }[] = [
    {
      heading: 'Overview',
      items: [{ id: 'dashboard', label: labels.overview, icon: LayoutDashboard }],
    },
    {
      heading: 'Three Core Laboratories',
      items: [
        { id: 'economic-lab', label: labels.economicLab, icon: Landmark },
        { id: 'strategic-studies', label: labels.strategicStudies, icon: BookOpen },
        { id: 'peace-simulation', label: labels.peaceSimulation, icon: Scale },
        { id: 'future-lab', label: labels.futureLab, icon: Compass },
      ],
    },
    {
      heading: 'Intelligence & Training',
      items: [
        { id: 'ai-assistant', label: labels.aiAssistant, icon: Sparkles },
        { id: 'data-center', label: labels.dataCenter, icon: Database },
        { id: 'research-library', label: labels.researchLibrary, icon: Globe2 },
        { id: 'practice-center', label: labels.practiceCenter, icon: Award },
      ],
    },
    {
      heading: 'Network & Governance',
      items: [
        { id: 'career-center', label: labels.careerCenter, icon: Briefcase },
        { id: 'administration', label: labels.administration, icon: Settings },
      ],
    },
  ];

  const activeNavLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === activeSection)?.label ||
    labels.overview;

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAiWithPrompt = (prompt: string, context: string) => {
    setPendingAiPrompt({ prompt, context });
    setActiveSection('ai-assistant');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveSimulation = (sim: SavedBudgetSimulation) => {
    setSavedSimulations((prev) => [sim, ...prev]);
  };

  const handleDeleteSimulation = (id: string) => {
    setSavedSimulations((prev) => prev.filter((s) => s.id !== id));
  };

  const handleToggleCourseComplete = (id: string) => {
    setCompletedCourses((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSaveBriefToLibrary = (brief: PolicyBriefResponse) => {
    setSavedBriefs((prev) => [brief, ...prev]);
  };

  const handleResetWorkspace = () => {
    setSavedSimulations([]);
    setCompletedCourses([]);
    setSavedBriefs([]);
    setActivePlan('free');
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-navy-900 text-slate-200 select-none">
      <div className="px-5 py-5 border-b border-navy-800">
        <button
          type="button"
          onClick={() => handleNavigate('dashboard')}
          className="text-left block w-full"
        >
          <span className="font-editorial text-lg font-semibold text-white tracking-tight block">
            GLOBAL STRATEGY LAB
          </span>
          <span className="text-[11px] text-gold-400 tracking-wide block mt-0.5">
            ECONOMY · SECURITY · FUTURE
          </span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navGroups.map((group) => (
          <div key={group.heading} className="space-y-1">
            <div className="px-3 text-[11px] font-medium text-slate-400">{group.heading}</div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-navy-800 text-gold-400'
                      : 'text-slate-300 hover:bg-navy-800/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-navy-800 text-[11px] text-slate-400 space-y-1">
        <div className="text-slate-200 font-medium">Lead: Nayituriki Emmanuel</div>
        <div>Kigali · Africa &amp; Worldwide</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-navy-800 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-950/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] h-full z-10 shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 text-slate-300 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean 3-Zone Top Bar */}
        <header className="bg-white border-b border-slate-200 px-5 lg:px-8 h-16 flex items-center justify-between gap-8 sticky top-0 z-30">
          {/* Zone 1: Mobile toggle + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-navy-900 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="font-semibold text-navy-900 whitespace-nowrap shrink-0 hidden sm:inline">
                {labels.brand}
              </span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="text-slate-600 font-medium truncate">{activeNavLabel}</span>
            </div>
          </div>

          {/* Zone 2: Multilingual Switcher */}
          <div className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-500">
            {(
              [
                ['en', 'English'],
                ['fr', 'Français'],
                ['rw', 'Kinyarwanda'],
                ['sw', 'Kiswahili'],
              ] as const
            ).map(([code, name]) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  language === code
                    ? 'text-navy-900 font-semibold underline underline-offset-4 decoration-gold-500 decoration-2'
                    : 'hover:text-navy-900'
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('ai-assistant')}
              className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>{labels.askAi}</span>
            </button>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 px-5 lg:px-10 py-8 max-w-7xl w-full mx-auto">
          {activeSection === 'dashboard' && (
            <GlobalDashboard
              onNavigate={handleNavigate}
              onOpenAiWithPrompt={handleOpenAiWithPrompt}
              completedCoursesCount={completedCourses.length}
              savedSimsCount={savedSimulations.length}
            />
          )}

          {activeSection === 'economic-lab' && (
            <EconomicLab
              savedSimulations={savedSimulations}
              onSaveSimulation={handleSaveSimulation}
              onDeleteSimulation={handleDeleteSimulation}
              onOpenAiWithPrompt={handleOpenAiWithPrompt}
            />
          )}

          {activeSection === 'strategic-studies' && (
            <StrategicStudiesLab
              onOpenAiWithPrompt={handleOpenAiWithPrompt}
              onNavigateToPeaceSim={() => handleNavigate('peace-simulation')}
            />
          )}

          {activeSection === 'peace-simulation' && <PeaceSimulationLab />}

          {activeSection === 'future-lab' && (
            <FutureLab onOpenAiWithPrompt={handleOpenAiWithPrompt} />
          )}

          {activeSection === 'ai-assistant' && (
            <GlobalStrategyAi
              language={language}
              initialPrompt={pendingAiPrompt}
              onClearInitialPrompt={() => setPendingAiPrompt(null)}
              onSaveBriefToLibrary={handleSaveBriefToLibrary}
            />
          )}

          {activeSection === 'data-center' && (
            <DataCenter onOpenAiWithPrompt={handleOpenAiWithPrompt} />
          )}

          {activeSection === 'research-library' && (
            <ResearchLibraryView
              savedBriefs={savedBriefs}
              onOpenAiWithPrompt={handleOpenAiWithPrompt}
            />
          )}

          {activeSection === 'practice-center' && (
            <PracticeCenterView
              completedCourses={completedCourses}
              onToggleCourseComplete={handleToggleCourseComplete}
            />
          )}

          {activeSection === 'career-center' && (
            <CareerCenterView activePlan={activePlan} onSelectPlan={setActivePlan} />
          )}

          {activeSection === 'administration' && (
            <AdministrationView
              activePlan={activePlan}
              savedSimCount={savedSimulations.length}
              completedCourseCount={completedCourses.length}
              savedBriefCount={savedBriefs.length}
              onResetWorkspace={handleResetWorkspace}
            />
          )}
        </main>

        {/* Quiet Institutional Footer */}
        <footer className="border-t border-slate-200 bg-white px-5 lg:px-10 py-5 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-4">
          <span>
            Global Strategy Lab · Economic Lab &amp; Strategic Futures Pro · {labels.slogan}
          </span>
          <span>Founder: Nayituriki Emmanuel · Rwanda → Africa → Worldwide</span>
        </footer>
      </div>
    </div>
  );
}
