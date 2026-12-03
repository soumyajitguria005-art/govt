import { useState } from 'react';
import { HeroCarousel } from '../components/HeroCarousel';
import { PortalImage } from '../components/PortalImage';
import { RevealSection } from '../components/RevealSection';
import {
  CHALLENGE_CATEGORY_LABELS,
  CommunityProblemReport,
  HERO_CAROUSEL_SLIDES,
  KNOWLEDGE_RESOURCES,
  Language,
  NavigationParams,
  SCHOOL_VILLAGE_ACTIVITIES,
  StudentChallenge,
  WORKFLOW_STAGES,
  translations,
} from '../data/portalData';
import { UserRoleId, getRoleConfig } from '../data/roleConfig';
import { localizeDigits } from '../i18n';
import { StudentProposal } from './ChallengeDetailPage';

interface HomePageProps {
  language: Language;
  selectedRole: UserRoleId | null;
  challenges: StudentChallenge[];
  problems: CommunityProblemReport[];
  proposals: StudentProposal[];
  onOpenRoleModal: () => void;
  onNavigate: (params: NavigationParams) => void;
}

export function HomePage({
  language,
  selectedRole,
  challenges,
  problems,
  proposals,
  onOpenRoleModal,
  onNavigate,
}: HomePageProps) {
  const t = translations[language];
  const roleConfig = getRoleConfig(selectedRole);
  const [expandedResourceId, setExpandedResourceId] = useState<string | null>(null);

  const recommendedResources = roleConfig.priorityKnowledgeIds
    .map((id) => KNOWLEDGE_RESOURCES.find((item) => item.id === id))
    .filter((item): item is (typeof KNOWLEDGE_RESOURCES)[number] => Boolean(item));

  const prioritisedChallenges = [...challenges].sort((a, b) => {
    const aIdx = roleConfig.priorityChallengeCategories.indexOf(a.category);
    const bIdx = roleConfig.priorityChallengeCategories.indexOf(b.category);
    const aRank = aIdx === -1 ? 99 : aIdx;
    const bRank = bIdx === -1 ? 99 : bIdx;
    return aRank - bRank;
  });

  const visibleChallenges =
    roleConfig.id === 'student' || roleConfig.id === 'officer' || roleConfig.id === 'community'
      ? prioritisedChallenges.slice(0, 3)
      : prioritisedChallenges.filter((item) =>
          roleConfig.priorityChallengeCategories.includes(item.category)
        );

  const verifiedCount = problems.filter((p) => p.status === 'Verified').length;
  const reviewCount = problems.filter((p) => p.status === 'Under Review').length;
  const submittedCount = problems.filter((p) => p.status === 'Submitted').length;

  return (
    <div key={roleConfig.id} className="portal-page-enter">
      {/* Personalised Role Hero Section */}
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg lg:py-2xl">
          {/* Welcome Role Strip & Change Role Control */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-outline/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-9 h-9 rounded-md ${roleConfig.iconBg} ${roleConfig.iconColor} flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {roleConfig.icon}
                </span>
              </div>
              <p className="font-label text-label-lg text-primary">
                <span className="text-on-surface-variant font-normal mr-1.5">
                  {t.role_welcome_prefix}
                </span>
                <span>{roleConfig.name[language]}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenRoleModal}
              className="portal-btn inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded border border-secondary/40 bg-surface text-primary hover:bg-primary-container/60 hover:border-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                swap_horiz
              </span>
              <span>{t.role_change_btn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                {roleConfig.dashboardHeading[language]}
              </h1>
              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                {roleConfig.dashboardSubtitle[language]}
              </p>

              {/* Role-Specific Quick Actions */}
              <div className="flex flex-wrap items-center gap-md pt-sm w-full sm:w-auto">
                {roleConfig.quickActions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => onNavigate(action.target)}
                    className={`portal-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      action.variant === 'primary'
                        ? 'bg-primary text-on-primary hover:bg-secondary focus-visible:outline-primary'
                        : 'bg-surface text-gov-green border border-gov-green hover:bg-gov-green-container focus-visible:outline-gov-green'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {action.icon}
                    </span>
                    <span>{action.label[language]}</span>
                    {action.variant === 'primary' && (
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCarousel
                slides={HERO_CAROUSEL_SLIDES}
                language={language}
                intervalMs={5000}
                initialSlideId={roleConfig.heroSlideId}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Officer Public Coordination Snapshot & Authentication Notice (Only for Officer Role) */}
      {roleConfig.showOfficerGovernancePanel && (
        <section className="bg-surface border-b border-outline py-lg">
          <RevealSection
            immediate
            className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl flex flex-col gap-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-sm">
                <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-sm text-primary">
                  {t.role_officer_stats_heading}
                </h2>
              </div>
              <span className="font-label text-label-sm text-secondary">
                {t.role_officer_auth_badge}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-md">
              <div className="bg-surface-low border border-outline rounded-md p-4">
                <p className="font-label text-label-sm text-on-surface-variant">
                  {t.role_officer_stats_total}
                </p>
                <p className="font-display text-headline-lg text-primary tabular-nums mt-1">
                  {localizeDigits(problems.length, language)}
                </p>
              </div>
              <div className="bg-gov-green-container/50 border border-gov-green/30 rounded-md p-4">
                <p className="font-label text-label-sm text-on-gov-green-container">
                  {t.role_officer_stats_verified}
                </p>
                <p className="font-display text-headline-lg text-gov-green tabular-nums mt-1">
                  {localizeDigits(verifiedCount, language)}
                </p>
              </div>
              <div className="bg-saffron-container/60 border border-saffron/40 rounded-md p-4">
                <p className="font-label text-label-sm text-on-saffron-container">
                  {t.role_officer_stats_review}
                </p>
                <p className="font-display text-headline-lg text-on-saffron-container tabular-nums mt-1">
                  {localizeDigits(reviewCount, language)}
                </p>
              </div>
              <div className="bg-primary-container/60 border border-secondary/30 rounded-md p-4">
                <p className="font-label text-label-sm text-on-primary-container">
                  {t.role_officer_stats_submitted}
                </p>
                <p className="font-display text-headline-lg text-primary tabular-nums mt-1">
                  {localizeDigits(submittedCount, language)}
                </p>
              </div>
            </div>

            <div
              className="p-4 rounded-md bg-saffron-container/70 border border-saffron/60 text-on-saffron-container flex items-start gap-3"
              role="note"
            >
              <span
                className="material-symbols-outlined text-[22px] mt-0.5 shrink-0"
                aria-hidden="true"
              >
                admin_panel_settings
              </span>
              <div>
                <p className="font-label text-label-lg">{t.role_officer_auth_heading}</p>
                <p className="font-body text-body-md mt-1">{t.role_officer_auth_body}</p>
              </div>
            </div>
          </RevealSection>
        </section>
      )}

      {/* Role-Specific Services Dashboard Grid */}
      <section id="choose-role" className="bg-surface py-xl lg:py-2xl border-b border-outline scroll-mt-4">
        <RevealSection immediate className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="flex flex-col md:flex-row md:items-baseline gap-sm md:gap-md mb-lg">
            <div className="flex items-center gap-sm">
              <span className={`w-1.5 h-7 ${roleConfig.accentBar} inline-block shrink-0`} aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">
                {roleConfig.servicesHeading[language]}
              </h2>
            </div>
            <span className="hidden md:inline text-outline-strong" aria-hidden="true">
              |
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              {roleConfig.servicesSubtitle[language]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md items-stretch">
            {roleConfig.services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onNavigate(service.target)}
                className="portal-card-interactive group text-left flex flex-col h-full bg-surface border border-outline hover:border-secondary hover:bg-surface-blue/40 rounded-md p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-11 h-11 rounded-md ${roleConfig.iconBg} ${roleConfig.iconColor} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-primary leading-snug">
                    {service.title[language]}
                  </h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                  {service.description[language]}
                </p>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary group-hover:underline">
                  <span>{service.ctaLabel[language]}</span>
                  <span
                    className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </button>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* Role-Specific Featured Section + Prioritised Community Challenges */}
      <section className="bg-surface-blue py-xl lg:py-2xl border-b border-outline">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            {/* Left 5 Cols: Role Featured Spotlight */}
            <div className="lg:col-span-5 bg-surface border border-outline rounded-md p-6 md:p-7 flex flex-col gap-md">
              <div>
                <p className="font-label text-label-sm text-gov-green mb-1">
                  {roleConfig.featureSection.eyebrow[language]}
                </p>
                <h2 className="font-headline text-headline-lg text-primary">
                  {roleConfig.featureSection.heading[language]}
                </h2>
              </div>

              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {roleConfig.featureSection.description[language]}
              </p>

              <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface">
                {roleConfig.featureSection.points[language].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-[18px] text-gov-green mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {roleConfig.showStudentJourney && (
                <div className="p-3.5 rounded bg-surface-blue border border-outline flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-primary">
                    {t.role_student_proposals_count}
                  </span>
                  <span className="font-headline text-headline-sm text-gov-green tabular-nums">
                    {localizeDigits(proposals.length, language)}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate(roleConfig.featureSection.primaryAction.target)}
                  className="portal-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {roleConfig.featureSection.primaryAction.icon}
                  </span>
                  <span>{roleConfig.featureSection.primaryAction.label[language]}</span>
                </button>
                {roleConfig.featureSection.secondaryAction && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(roleConfig.featureSection.secondaryAction!.target)
                    }
                    className="portal-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded border border-outline bg-surface text-primary hover:bg-surface-blue hover:border-secondary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>{roleConfig.featureSection.secondaryAction.label[language]}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right 7 Cols: Relevant Verified Community Challenges */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-md mb-md">
                <div>
                  <div className="flex items-center gap-sm mb-1">
                    <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                    <h2 className="font-headline text-headline-lg text-primary">
                      {roleConfig.id === 'student'
                        ? t.marketplace_heading
                        : t.role_challenges_heading}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {roleConfig.id === 'student'
                      ? t.marketplace_subtitle
                      : t.role_challenges_subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ route: 'student-challenges' })}
                  className="group font-label text-label-md text-secondary hover:underline inline-flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  <span>{t.marketplace_view_all}</span>
                  <span
                    className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  visibleChallenges.length === 1
                    ? 'md:grid-cols-1'
                    : visibleChallenges.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
                } gap-md items-stretch`}
              >
                {visibleChallenges.map((challenge) => (
                  <article
                    key={challenge.id}
                    className="portal-card-interactive flex flex-col h-full bg-surface border border-outline hover:border-secondary rounded-md overflow-hidden"
                  >
                    <PortalImage
                      src={challenge.image}
                      alt={challenge.imageAlt[language]}
                      className="w-full h-40 object-cover border-b border-outline"
                      fallbackIcon="eco"
                      fallbackLabel={challenge.title[language]}
                    />
                    <div className="flex flex-col flex-1 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm">
                          {t.status_verified}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {CHALLENGE_CATEGORY_LABELS[challenge.category][language]}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-primary mb-2">
                        {challenge.title[language]}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                        {challenge.shortDescription[language]}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ route: 'challenge-detail', challengeId: challenge.id })
                        }
                        className="portal-btn inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded bg-surface text-primary border border-outline hover:bg-surface-blue hover:border-secondary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        <span>{t.challenge_view_btn}</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Recommended Resources Prioritised for Selected Role */}
      <section className="bg-surface py-xl lg:py-2xl border-b border-outline">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="flex flex-wrap items-center justify-between gap-md mb-lg">
            <div>
              <div className="flex items-center gap-sm mb-1">
                <span className="w-1.5 h-6 bg-gov-green inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-lg text-primary">
                  {t.role_recommended_heading}
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {t.role_recommended_subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  route: 'knowledge-opportunities',
                  category: roleConfig.knowledgeCategorySlug,
                })
              }
              className="group font-label text-label-md text-secondary hover:underline inline-flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
            >
              <span>{t.role_recommended_view_all}</span>
              <span
                className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {recommendedResources.map((resource) => {
              const isExpanded = expandedResourceId === resource.id;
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
                    <h3 className="font-headline text-headline-sm text-primary">
                      {resource.title[language]}
                    </h3>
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
                        setExpandedResourceId((prev) =>
                          prev === resource.id ? null : resource.id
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
        </RevealSection>
      </section>

      {/* Shared Needs-to-Action Cycle & School-Village Programme */}
      <section className="bg-surface-low py-xl lg:py-2xl">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            {/* Left 7 Cols: How the Shared Network Works */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center gap-sm mb-1">
                <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-lg text-primary">{t.how_heading}</h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mb-md">
                {t.how_subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md items-stretch">
                {WORKFLOW_STAGES.map((stage) => (
                  <article
                    key={stage.step}
                    className="portal-card-interactive flex flex-col h-full bg-surface border border-outline hover:border-secondary/60 rounded-md p-5"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-label text-label-md shrink-0 tabular-nums ${
                          stage.variant === 'secondary'
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-gov-green text-on-gov-green'
                        }`}
                      >
                        {localizeDigits(stage.step, language)}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[24px] shrink-0 ${
                          stage.variant === 'secondary' ? 'text-primary' : 'text-gov-green'
                        }`}
                        aria-hidden="true"
                      >
                        {stage.icon}
                      </span>
                      <h3 className="font-headline text-title-md text-primary">
                        {stage.title[language]}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant flex-1">
                      {stage.description[language]}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: School-Village Programme */}
            <div
              id="school-village"
              className="lg:col-span-5 flex flex-col bg-surface border border-outline rounded-md p-6 scroll-mt-6"
            >
              <div className="flex items-center gap-sm mb-1">
                <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-lg text-primary">{t.school_heading}</h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mb-md">
                {t.school_subtitle}
              </p>

              {/* Relationship Diagram */}
              <div className="bg-surface-low border border-outline rounded-md p-5 mb-md">
                <div className="flex flex-col items-center">
                  <div className="flex flex-col items-center text-center bg-surface-blue border border-secondary rounded-md px-5 py-3 w-full sm:w-auto">
                    <span
                      className="material-symbols-outlined text-[30px] text-primary mb-1"
                      aria-hidden="true"
                    >
                      account_balance
                    </span>
                    <span className="font-headline text-title-md text-primary">
                      {t.school_diagram_hub}
                    </span>
                  </div>

                  {/* Connector Lines */}
                  <div className="w-0.5 h-5 bg-secondary" aria-hidden="true" />
                  <div className="hidden sm:block w-4/5 h-0.5 bg-secondary" aria-hidden="true" />

                  {/* 5 Connected Villages */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-sm w-full mt-sm sm:mt-0">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`flex flex-col items-center ${
                          num === 5 ? 'col-span-2 sm:col-span-1' : ''
                        }`}
                      >
                        <div className="hidden sm:block w-0.5 h-4 bg-secondary" aria-hidden="true" />
                        <div className="w-full flex flex-col items-center p-2 rounded bg-gov-green-container border border-gov-green/30 text-center">
                          <span
                            className="material-symbols-outlined text-[20px] text-gov-green"
                            aria-hidden="true"
                          >
                            home_work
                          </span>
                          <span className="font-label text-label-sm text-on-gov-green-container mt-1 tabular-nums">
                            {t.school_diagram_village} {localizeDigits(num, language)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-md p-3 rounded bg-gov-green-container/50 border border-dashed border-gov-green/40 text-center">
                  <p className="font-label text-label-md text-on-gov-green-container">
                    {t.school_diagram_note}
                  </p>
                </div>
              </div>

              {/* Supporting Activities */}
              <h3 className="font-title text-title-md text-primary mb-2">
                {t.school_activities_heading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-body-md text-on-surface-variant">
                {SCHOOL_VILLAGE_ACTIVITIES.map((activity) => (
                  <li key={activity.en} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-[16px] text-gov-green shrink-0 mt-1"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{activity[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
