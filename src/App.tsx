/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { PortalLayout } from './components/PortalLayout';
import {
  CommunityProblemReport,
  FontScale,
  INITIAL_CHALLENGES,
  INITIAL_PROBLEMS,
  Language,
  NavigationParams,
  PageRoute,
} from './data/portalData';
import { AboutPage } from './pages/AboutPage';
import { ChallengeDetailPage, StudentProposal } from './pages/ChallengeDetailPage';
import { CommunityProblemsPage } from './pages/CommunityProblemsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { KnowledgeOpportunitiesPage } from './pages/KnowledgeOpportunitiesPage';
import { StudentChallengeMarketplacePage } from './pages/StudentChallengeMarketplacePage';

const STORAGE_KEYS = {
  language: 'purba_medinipur_lang',
  fontScale: 'purba_medinipur_font_scale',
  problems: 'purba_medinipur_problems',
  proposals: 'purba_medinipur_proposals',
};

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Home — Purba Medinipur District Needs-to-Action Network',
  about: 'About the Initiative — Purba Medinipur District Portal',
  'community-problems': 'Community Problems — Purba Medinipur District Needs-to-Action Network',
  'student-challenges': 'Student Challenge Marketplace — Purba Medinipur District Portal',
  'challenge-detail': 'Challenge Detail — Purba Medinipur District Portal',
  'knowledge-opportunities': 'Knowledge & Opportunities — Purba Medinipur District Portal',
  contact: 'Contact — Purba Medinipur District Needs-to-Action Network',
};

function parseHashRoute(): NavigationParams {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { route: 'home' };

  const [pathPart, queryPart] = raw.split('?');
  const searchParams = new URLSearchParams(queryPart || '');
  const category = searchParams.get('category') || undefined;
  const challengeId = searchParams.get('id') || undefined;
  const section = searchParams.get('section') || undefined;

  const validRoutes: PageRoute[] = [
    'home',
    'about',
    'community-problems',
    'student-challenges',
    'challenge-detail',
    'knowledge-opportunities',
    'contact',
  ];

  const route = validRoutes.includes(pathPart as PageRoute)
    ? (pathPart as PageRoute)
    : 'home';

  return { route, category, challengeId, section };
}

function buildHash(params: NavigationParams): string {
  const search = new URLSearchParams();
  if (params.category) search.set('category', params.category);
  if (params.challengeId) search.set('id', params.challengeId);
  if (params.section) search.set('section', params.section);
  const query = search.toString();
  return `#${params.route}${query ? `?${query}` : ''}`;
}

export default function App() {
  const [navState, setNavState] = useState<NavigationParams>(() => parseHashRoute());

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.language);
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [fontScale, setFontScale] = useState<FontScale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.fontScale);
      return saved === 'sm' || saved === 'lg' ? saved : 'md';
    } catch {
      return 'md';
    }
  });

  const [problems, setProblems] = useState<CommunityProblemReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.problems);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_PROBLEMS;
  });

  const [proposals, setProposals] = useState<StudentProposal[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.proposals);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.classList.toggle('lang-bn', language === 'bn');
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.classList.remove('font-scale-sm', 'font-scale-md', 'font-scale-lg');
    document.documentElement.classList.add(`font-scale-${fontScale}`);
    try {
      localStorage.setItem(STORAGE_KEYS.fontScale, fontScale);
    } catch {
      // ignore storage errors
    }
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.problems, JSON.stringify(problems));
    } catch {
      // ignore storage errors
    }
  }, [problems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.proposals, JSON.stringify(proposals));
    } catch {
      // ignore storage errors
    }
  }, [proposals]);

  const activeChallenge =
    INITIAL_CHALLENGES.find((c) => c.id === navState.challengeId) || INITIAL_CHALLENGES[0];

  useEffect(() => {
    if (navState.route === 'challenge-detail') {
      document.title = `Challenge Detail — ${activeChallenge.title}`;
    } else {
      document.title = PAGE_TITLES[navState.route];
    }
  }, [navState.route, activeChallenge.title]);

  useEffect(() => {
    const onHashChange = () => {
      setNavState(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (navState.section) {
      const targetId = navState.section;
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [navState]);

  const handleNavigate = useCallback((params: NavigationParams) => {
    const nextHash = buildHash(params);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setNavState(params);
  }, []);

  const handleAddProblem = useCallback(
    (report: Omit<CommunityProblemReport, 'id' | 'status'>) => {
      const newProblem: CommunityProblemReport = {
        ...report,
        id: `prob-${Date.now()}`,
        status: 'Submitted',
      };
      setProblems((prev) => [newProblem, ...prev]);
    },
    []
  );

  const handleSubmitProposal = useCallback((proposal: Omit<StudentProposal, 'id'>) => {
    const newProposal: StudentProposal = {
      ...proposal,
      id: `prop-${Date.now()}`,
    };
    setProposals((prev) => [newProposal, ...prev]);
  }, []);

  return (
    <PortalLayout
      currentRoute={navState.route}
      language={language}
      fontScale={fontScale}
      onLanguageChange={setLanguage}
      onFontScaleChange={setFontScale}
      onNavigate={handleNavigate}
    >
      {navState.route === 'home' && (
        <HomePage
          language={language}
          challenges={INITIAL_CHALLENGES}
          onNavigate={handleNavigate}
        />
      )}

      {navState.route === 'about' && (
        <AboutPage language={language} onNavigate={handleNavigate} />
      )}

      {navState.route === 'community-problems' && (
        <CommunityProblemsPage
          language={language}
          problems={problems}
          onAddProblem={handleAddProblem}
          onNavigate={handleNavigate}
        />
      )}

      {navState.route === 'student-challenges' && (
        <StudentChallengeMarketplacePage
          language={language}
          challenges={INITIAL_CHALLENGES}
          onNavigate={handleNavigate}
        />
      )}

      {navState.route === 'challenge-detail' && (
        <ChallengeDetailPage
          challenge={activeChallenge}
          proposals={proposals}
          onSubmitProposal={handleSubmitProposal}
          onNavigate={handleNavigate}
        />
      )}

      {navState.route === 'knowledge-opportunities' && (
        <KnowledgeOpportunitiesPage
          language={language}
          selectedCategory={navState.category}
          onClearCategory={() => handleNavigate({ route: 'knowledge-opportunities' })}
        />
      )}

      {navState.route === 'contact' && <ContactPage language={language} />}
    </PortalLayout>
  );
}
