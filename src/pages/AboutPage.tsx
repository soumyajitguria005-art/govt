import { BENEFICIARY_ROLES, Language, NavigationParams, translations } from '../data/portalData';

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
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl">
          <div className="lg:col-span-8 flex flex-col gap-lg">
            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                Project Overview &amp; Purpose
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                The Needs-to-Action Network connects residents of Purba Medinipur directly with relevant learning resources, government schemes, livelihood guidance, market linkages, and practical problem-solving. Rather than operating as fragmented portals, it unifies citizen needs, verified community problems, and student-led innovation on one district platform.
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                <strong>Why the initiative is needed:</strong> Rural and semi-urban communities often face barriers in discovering the right scheme or guidance at the right time, while local students rarely get opportunities to apply their learning to real district challenges.
              </p>
            </div>

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                How the Needs-to-Action Approach Works
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Citizens submit needs or local problems via text, voice, or community visits. Immediate support is matched through Knowledge &amp; Opportunities, while recurring community problems are verified and published to the Student Challenge Marketplace for supervised student teams to develop and field-test practical solutions.
              </p>
            </div>

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-2">
                School–Village Adoption Model
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Multiple participating rural high schools across Purba Medinipur coordinate with 4–5 nearby villages each. Through community discovery visits, workshops, and supervised projects, schools serve as local hubs connecting village needs with student innovation and mentor support.
              </p>
            </div>

            <div
              id="accessibility"
              className="bg-surface-low border border-outline rounded-md p-6 scroll-mt-6"
            >
              <h2 className="font-headline text-headline-sm text-primary mb-2">
                Accessibility &amp; Website Policies
              </h2>
              <p id="privacy" className="font-body text-body-md text-on-surface-variant mb-2 scroll-mt-6">
                This portal is designed for screen-reader compatibility, keyboard navigation, adjustable text sizing, and bilingual (English &amp; Bengali) access. Personal reporter details are kept confidential.
              </p>
              <p id="terms" className="font-body text-body-md text-on-surface-variant scroll-mt-6">
                Official district policy documents and terms of use placeholders will be linked upon formal departmental notification.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-md">
            <div className="bg-surface-blue border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-3">
                Seven Beneficiary Groups
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface">
                {BENEFICIARY_ROLES.map((role, index) => (
                  <li key={role.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(role.target)}
                      className="text-left hover:text-secondary hover:underline transition-colors"
                    >
                      {index + 1}. {language === 'bn' ? role.titleBn : role.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
