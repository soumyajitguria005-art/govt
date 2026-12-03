import { useEffect, useState } from 'react';
import { Language, translations } from '../data/portalData';
import { ROLE_CONFIGS, UserRoleId } from '../data/roleConfig';

interface RoleSelectionModalProps {
  isOpen: boolean;
  isFirstVisit: boolean;
  currentRole: UserRoleId | null;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onConfirmRole: (roleId: UserRoleId) => void;
  onClose?: () => void;
}

export function RoleSelectionModal({
  isOpen,
  isFirstVisit,
  currentRole,
  language,
  onLanguageChange,
  onConfirmRole,
  onClose,
}: RoleSelectionModalProps) {
  const t = translations[language];
  const [pendingRole, setPendingRole] = useState<UserRoleId | null>(currentRole);

  useEffect(() => {
    if (isOpen) {
      setPendingRole(currentRole);
    }
  }, [isOpen, currentRole]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isFirstVisit && onClose) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isFirstVisit, onClose]);

  if (!isOpen) return null;

  const selectedConfig = ROLE_CONFIGS.find((role) => role.id === pendingRole) || null;

  const handleContinue = () => {
    if (!pendingRole) return;
    onConfirmRole(pendingRole);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/65 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
      aria-describedby="role-modal-subtitle"
    >
      <div className="portal-expand-fade relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-surface border border-outline rounded-md shadow-xl overflow-hidden my-auto">
        {/* Official Navy Top Accent & Header */}
        <div className="bg-primary text-on-primary px-5 sm:px-7 py-4 sm:py-5 border-b-4 border-saffron shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span
                className="material-symbols-outlined text-[24px] text-saffron shrink-0"
                aria-hidden="true"
              >
                account_balance
              </span>
              <h2
                id="role-modal-title"
                className="font-display text-headline-sm sm:text-headline-lg text-on-primary leading-snug"
              >
                {t.role_modal_heading}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div
                className="flex items-center border border-secondary rounded-sm bg-primary/60 overflow-hidden"
                role="group"
                aria-label={t.language_selector}
              >
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  aria-pressed={language === 'en'}
                  lang="en"
                  className={`px-2.5 py-1 font-label text-label-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron ${
                    language === 'en'
                      ? 'bg-surface text-primary'
                      : 'text-on-primary hover:bg-secondary'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('bn')}
                  aria-pressed={language === 'bn'}
                  lang="bn"
                  className={`px-2.5 py-1 font-label text-label-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron ${
                    language === 'bn'
                      ? 'bg-surface text-primary'
                      : 'text-on-primary hover:bg-secondary'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              {!isFirstVisit && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.role_modal_close_aria}
                  className="inline-flex items-center justify-center w-9 h-9 rounded border border-secondary text-on-primary hover:bg-secondary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>
          </div>

          <p
            id="role-modal-subtitle"
            className="font-body text-body-md text-primary-container/95 mt-1.5 w-full text-left"
          >
            {t.role_modal_subtitle}
          </p>
        </div>

        {/* Scrollable 9-Role Grid */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 bg-surface-low">
          <div
            role="radiogroup"
            aria-label={t.role_modal_dialog_aria}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
          >
            {ROLE_CONFIGS.map((role) => {
              const isSelected = pendingRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setPendingRole(role.id)}
                  className={`portal-card-interactive text-left flex flex-col h-full rounded-md border p-4 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'border-primary bg-primary-container/55 ring-1 ring-primary'
                      : 'border-outline bg-surface hover:border-secondary hover:bg-surface-blue/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-md ${role.iconBg} ${role.iconColor} flex items-center justify-center shrink-0`}
                      >
                        <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                          {role.icon}
                        </span>
                      </div>
                      <span className="font-headline text-title-md text-primary leading-snug">
                        {role.name[language]}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-full border shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'bg-primary border-primary text-on-primary'
                          : 'border-outline-strong bg-surface text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[14px]">check</span>
                    </span>
                  </div>

                  <ul className="flex flex-col gap-1 font-body text-label-md text-on-surface-variant flex-1">
                    {role.modalHighlights[language].map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-secondary mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="bg-surface border-t border-outline px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="font-label text-label-md text-on-surface">
              {selectedConfig ? (
                <>
                  <span className="text-on-surface-variant mr-1.5">
                    {t.role_modal_selected_label}
                  </span>
                  <strong className="text-primary">{selectedConfig.name[language]}</strong>
                </>
              ) : (
                <span className="text-on-surface-variant">{t.role_modal_none_selected}</span>
              )}
            </p>
            <p className="font-body text-label-sm text-on-surface-variant mt-0.5">
              {t.role_modal_change_note}
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 shrink-0">
            {!isFirstVisit && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="portal-btn px-4 py-2.5 min-h-[44px] rounded border border-outline bg-surface text-on-surface hover:bg-surface-blue font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {t.role_modal_cancel}
              </button>
            )}
            <button
              type="button"
              disabled={!pendingRole}
              onClick={handleContinue}
              className="portal-btn inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary disabled:opacity-45 disabled:cursor-not-allowed font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{t.role_modal_continue}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
