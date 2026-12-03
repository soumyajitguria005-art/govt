import { RevealSection } from '../components/RevealSection';
import { BENEFICIARY_ROLES, Language, NavigationParams, translations } from '../data/portalData';
import { localizeDigits } from '../i18n';

interface AboutPageProps {
  language: Language;
  onNavigate: (params: NavigationParams) => void;
}

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const t = translations[language];

  return (
    <>
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">
            {t.about_title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            {t.about_subtitle}
          </p>
        </div>
      </section>

      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl"
        >
          <div className="lg:col-span-8 flex flex-col gap-lg">
            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                {t.about_overview_heading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                {t.about_overview_p1}
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                <strong className="text-on-surface">{t.about_overview_why_label}</strong>{' '}
                {t.about_overview_p2}
              </p>
            </div>

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                {t.about_approach_heading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {t.about_approach_body}
              </p>
            </div>

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                {t.about_school_heading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {t.about_school_body}
              </p>
            </div>

            <div className="bg-surface-low border border-outline rounded-md p-6 flex flex-col gap-md">
              <h2 className="font-headline text-headline-lg text-primary">
                {t.about_policies_heading}
              </h2>

              <div id="accessibility" className="scroll-mt-6 pt-1 border-t border-outline/70">
                <h3 className="font-headline text-headline-sm text-primary mb-1.5">
                  {t.about_accessibility_heading}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t.about_accessibility_body}
                </p>
              </div>

              <div id="privacy" className="scroll-mt-6 pt-3 border-t border-outline/70">
                <h3 className="font-headline text-headline-sm text-primary mb-1.5">
                  {t.about_privacy_heading}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t.about_privacy_body}
                </p>
              </div>

              <div id="terms" className="scroll-mt-6 pt-3 border-t border-outline/70">
                <h3 className="font-headline text-headline-sm text-primary mb-1.5">
                  {t.about_terms_heading}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t.about_terms_body}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-md">
            <div className="bg-surface-blue border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-2">
                {t.about_sidebar_heading}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                {t.about_sidebar_note}
              </p>
              <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface">
                {BENEFICIARY_ROLES.map((role, index) => (
                  <li key={role.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(role.target)}
                      className="portal-btn w-full text-left flex items-center gap-2 px-3 py-2 rounded bg-surface border border-outline hover:border-secondary hover:text-primary hover:bg-primary-container/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <span className="font-label text-label-md text-secondary tabular-nums shrink-0">
                        {localizeDigits(index + 1, language)}.
                      </span>
                      <span className="flex-1">{role.title[language]}</span>
                      <span
                        className="material-symbols-outlined text-[16px] text-secondary shrink-0"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </button>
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
