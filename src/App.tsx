/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { PortalLayout } from './components/PortalLayout';
import { RoleSelectionModal } from './components/RoleSelectionModal';
import {
  CommunityProblemReport,
  FontScale,
  INITIAL_CHALLENGES,
  INITIAL_PROBLEMS,
  Language,
  NavigationParams,
  PageRoute,
  translations,
} from './data/portalData';
import { UserRoleId, isValidRoleId } from './data/roleConfig';
import { useReducedMotion } from './hooks/useReducedMotion';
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
  userRole: 'purba_medinipur_user_role',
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

function hydrateSeedTranslations(stored: CommunityProblemReport[]): CommunityProblemReport[] {
  const seedMap = new Map(INITIAL_PROBLEMS.map((item) => [item.id, item]));
  return stored.map((item) => {
    const seed = seedMap.get(item.id);
    if (!seed) return item;
    return {
      ...item,
      titleBn: item.titleBn || seed.titleBn,
      descriptionBn: item.descriptionBn || seed.descriptionBn,
      locationBn: item.locationBn || seed.locationBn,
    };
  });
}

export default function App() {
  const reducedMotion = useReducedMotion();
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

  const [selectedRole, setSelectedRole] = useState<UserRoleId | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.userRole);
      return isValidRoleId(saved) ? saved : null;
    } catch {
      return null;
    }
  });

  const [roleModalOpen, setRoleModalOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.userRole);
      return !isValidRoleId(saved);
    } catch {
      return true;
    }
  });

  const [problems, setProblems] = useState<CommunityProblemReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.problems);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return hydrateSeedTranslations(parsed);
        }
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

  useEffect(() => {
    if (!selectedRole) return;
    try {
      localStorage.setItem(STORAGE_KEYS.userRole, selectedRole);
    } catch {
      // ignore storage errors
    }
  }, [selectedRole]);

  const activeChallenge =
    INITIAL_CHALLENGES.find((c) => c.id === navState.challengeId) || INITIAL_CHALLENGES[0];

  useEffect(() => {
    const t = translations[language];
    const titleMap: Record<PageRoute, string> = {
      home: t.page_title_home,
      about: t.page_title_about,
      'community-problems': t.page_title_problems,
      'student-challenges': t.page_title_marketplace,
      'challenge-detail': `${t.page_title_challenge_detail} — ${activeChallenge.title[language]}`,
      'knowledge-opportunities': t.page_title_knowledge,
      contact: t.page_title_contact,
    };
    document.title = titleMap[navState.route];
  }, [navState.route, activeChallenge, language]);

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
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [navState, reducedMotion]);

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

  const handleConfirmRole = useCallback(
    (roleId: UserRoleId) => {
      setSelectedRole(roleId);
      setRoleModalOpen(false);
      handleNavigate({ route: 'home' });
    },
    [handleNavigate]
  );

  const pageTransitionKey = `${navState.route}-${navState.challengeId || ''}`;

  return (
    <>
      <PortalLayout
        currentRoute={navState.route}
        language={language}
        fontScale={fontScale}
        selectedRole={selectedRole}
        onLanguageChange={setLanguage}
        onFontScaleChange={setFontScale}
        onOpenRoleModal={() => setRoleModalOpen(true)}
        onNavigate={handleNavigate}
      >
        <div key={pageTransitionKey} className="portal-page-enter">
          {navState.route === 'home' && (
            <HomePage
              language={language}
              selectedRole={selectedRole}
              challenges={INITIAL_CHALLENGES}
              problems={problems}
              proposals={proposals}
              onOpenRoleModal={() => setRoleModalOpen(true)}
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
              initialCategory={navState.category}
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
              language={language}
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
        </div>
      </PortalLayout>

      <RoleSelectionModal
        isOpen={roleModalOpen}
        isFirstVisit={selectedRole === null}
        currentRole={selectedRole}
        language={language}
        onLanguageChange={setLanguage}
        onConfirmRole={handleConfirmRole}
        onClose={selectedRole !== null ? () => setRoleModalOpen(false) : undefined}
      />
    </>
  );
}
