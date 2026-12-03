import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  BENEFICIARY_ROLES,
  FontScale,
  Language,
  NavigationParams,
  PageRoute,
  translations,
} from '../data/portalData';
import { UserRoleId, getRoleConfig } from '../data/roleConfig';

interface PortalLayoutProps {
  currentRoute: PageRoute;
  language: Language;
  fontScale: FontScale;
  selectedRole: UserRoleId | null;
  onLanguageChange: (lang: Language) => void;
  onFontScaleChange: (scale: FontScale) => void;
  onOpenRoleModal: () => void;
  onNavigate: (params: NavigationParams) => void;
  children: ReactNode;
}

export function PortalLayout({
  currentRoute,
  language,
  fontScale,
  selectedRole,
  onLanguageChange,
  onFontScaleChange,
  onOpenRoleModal,
  onNavigate,
  children,
}: PortalLayoutProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dropdownItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = translations[language];
  const activeRole = getRoleConfig(selectedRole);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownTriggerRef.current?.focus();
        }
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [dropdownOpen]);

  const handleNavClick = (params: NavigationParams) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(params);
  };

  const handleDropdownTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setDropdownOpen(true);
        window.requestAnimationFrame(() => {
          dropdownItemRefs.current[0]?.focus();
        });
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setDropdownOpen(true);
      window.requestAnimationFrame(() => {
        dropdownItemRefs.current[BENEFICIARY_ROLES.length - 1]?.focus();
      });
    }
  };

  const handleDropdownItemKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % BENEFICIARY_ROLES.length;
      dropdownItemRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + BENEFICIARY_ROLES.length) % BENEFICIARY_ROLES.length;
      dropdownItemRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      dropdownItemRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      dropdownItemRefs.current[BENEFICIARY_ROLES.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      setDropdownOpen(false);
    }
  };

  const isActive = (route: PageRoute) => {
    if (route === 'student-challenges') {
      return currentRoute === 'student-challenges' || currentRoute === 'challenge-detail';
    }
    return currentRoute === route;
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-2.5 py-3.5 font-label text-label-md whitespace-nowrap border-b-4 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-saffron ${
      active
        ? 'border-saffron bg-secondary/45 text-on-primary'
        : 'border-transparent hover:bg-secondary/80 text-on-primary'
    }`;

  const mobileLinkClass = (active: boolean) =>
    `block w-full text-left px-md py-2.5 rounded font-label text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron ${
      active
        ? 'bg-secondary text-on-primary border-l-4 border-saffron'
        : 'hover:bg-secondary text-on-primary'
    }`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Government Utility Bar */}
      <div className="bg-surface-low border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-2 flex flex-wrap items-center justify-between gap-sm">
          <div className="flex flex-wrap items-center gap-x-md gap-y-1 text-on-surface-variant">
            <a
              href="#main-content"
              className="font-label text-label-sm hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
            >
              {t.skip_main}
            </a>
            <span className="text-outline-strong" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
              className="font-label text-label-sm hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
            >
              {t.screen_reader}
            </button>
            <span className="text-outline-strong" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
              className="font-label text-label-sm hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
            >
              {t.accessibility_stmt}
            </button>
          </div>

          <div className="flex items-center gap-md">
            <div
              className="flex items-center border border-outline rounded-sm bg-surface overflow-hidden"
              role="group"
              aria-label={t.text_size_controls}
            >
              <button
                type="button"
                onClick={() => onFontScaleChange('sm')}
                aria-label={t.text_size_decrease}
                aria-pressed={fontScale === 'sm'}
                className={`portal-btn px-2 py-0.5 font-label text-label-sm border-r border-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
                  fontScale === 'sm'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                {t.text_size_sm_label}
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange('md')}
                aria-label={t.text_size_default}
                aria-pressed={fontScale === 'md'}
                className={`portal-btn px-2 py-0.5 font-label text-label-sm border-r border-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
                  fontScale === 'md'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                {t.text_size_md_label}
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange('lg')}
                aria-label={t.text_size_increase}
                aria-pressed={fontScale === 'lg'}
                className={`portal-btn px-2 py-0.5 font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
                  fontScale === 'lg'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-blue'
                }`}
              >
                {t.text_size_lg_label}
              </button>
            </div>

            <div
              className="flex items-center border border-outline rounded-sm bg-surface overflow-hidden"
              role="group"
              aria-label={t.language_selector}
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                lang="en"
                className={`portal-btn px-2.5 py-0.5 font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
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
                lang="bn"
                className={`portal-btn px-2.5 py-0.5 font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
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
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-3.5 flex items-center justify-between gap-md">
          <button
            type="button"
            onClick={() => handleNavClick({ route: 'home' })}
            className="flex items-center gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm min-w-0"
          >
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-primary bg-surface-blue flex flex-col items-center justify-center shrink-0 text-primary"
              title={t.emblem_title}
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                account_balance
              </span>
              <span className="font-label text-label-sm leading-none">{t.emblem_short}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-y-0.5 sm:gap-x-4 min-w-0">
              <div className="flex flex-col justify-center min-w-0">
                <span className="font-headline text-headline-sm sm:text-[22px] lg:text-headline-lg text-primary leading-tight">
                  {t.district_title}
                </span>
                <span className="font-label text-label-md text-on-surface-variant leading-snug">
                  {t.gov_wb}
                </span>
              </div>
              <span
                className="hidden sm:block w-0.5 h-9 bg-saffron shrink-0"
                aria-hidden="true"
              />
              <span className="font-title text-title-md lg:text-[17px] text-on-surface leading-snug sm:whitespace-nowrap">
                {t.network_title}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-sm md:gap-md shrink-0">
            <button
              type="button"
              onClick={onOpenRoleModal}
              className="portal-btn hidden sm:inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded border border-secondary/35 bg-surface-blue text-primary hover:bg-primary-container/70 hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              title={`${t.role_current_label} ${activeRole.name[language]}`}
            >
              <span
                className="material-symbols-outlined text-[18px] text-secondary shrink-0"
                aria-hidden="true"
              >
                {activeRole.icon}
              </span>
              <span className="flex flex-col items-start leading-tight text-left">
                <span className="font-label text-[11px] text-on-surface-variant">
                  {activeRole.shortName[language]}
                </span>
                <span className="font-label text-label-sm text-primary inline-flex items-center gap-1">
                  <span>{t.role_change_btn}</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    swap_horiz
                  </span>
                </span>
              </span>
            </button>
            <div className="hidden xl:flex items-center gap-sm px-3 py-1.5 rounded bg-gov-green-container border border-gov-green/20 text-on-gov-green-container">
              <span className="material-symbols-outlined text-[20px] text-gov-green" aria-hidden="true">
                eco
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">{t.portal_badge}</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="portal-btn lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-primary hover:bg-surface-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={t.toggle_nav_menu}
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Navigation Bar */}
      <nav className="bg-primary text-on-primary relative z-30" aria-label={t.main_navigation}>
        <div className="max-w-[1440px] mx-auto px-md md:px-lg xl:px-2xl">
          <ul className="hidden lg:flex flex-wrap xl:flex-nowrap items-center justify-between gap-x-xs">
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
                ref={dropdownTriggerRef}
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                onKeyDown={handleDropdownTriggerKeyDown}
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
                aria-controls="beneficiary-dropdown"
                className={navLinkClass(dropdownOpen)}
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
              <div
                id="beneficiary-dropdown"
                role="menu"
                aria-label={t.nav_beneficiary}
                className={`portal-dropdown absolute left-0 top-full w-72 bg-surface text-on-surface border border-outline rounded-b-md py-xs z-40 shadow-md ${
                  dropdownOpen ? 'portal-dropdown-open' : 'portal-dropdown-closed'
                }`}
              >
                {BENEFICIARY_ROLES.map((role, index) => (
                  <button
                    key={role.id}
                    ref={(el) => {
                      dropdownItemRefs.current[index] = el;
                    }}
                    type="button"
                    role="menuitem"
                    tabIndex={dropdownOpen ? 0 : -1}
                    onClick={() => handleNavClick(role.target)}
                    onKeyDown={(e) => handleDropdownItemKeyDown(e, index)}
                    className={`w-full text-left flex items-center gap-sm px-md py-2.5 text-body-md transition-colors duration-state-change hover:bg-surface-blue hover:text-primary focus-visible:bg-surface-blue focus-visible:text-primary focus-visible:outline-none ${
                      index < BENEFICIARY_ROLES.length - 1 ? 'border-b border-outline' : ''
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] shrink-0 ${role.iconColor}`}
                      aria-hidden="true"
                    >
                      {role.icon}
                    </span>
                    <span className="leading-snug">{role.title[language]}</span>
                  </button>
                ))}
              </div>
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
            <div
              id="mobile-menu"
              className="portal-expand-fade lg:hidden py-sm border-t border-secondary"
            >
              <div className="mb-sm pb-sm border-b border-secondary/70 flex items-center justify-between gap-sm px-md">
                <span className="font-label text-label-sm text-primary-container truncate">
                  {t.role_current_label} {activeRole.shortName[language]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRoleModal();
                  }}
                  className="portal-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface text-primary font-label text-label-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    swap_horiz
                  </span>
                  <span>{t.role_change_btn}</span>
                </button>
              </div>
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
                    {t.nav_beneficiary} {t.nav_beneficiary_mobile_suffix}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_1.1fr_0.8fr] gap-8 lg:gap-10 items-start">
            {/* Column 1: Platform Identity */}
            <div className="flex flex-col gap-3 min-w-0">
              <h3 className="flex items-center gap-2 font-title text-title-md text-on-primary border-b border-secondary pb-2.5">
                <span
                  className="material-symbols-outlined text-[20px] text-saffron shrink-0"
                  aria-hidden="true"
                >
                  eco
                </span>
                <span>{t.district_title}</span>
              </h3>
              <p className="font-label text-label-md text-on-primary leading-snug">
                {t.network_title}
              </p>
              <p className="font-body text-body-md text-primary-container/90 leading-relaxed">
                {t.footer_desc}
              </p>
            </div>

            {/* Column 2: District Contact */}
            <div className="flex flex-col gap-3 min-w-0">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2.5">
                {t.footer_contact_heading}
              </h3>
              <p className="font-label text-label-md text-on-primary leading-snug">
                {t.footer_contact_office}
              </p>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-primary-container">
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-saffron mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div className="min-w-0">
                    <span className="text-primary-container/80 mr-1">
                      {t.footer_contact_phone_label}
                    </span>
                    <a
                      href="tel:03228262098"
                      className="text-on-primary hover:underline tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                    >
                      {t.footer_contact_phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-saffron mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div className="min-w-0">
                    <span className="text-primary-container/80 mr-1">
                      {t.footer_contact_email_label}
                    </span>
                    <a
                      href="mailto:dmpurb-wb@nic.in"
                      className="text-on-primary hover:underline break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                    >
                      {t.footer_contact_email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-saffron mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div className="min-w-0">
                    <span className="text-primary-container/80 mr-1">
                      {t.footer_contact_address_label}
                    </span>
                    <span>{t.footer_contact_address}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Column 3: Useful Links */}
            <div className="flex flex-col gap-3 min-w-0">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2.5">
                {t.footer_links_heading}
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-primary-container">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'choose-role' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_beneficiary}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'community-problems' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_problems}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'student-challenges' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_marketplace}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'home', section: 'school-village' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_school}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'knowledge-opportunities' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_knowledge}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'contact' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_link_contact}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Website Policies */}
            <div className="flex flex-col gap-3 min-w-0">
              <h3 className="font-title text-title-md text-on-primary border-b border-secondary pb-2.5">
                {t.footer_policies_heading}
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-primary-container">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'privacy' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_policy_privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'accessibility' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_policy_accessibility}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick({ route: 'about', section: 'terms' })}
                    className="hover:text-on-primary hover:underline text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron rounded-sm"
                  >
                    {t.footer_policy_terms}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-primary border-t border-secondary">
          <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-md flex flex-col sm:flex-row items-center justify-between gap-sm text-primary-container/85">
            <p className="font-label text-label-sm text-center sm:text-left">
              {t.footer_copyright}
            </p>
            <p className="font-label text-label-sm text-center sm:text-right">
              {t.footer_bilingual_note}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
