import { useState } from 'react';
import { PortalImage } from '../components/PortalImage';
import {
  Language,
  NavigationParams,
  StudentChallenge,
  translations,
} from '../data/portalData';

interface StudentChallengeMarketplacePageProps {
  language: Language;
  challenges: StudentChallenge[];
  onNavigate: (params: NavigationParams) => void;
}

const CHALLENGE_CATEGORIES = ['All', 'Agriculture', 'Fisheries', 'Local Business'] as const;

export function StudentChallengeMarketplacePage({
  language,
  challenges,
  onNavigate,
}: StudentChallengeMarketplacePageProps) {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<(typeof CHALLENGE_CATEGORIES)[number]>('All');

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesCat = activeCategory === 'All' || challenge.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      challenge.title.toLowerCase().includes(q) ||
      challenge.shortDescription.toLowerCase().includes(q) ||
      challenge.location.toLowerCase().includes(q) ||
      challenge.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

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
          <div className="p-4 rounded bg-surface border border-outline max-w-3xl">
            <p className="font-body text-body-md text-on-surface">
              <strong>Open to all practical disciplines:</strong> Student solutions may take the form of software, hardware, field research, agricultural practices, market studies, educational methods, or other practical community approaches.
            </p>
          </div>
        </div>
      </section>

      <section className="py-xl">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-lg">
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
                placeholder="Search challenges by title or block..."
                className="w-full rounded border border-outline bg-surface pl-10 pr-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter challenges by category">
              {CHALLENGE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change ${
                    activeCategory === cat
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline bg-surface text-on-surface hover:bg-surface-blue'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Challenge Cards Grid */}
          {filteredChallenges.length === 0 ? (
            <div className="bg-surface-low border border-outline rounded-md p-8 text-center">
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                No verified student challenges match your search or category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {filteredChallenges.map((challenge) => (
                <article
                  key={challenge.id}
                  className="flex flex-col h-full bg-surface border border-outline rounded-md overflow-hidden"
                >
                  <PortalImage
                    src={challenge.image}
                    alt={challenge.imageAlt}
                    className="w-full h-48 object-cover border-b border-outline"
                    fallbackIcon="eco"
                    fallbackLabel={challenge.title}
                  />
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm">
                        {challenge.status}
                      </span>
                      <span className="font-label text-label-sm text-secondary">
                        {challenge.category}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-primary mb-2">
                      {challenge.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                      {challenge.shortDescription}
                    </p>
                    <div className="flex items-center gap-1.5 text-on-surface-variant mb-4 font-label text-label-sm">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        location_on
                      </span>
                      <span>{challenge.location}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ route: 'challenge-detail', challengeId: challenge.id })
                      }
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
                    >
                      <span>View Challenge</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
