import { useState } from 'react';
import { RevealSection } from '../components/RevealSection';
import {
  CATEGORY_LABELS,
  KNOWLEDGE_RESOURCES,
  KnowledgeResourceCategory,
  Language,
  translations,
} from '../data/portalData';
import { localizeDigits } from '../i18n';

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
      res.title.en.toLowerCase().includes(q) ||
      res.title.bn.toLowerCase().includes(q) ||
      res.description.en.toLowerCase().includes(q) ||
      res.description.bn.toLowerCase().includes(q) ||
      res.badgeText.en.toLowerCase().includes(q) ||
      res.badgeText.bn.toLowerCase().includes(q) ||
      res.highlights.some(
        (h) =>
          h.heading.en.toLowerCase().includes(q) ||
          h.heading.bn.toLowerCase().includes(q) ||
          h.detail.en.toLowerCase().includes(q) ||
          h.detail.bn.toLowerCase().includes(q) ||
          h.office.en.toLowerCase().includes(q) ||
          h.office.bn.toLowerCase().includes(q)
      );
    return matchesRole && matchesSearch;
  });

  const activeCategoryLabel = selectedCategory
    ? CATEGORY_LABELS[selectedCategory]?.[language] || selectedCategory
    : '';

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
          <div className="flex flex-col sm:flex-row sm:items-center gap-md w-full">
            <div className="relative flex items-center flex-1 w-full">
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
                aria-label={t.knowledge_search_aria}
                placeholder={t.knowledge_search_placeholder}
                className="w-full rounded border border-outline bg-surface pl-10 pr-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            {selectedCategory && (
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-2 rounded bg-surface border border-secondary text-primary">
                <span className="font-label text-label-sm">
                  {t.knowledge_showing_for} <strong>{activeCategoryLabel}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearCategory}
                  className="text-secondary hover:text-primary font-label text-label-sm underline ml-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  {t.knowledge_show_all}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl"
        >
          <p className="font-label text-label-sm text-on-surface-variant mb-lg tabular-nums">
            {t.knowledge_results_showing} {localizeDigits(filteredResources.length, language)}{' '}
            {t.knowledge_results_categories}
          </p>

          {filteredResources.length === 0 ? (
            <div className="bg-surface-low border border-outline rounded-md p-8 text-center">
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                {t.knowledge_empty}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onClearCategory();
                }}
                className="portal-btn px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {t.knowledge_view_all_btn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {filteredResources.map((resource) => {
                const isExpanded = expandedResource?.id === resource.id;
                return (
                  <article
                    key={resource.id}
                    className={`portal-card-interactive flex flex-col h-full bg-surface border rounded-md p-6 ${
                      isExpanded
                        ? 'border-secondary bg-surface-blue/30'
                        : 'border-outline hover:border-secondary/60'
                    }`}
                  >
                    <div className="flex items-center gap-sm mb-3">
                      <span
                        className={`material-symbols-outlined text-[24px] shrink-0 ${resource.iconColor}`}
                        aria-hidden="true"
                      >
                        {resource.icon}
                      </span>
                      <h2 className="font-headline text-headline-sm text-primary">
                        {resource.title[language]}
                      </h2>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                      {resource.description[language]}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline/60">
                      <span className="font-label text-label-md text-secondary">
                        {resource.badgeText[language]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedResource((prev) =>
                            prev?.id === resource.id ? null : resource
                          )
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:text-secondary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                      >
                        <span>
                          {isExpanded ? t.knowledge_hide_details : t.knowledge_view_guides}
                        </span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          {isExpanded ? 'expand_less' : 'arrow_forward'}
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="portal-expand-fade mt-4 pt-4 border-t border-outline flex flex-col gap-3">
                        {resource.highlights.map((item) => (
                          <div
                            key={item.heading.en}
                            className="p-3 rounded bg-surface border border-outline"
                          >
                            <p className="font-title text-title-md text-primary mb-1">
                              {item.heading[language]}
                            </p>
                            <p className="font-body text-body-md text-on-surface-variant mb-1.5">
                              {item.detail[language]}
                            </p>
                            <p className="font-label text-label-sm text-gov-green">
                              {t.knowledge_office_label} {item.office[language]}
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
        </RevealSection>
      </section>
    </>
  );
}
