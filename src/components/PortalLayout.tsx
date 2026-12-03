import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  BENEFICIARY_ROLES,
  FontScale,
  Language,
  NavigationParams,
  PageRoute,
  translations,
} from '../data/portalData';

interface PortalLayoutProps {
  currentRoute: PageRoute;
  language: Language;
  fontScale: FontScale;
  onLanguageChange: (lang: Language) => void;
  onFontScaleChange: (scale: FontScale) => void;
  onNavigate: (params: NavigationParams) => void;
  children: ReactNode;
}

export function PortalLayout({
  currentRoute,
  language,
  fontScale,
  onLanguageChange,
  onFontScaleChange,
  onNavigate,
  children,
}: PortalLayoutProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const t = translations[language];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (params: NavigationParams) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(params);
  };

  const isActive = (route: PageRoute) => {
    if (route === 'student-challenges') {
      return currentRoute === 'student-challenges' || currentRoute === 'challenge-detail';
    }
    return currentRoute === route;
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-2 py-3.5 font-label text-label-md whitespace-nowrap border-b-4 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron ${
      active
        ? 'border-saffron bg-secondary/40 text-on-primary'
        : 'border-transparent hover:bg-secondary text-on-primary'
    }`;

  const mobileLinkClass = (active: boolean) =>
    `block w-full text-left px-md py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
      active
        ? 'bg-secondary text-on-primary border-l-4 border-saffron'
        : 'hover:bg-secondary text-on-primary'
    }`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Government Utility Bar */}
      <div className="bg-surface-low border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-2 flex flex-wrap items-center justify-between gap-sm">
          <div className="flex flex-wrap items-center gap-md text-on-surface-variant">
            <a
              href="#main-content"
              className="font-label text-label-sm hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t.skip_main}
            </a>
            <span className="text-outline-strong" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
              className="font-label text-label-sm hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t.screen_reader}
            </button>
            <span className="text-outline-strong" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
              className="font-label text-label-sm hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t.accessibility_stmt}
            </button>
          </div>

          <div className="flex items-center gap-md">
            <div
              className="flex items-center border border-outline rounded-sm bg-surface overflow-hidden"
              role="group"
              aria-label="Text size controls"
            >
              <button
                type="button"
                onClick={() => onFontScaleChange('sm')}
                aria-label="Decrease text size"
                aria-pressed={fontScale === 'sm'}
                className={`px-2 py-0.5 font-label text-label-sm border-r border-outline transition-colors duration-state-change ${
                  fontScale === 'sm'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange('md')}
                aria-label="Default text size"
                aria-pressed={fontScale === 'md'}
                className={`px-2 py-0.5 font-label text-label-sm border-r border-outline transition-colors duration-state-change ${
                  fontScale === 'md'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange('lg')}
                aria-label="Increase text size"
                aria-pressed={fontScale === 'lg'}
                className={`px-2 py-0.5 font-label text-label-sm transition-colors duration-state-change ${
                  fontScale === 'lg'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                A+
              </button>
            </div>

            <div
              className="flex items-center border border-outline rounded-sm bg-surface overflow-hidden"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-0.5 font-label text-label-sm transition-colors duration-state-change ${
                  language === 'en'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                aria-pressed={language === 'bn'}
                className={`px-2.5 py-0.5 font-label text-label-sm transition-colors duration-state-change ${
                  language === 'bn'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Government Header */}
      <header className="bg-surface border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-md flex items-center justify-between gap-md">
          <button
            type="button"
            onClick={() => handleNavClick({ route: 'home' })}
            className="flex items-center gap-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            <div
              className="w-14 h-14 rounded-full border-2 border-primary bg-surface-blue flex flex-col items-center justify-center shrink-0 text-primary"
              title="Official Government of West Bengal Emblem Placeholder"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                account_balance
              </span>
              <span className="font-label text-label-sm leading-none">WB</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-md text-on-surface-variant">{t.gov_wb}</span>
              <span className="font-headline text-headline-lg text-primary leading-tight">
                {t.district_title}
              </span>
              <div className="flex items-center gap-sm mt-0.5">
                <span className="w-1 h-4 bg-saffron inline-block shrink-0" aria-hidden="true" />
                <span className="font-title text-title-md text-on-surface">{t.network_title}</span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-md">
            <div className="hidden md:flex items-center gap-sm px-3 py-1.5 rounded bg-gov-green-container border border-gov-green/20 text-on-gov-green-container">
              <span className="material-symbols-outlined text-[20px] text-gov-green" aria-hidden="true">
                eco
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">{t.portal_badge}</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline bg-surface text-primary hover:bg-surface-blue"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Navigation Bar */}
      <nav className="bg-primary text-on-primary relative z-30" aria-label="Main navigation">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg xl:px-2xl">
          <ul className="hidden lg:flex items-center justify-between gap-xs">
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'home' })}
                aria-current={isActive('home') ? 'page' : undefined}
                className={navLinkClass(isActive('home'))}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  home
                </span>
                <span>{t.nav_home}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'about' })}
                aria-current={isActive('about') ? 'page' : undefined}
                className={navLinkClass(isActive('about'))}
              >
                <span>{t.nav_about}</span>
              </button>
            </li>
            <li className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-controls="beneficiary-dropdown"
                className={navLinkClass(false)}
              >
                <span>{t.nav_beneficiary}</span>
                <span
                  className={`material-symbols-outlined text-[18px] transition-transform duration-state-change ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {dropdownOpen && (
                <div
                  id="beneficiary-dropdown"
                  className="absolute left-0 top-full w-72 bg-surface text-on-surface border border-outline rounded-b-md py-xs z-40 shadow-sm"
                >
                  {BENEFICIARY_ROLES.map((role, index) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleNavClick(role.target)}
                      className={`w-full text-left flex items-center gap-sm px-md py-2.5 text-body-md hover:bg-surface-blue hover:text-primary ${
                        index < BENEFICIARY_ROLES.length - 1 ? 'border-b border-outline' : ''
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${role.iconColor}`}
                        aria-hidden="true"
                      >
                        {role.icon}
                      </span>
                      <span>{language === 'bn' ? role.titleBn : role.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'community-problems' })}
                aria-current={isActive('community-problems') ? 'page' : undefined}
                className={navLinkClass(isActive('community-problems'))}
              >
                <span>{t.nav_problems}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'student-challenges' })}
                aria-current={isActive('student-challenges') ? 'page' : undefined}
                className={navLinkClass(isActive('student-challenges'))}
              >
                <span>{t.nav_marketplace}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'home', section: 'school-village' })}
                className={navLinkClass(false)}
              >
                <span>{t.nav_school}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'knowledge-opportunities' })}
                aria-current={isActive('knowledge-opportunities') ? 'page' : undefined}
                className={navLinkClass(isActive('knowledge-opportunities'))}
              >
                <span>{t.nav_knowledge}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick({ route: 'contact' })}
                aria-current={isActive('contact') ? 'page' : undefined}
                className={navLinkClass(isActive('contact'))}
              >
                <span>{t.nav_contact}</span>
              </button>
            </li>
          </ul>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div id="mobile-menu" className="lg:hidden py-sm border-t border-secondary">
              <ul className="flex flex-col gap-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home' })}
                    className={mobileLinkClass(isActive('home'))}
                  >
                    {t.nav_home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about' })}
                    className={mobileLinkClass(isActive('about'))}
                  >
                    {t.nav_about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'choose-role' })}
                    className={mobileLinkClass(false)}
                  >
                    {t.nav_beneficiary} (7 Roles)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'community-problems' })}
                    className={mobileLinkClass(isActive('community-problems'))}
                  >
                    {t.nav_problems}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'student-challenges' })}
                    className={mobileLinkClass(isActive('student-challenges'))}
                  >
                    {t.nav_marketplace}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'school-village' })}
                    className={mobileLinkClass(false)}
                  >
                    {t.nav_school}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'knowledge-opportunities' })}
                    className={mobileLinkClass(isActive('knowledge-opportunities'))}
                  >
                    {t.nav_knowledge}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'contact' })}
                    className={mobileLinkClass(isActive('contact'))}
                  >
                    {t.nav_contact}
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-on-primary mt-auto">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-lg">
            {/* Column 1 */}
            <div className="lg:col-span-4 flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-[24px] text-saffron" aria-hidden="true">
                  eco
                </span>
                <div>
                  <p className="font-headline text-headline-sm text-on-primary">{t.district_title}</p>
                  <p className="font-title text-title-md text-primary-container">{t.network_title}</p>
                </div>
              </div>
              <p className="font-body text-body-md text-primary-container/90 max-w-sm mt-xs">
                An integrated district-level citizen support, community problem reporting, and student innovation platform under the Government of West Bengal.
              </p>
            </div>

            {/* Column 2: Contact */}
            <div className="lg:col-span-3 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2">
                Contact
              </h3>
              <ul className="flex flex-col gap-sm font-body text-body-md text-primary-container">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    call
                  </span>
                  <span>District Administration Contact (Placeholder)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <span className="break-all">official-email@purbamedinipur-placeholder.gov.in</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <span>
                    District Collectorate Office, Tamluk, Purba Medinipur, West Bengal (Placeholder)
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Useful Links */}
            <div className="lg:col-span-3 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2">
                Useful Links
              </h3>
              <ul className="flex flex-col gap-xs font-body text-body-md text-primary-container">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about' })}
                    className="hover:underline text-left"
                  >
                    About the Initiative
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'choose-role' })}
                    className="hover:underline text-left"
                  >
                    Beneficiary Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'student-challenges' })}
                    className="hover:underline text-left"
                  >
                    Student Challenge Marketplace
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'school-village' })}
                    className="hover:underline text-left"
                  >
                    School–Village Programme
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'knowledge-opportunities' })}
                    className="hover:underline text-left"
                  >
                    Knowledge &amp; Opportunities
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'community-problems' })}
                    className="hover:underline text-left"
                  >
                    Report a Problem
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Website Policies */}
            <div className="lg:col-span-2 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2">
                Website Policies
              </h3>
              <ul className="flex flex-col gap-xs font-body text-body-md text-primary-container">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'privacy' })}
                    className="hover:underline text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
                    className="hover:underline text-left"
                  >
                    Accessibility
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'terms' })}
                    className="hover:underline text-left"
                  >
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-primary border-t border-secondary">
          <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-md flex flex-col sm:flex-row items-center justify-between gap-sm text-primary-container/80">
            <p className="font-label text-label-sm text-center sm:text-left">
              © Purba Medinipur District Needs-to-Action Network, Government of West Bengal. Official District Website Identity Placeholder.
            </p>
            <p className="font-label text-label-sm">
              Designed for accessibility &amp; bilingual citizen access
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
