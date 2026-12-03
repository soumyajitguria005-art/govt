import { useState } from 'react';
import { PortalImage } from '../components/PortalImage';
import { RevealSection } from '../components/RevealSection';
import {
  CHALLENGE_CATEGORY_LABELS,
  ChallengeCategoryKey,
  Language,
  NavigationParams,
  StudentChallenge,
  translations,
} from '../data/portalData';
import { localizeDigits } from '../i18n';

interface StudentChallengeMarketplacePageProps {
  language: Language;
  challenges: StudentChallenge[];
  onNavigate: (params: NavigationParams) => void;
}

const CHALLENGE_CATEGORIES: readonly ('All' | ChallengeCategoryKey)[] = [
  'All',
  'Agriculture',
  'Fisheries',
  'Local Business',
];

export function StudentChallengeMarketplacePage({
  language,
  challenges,
  onNavigate,
}: StudentChallengeMarketplacePageProps) {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ChallengeCategoryKey>('All');

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesCat = activeCategory === 'All' || challenge.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const catLabels = CHALLENGE_CATEGORY_LABELS[challenge.category];
    const matchesSearch =
      !q ||
      challenge.title.en.toLowerCase().includes(q) ||
      challenge.title.bn.toLowerCase().includes(q) ||
      challenge.shortDescription.en.toLowerCase().includes(q) ||
      challenge.shortDescription.bn.toLowerCase().includes(q) ||
      challenge.location.en.toLowerCase().includes(q) ||
      challenge.location.bn.toLowerCase().includes(q) ||
      catLabels.en.toLowerCase().includes(q) ||
      catLabels.bn.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const getCategoryButtonLabel = (cat: 'All' | ChallengeCategoryKey) => {
    if (cat === 'All') return t.marketplace_all_categories;
    return CHALLENGE_CATEGORY_LABELS[cat][language];
  };

  return (
    <>
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">
            {t.marketplace_heading}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose mb-4">
            {t.marketplace_subtitle}
          </p>
          <div className="p-4 rounded bg-surface border border-outline w-full">
            <p className="font-body text-body-md text-on-surface leading-relaxed">
              <strong>{t.marketplace_disciplines_label}</strong> {t.marketplace_disciplines_body}
            </p>
          </div>
        </div>
      </section>

      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl"
        >
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-md">
            <div className="relative flex items-center w-full md:w-96">
              <span
                className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={t.marketplace_search_aria}
                placeholder={t.marketplace_search_placeholder}
                className="w-full rounded border border-outline bg-surface pl-10 pr-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.marketplace_filter_aria}
            >
              {CHALLENGE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`portal-btn px-3 py-1.5 rounded font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    activeCategory === cat
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline bg-surface text-on-surface hover:bg-surface-blue'
                  }`}
                >
                  {getCategoryButtonLabel(cat)}
                </button>
              ))}
            </div>
          </div>

          <p className="font-label text-label-sm text-on-surface-variant mb-lg tabular-nums">
            {t.marketplace_results_showing} {localizeDigits(filteredChallenges.length, language)}{' '}
            {t.marketplace_results_of} {localizeDigits(challenges.length, language)}{' '}
            {t.marketplace_results_challenges}
          </p>

          {/* Challenge Cards Grid */}
          {filteredChallenges.length === 0 ? (
            <div className="bg-surface-low border border-outline rounded-md p-8 text-center">
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                {t.marketplace_empty}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="portal-btn px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {t.marketplace_reset_btn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {filteredChallenges.map((challenge) => (
                <article
                  key={challenge.id}
                  className="portal-card-interactive flex flex-col h-full bg-surface border border-outline hover:border-secondary rounded-md overflow-hidden"
                >
                  <PortalImage
                    src={challenge.image}
                    alt={challenge.imageAlt[language]}
                    className="w-full h-48 object-cover border-b border-outline"
                    fallbackIcon="eco"
                    fallbackLabel={challenge.title[language]}
                  />
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm">
                        {t.status_verified}
                      </span>
                      <span className="font-label text-label-sm text-secondary">
                        {CHALLENGE_CATEGORY_LABELS[challenge.category][language]}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-primary mb-2">
                      {challenge.title[language]}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                      {challenge.shortDescription[language]}
                    </p>
                    <div className="flex items-center gap-1.5 text-on-surface-variant mb-4 font-label text-label-sm">
                      <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                        location_on
                      </span>
                      <span>{challenge.location[language]}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ route: 'challenge-detail', challengeId: challenge.id })
                      }
                      className="portal-btn inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <span>{t.challenge_view_btn}</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </RevealSection>
      </section>
    </>
  );
}
