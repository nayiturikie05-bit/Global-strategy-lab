export type NavSection =
  | 'dashboard'
  | 'economic-lab'
  | 'strategic-studies'
  | 'peace-simulation'
  | 'future-lab'
  | 'ai-assistant'
  | 'data-center'
  | 'research-library'
  | 'practice-center'
  | 'career-center'
  | 'administration';

export type LanguageCode = 'en' | 'fr' | 'rw' | 'sw';

export interface CountryProfile {
  id: string;
  name: string;
  region: string;
  capital: string;
  currency: string;
  gdpBillionsUsd: number;
  gdpPerCapitaUsd: number;
  gdpGrowthPct: number;
  populationMillions: number;
  inflationPct: number;
  unemploymentPct: number;
  publicDebtPctGdp: number;
  tradeExportsBillionsUsd: number;
  tradeImportsBillionsUsd: number;
  energyRenewablePct: number;
  foodSecurityIndex: number;
  lifeExpectancyYears: number;
  literacyRatePct: number;
  infrastructureScore: number;
  historicalContext: string;
  regionalCooperation: string;
  sourceCitation: string;
  dataYear: string;
}

export interface ConflictCaseStudy {
  id: string;
  title: string;
  era: string;
  region: string;
  category: string;
  summary: string;
  rootCauses: string[];
  humanitarianImpact: string;
  diplomaticResolution: string;
  keyLessons: string[];
  sources: string;
}

export interface DiplomacyScenario {
  id: string;
  title: string;
  category: string;
  brief: string;
  parties: string[];
  initialTension: number;
  initialTrust: number;
  keyObjective: string;
  legalFramework: string;
  starterProposals: string[];
}

export interface CourseQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TrainingCourse {
  id: string;
  number: string;
  title: string;
  lab: 'Economic Lab' | 'Strategic Studies' | 'Future Lab';
  level: 'Foundation' | 'Intermediate' | 'Executive';
  durationHours: number;
  modules: { title: string; summary: string }[];
  quiz: CourseQuizQuestion;
}

export interface ResearchPublication {
  id: string;
  title: string;
  lab: 'Economic Lab' | 'Strategic Studies' | 'Future Lab';
  author: string;
  institution: string;
  publishedDate: string;
  readMinutes: number;
  abstract: string;
  keyAssumptions: string;
  uncertaintyRating: 'Low' | 'Moderate' | 'High';
}

export interface CareerOpportunity {
  id: string;
  role: string;
  organization: string;
  location: string;
  type: 'Full-Time' | 'Fellowship' | 'Internship' | 'Advisory';
  domain: string;
  deadline: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  audience: string;
  priceRwf: string;
  priceUsdEquiv: string;
  cadence: string;
  limits: string[];
  recommended?: boolean;
}

export interface SavedBudgetSimulation {
  id: string;
  countryName: string;
  totalBudgetBillions: number;
  allocations: {
    education: number;
    healthcare: number;
    agriculture: number;
    infrastructure: number;
    defenseGovernance: number;
    energyTech: number;
  };
  taxRatePct: number;
  interestRatePct: number;
  projectedGdpGrowth: number;
  projectedInflation: number;
  stabilityScore: number;
  savedAt: string;
}

export interface PolicyBriefResponse {
  title: string;
  executiveSummary: string;
  keyFindings: string[];
  strategicOptions: {
    optionName: string;
    tradeoffs: string;
    estimatedImpact: string;
  }[];
  assumptions: string[];
  competingViewpoints: string;
  uncertaintyLevel: string;
  dataGaps: string;
  reputableSources: string[];
}
