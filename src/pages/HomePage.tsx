import { HeroCarousel } from '../components/HeroCarousel';
import { PortalImage } from '../components/PortalImage';
import { RevealSection } from '../components/RevealSection';
import {
  BENEFICIARY_ROLES,
  CHALLENGE_CATEGORY_LABELS,
  HERO_CAROUSEL_SLIDES,
  Language,
  NavigationParams,
  SCHOOL_VILLAGE_ACTIVITIES,
  StudentChallenge,
  WORKFLOW_STAGES,
  translations,
} from '../data/portalData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { localizeDigits } from '../i18n';

interface HomePageProps {
  language: Language;
  challenges: StudentChallenge[];
  onNavigate: (params: NavigationParams) => void;
}

export function HomePage({ language, challenges, onNavigate }: HomePageProps) {
  const t = translations[language];
  const reducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Homepage Hero Section */}
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-xl lg:py-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                {t.hero_headline}
              </h1>
              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                {t.hero_desc}
              </p>
              <div className="flex flex-wrap items-center gap-md pt-sm w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => scrollToSection('choose-role')}
                  className="portal-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    grid_view
                  </span>
                  <span className="font-label text-label-lg">{t.btn_explore}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ route: 'community-problems' })}
                  className="portal-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-surface text-gov-green border border-gov-green hover:bg-gov-green-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gov-green"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    campaign
                  </span>
                  <span className="font-label text-label-lg">{t.btn_report}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCarousel slides={HERO_CAROUSEL_SLIDES} language={language} intervalMs={5000} />
            </div>
          </div>
        </div>
      </section>

      {/* Beneficiary Services – Choose Your Role */}
      <section id="choose-role" className="bg-surface py-xl lg:py-2xl border-b border-outline scroll-mt-4">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="flex flex-col md:flex-row md:items-baseline gap-sm md:gap-md mb-lg">
            <div className="flex items-center gap-sm">
              <span className="w-1.5 h-7 bg-primary inline-block shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">{t.role_heading}</h2>
            </div>
            <span className="hidden md:inline text-outline-strong" aria-hidden="true">
              |
            </span>
            <p className="font-body text-body-md text-on-surface-variant">{t.role_subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-md items-stretch">
            {BENEFICIARY_ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => onNavigate(role.target)}
                className={`portal-card-interactive group flex flex-col items-center text-center h-full bg-surface border border-outline rounded-md p-5 ${role.hoverBorder} ${role.hoverBg} focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}
              >
                <div
                  className={`w-12 h-12 rounded-md ${role.iconBg} ${role.iconColor} flex items-center justify-center mb-3 shrink-0`}
                >
                  <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                    {role.icon}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-primary mb-2">
                  {role.title[language]}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant flex-1 mb-4">
                  {role.description[language]}
                </p>
                <span
                  className={`inline-flex items-center gap-1 ${role.linkColor} font-label text-label-md group-hover:underline`}
                >
                  <span>{t.role_explore_cta}</span>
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

      {/* How the Network Works */}
      <section className="bg-surface-blue py-xl lg:py-2xl border-b border-outline">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="flex flex-col md:flex-row md:items-baseline gap-sm md:gap-md mb-lg">
            <div className="flex items-center gap-sm">
              <span className="w-1.5 h-7 bg-primary inline-block shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">{t.how_heading}</h2>
            </div>
            <span className="hidden md:inline text-outline-strong" aria-hidden="true">
              |
            </span>
            <p className="font-body text-body-md text-on-surface-variant">{t.how_subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            {WORKFLOW_STAGES.map((stage) => (
              <div key={stage.step} className="relative flex flex-col h-full">
                <article className="portal-card-interactive flex flex-col h-full bg-surface border border-outline hover:border-secondary/60 rounded-md p-6">
                  <div className="flex items-center gap-3 mb-3">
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
                      className={`material-symbols-outlined text-[26px] shrink-0 ${
                        stage.variant === 'secondary' ? 'text-primary' : 'text-gov-green'
                      }`}
                      aria-hidden="true"
                    >
                      {stage.icon}
                    </span>
                    <h3 className="font-headline text-headline-sm text-primary">
                      {stage.title[language]}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant flex-1">
                    {stage.description[language]}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* Student Challenge Marketplace & School-Village Programme Split Section */}
      <section className="bg-surface py-xl lg:py-2xl">
        <RevealSection className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            {/* Left 7 Columns: Student Challenge Marketplace */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-md mb-md">
                <div>
                  <div className="flex items-center gap-sm mb-1">
                    <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                    <h2 className="font-headline text-headline-lg text-primary">
                      {t.marketplace_heading}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {t.marketplace_subtitle}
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-md items-stretch">
                {challenges.slice(0, 3).map((challenge) => (
                  <article
                    key={challenge.id}
                    className="portal-card-interactive flex flex-col h-full bg-surface border border-outline hover:border-secondary rounded-md overflow-hidden"
                  >
                    <PortalImage
                      src={challenge.image}
                      alt={challenge.imageAlt[language]}
                      className="w-full h-36 object-cover border-b border-outline"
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

            {/* Right 5 Columns: School-Village Programme */}
            <div
              id="school-village"
              className="lg:col-span-5 flex flex-col bg-surface-low border border-outline rounded-md p-6 scroll-mt-6"
            >
              <div className="flex items-center gap-sm mb-1">
                <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-lg text-primary">{t.school_heading}</h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mb-md">
                {t.school_subtitle}
              </p>

              {/* Relationship Diagram */}
              <div className="bg-surface border border-outline rounded-md p-5 mb-md">
                <div className="flex flex-col items-center">
                  <div className="flex flex-col items-center text-center bg-surface-blue border border-secondary rounded-md px-5 py-3 w-full sm:w-auto">
                    <span
                      className="material-symbols-outlined text-[32px] text-primary mb-1"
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
    </>
  );
}
