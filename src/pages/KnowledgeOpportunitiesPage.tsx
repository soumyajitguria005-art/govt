import { useState } from 'react';
import {
  CATEGORY_LABELS,
  KNOWLEDGE_RESOURCES,
  KnowledgeResourceCategory,
  Language,
  translations,
} from '../data/portalData';

interface KnowledgeOpportunitiesPageProps {
  language: Language;
  selectedCategory?: string;
  onClearCategory: () => void;
}

export function KnowledgeOpportunitiesPage({
  language,
  selectedCategory,
  onClearCategory,
}: KnowledgeOpportunitiesPageProps) {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedResource, setExpandedResource] = useState<KnowledgeResourceCategory | null>(null);

  const filteredResources = KNOWLEDGE_RESOURCES.filter((res) => {
    const matchesRole = !selectedCategory || res.roleCategories.includes(selectedCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      res.title.toLowerCase().includes(q) ||
      res.description.toLowerCase().includes(q) ||
      res.badgeText.toLowerCase().includes(q) ||
      res.highlights.some(
        (h) =>
          h.heading.toLowerCase().includes(q) ||
          h.detail.toLowerCase().includes(q) ||
          h.office.toLowerCase().includes(q)
      );
    return matchesRole && matchesSearch;
  });

  return (
    <>
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">
            {t.knowledge_title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose mb-md">
            {t.knowledge_subtitle}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-md">
            <div className="relative flex items-center max-w-xl w-full">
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
                placeholder="Search schemes, training, farming, fisheries, or jobs..."
                className="w-full rounded border border-outline bg-surface pl-10 pr-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            {selectedCategory && (
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded bg-surface border border-secondary text-primary">
                <span className="font-label text-label-sm">
                  Showing resources for: <strong>{CATEGORY_LABELS[selectedCategory] || selectedCategory}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearCategory}
                  className="text-secondary hover:text-primary font-label text-label-sm underline ml-1"
                >
                  Show all
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-xl">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          {filteredResources.length === 0 ? (
            <div className="bg-surface-low border border-outline rounded-md p-8 text-center">
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                No matching knowledge resources or opportunities found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onClearCategory();
                }}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
              >
                View All Resources
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {filteredResources.map((resource) => {
                const isExpanded = expandedResource?.id === resource.id;
                return (
                  <article
                    key={resource.id}
                    className={`flex flex-col h-full bg-surface border rounded-md p-6 transition-colors duration-state-change ${
                      isExpanded ? 'border-secondary bg-surface-blue/30' : 'border-outline'
                    }`}
                  >
                    <div className="flex items-center gap-sm mb-3">
                      <span
                        className={`material-symbols-outlined text-[24px] ${resource.iconColor}`}
                        aria-hidden="true"
                      >
                        {resource.icon}
                      </span>
                      <h2 className="font-headline text-headline-sm text-primary">
                        {resource.title}
                      </h2>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                      {resource.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline/60">
                      <span className="font-label text-label-md text-secondary">
                        {resource.badgeText}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedResource((prev) =>
                            prev?.id === resource.id ? null : resource
                          )
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:text-secondary hover:underline"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Guides'}</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          {isExpanded ? 'expand_less' : 'arrow_forward'}
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-outline flex flex-col gap-3">
                        {resource.highlights.map((item) => (
                          <div
                            key={item.heading}
                            className="p-3 rounded bg-surface border border-outline"
                          >
                            <p className="font-title text-title-md text-primary mb-1">
                              {item.heading}
                            </p>
                            <p className="font-body text-body-md text-on-surface-variant mb-1.5">
                              {item.detail}
                            </p>
                            <p className="font-label text-label-sm text-gov-green">
                              Facilitating Office: {item.office}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
