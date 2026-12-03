import { FormEvent, useState } from 'react';
import { RevealSection } from '../components/RevealSection';
import { PROJECT_SUPPORT_CONFIG, isInquiryBackendConfigured } from '../config/supportConfig';
import { Language, translations } from '../data/portalData';

interface ContactPageProps {
  language: Language;
}

type ContactField = 'fullName' | 'contactInfo' | 'subject' | 'message';
type SubmissionState = 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error';

const OFFICIAL_DISTRICT_WEBSITE = 'https://purbamedinipur.gov.in/';
const OFFICIAL_TELEPHONE_HREF = 'tel:03228262098';
const OFFICIAL_EMAIL_HREF = 'mailto:dmpurb-wb@nic.in';

export function ContactPage({ language }: ContactPageProps) {
  const t = translations[language];
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [blockName, setBlockName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [errors, setErrors] = useState<Partial<Record<ContactField, boolean>>>({});

  const enquiryCategories = [
    { value: 'beneficiary-assistance', label: t.contact_purpose_1 },
    { value: 'school-village', label: t.contact_purpose_2 },
    { value: 'community-problem-reporting', label: t.contact_purpose_3 },
    { value: 'student-challenge-marketplace', label: t.contact_purpose_4 },
    { value: 'website-technical-support', label: t.contact_purpose_5 },
  ];

  const clearError = (field: ContactField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<ContactField, boolean>> = {};
    if (!fullName.trim()) nextErrors.fullName = true;
    if (!contactInfo.trim()) nextErrors.contactInfo = true;
    if (!subject) nextErrors.subject = true;
    if (!message.trim()) nextErrors.message = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmissionState('idle');
      return;
    }

    setErrors({});

    // Never simulate a false successful submission when no backend endpoint is configured
    if (!isInquiryBackendConfigured) {
      setSubmissionState('unconfigured');
      return;
    }

    setSubmissionState('submitting');
    try {
      const response = await fetch(PROJECT_SUPPORT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contactInfo: contactInfo.trim(),
          blockName: blockName.trim(),
          subject,
          message: message.trim(),
          language,
        }),
      });

      if (!response.ok) {
        setSubmissionState('error');
        return;
      }

      setSubmissionState('success');
      setFullName('');
      setContactInfo('');
      setBlockName('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmissionState('error');
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">
            {t.contact_title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            {t.contact_subtitle}
          </p>
        </div>
      </section>

      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start"
        >
          {/* Left Column: A. District Administration Contact + Need Help? */}
          <div className="lg:col-span-5 flex flex-col gap-lg">
            <div className="bg-surface border border-outline rounded-md p-6 md:p-7">
              <p className="font-label text-label-sm text-secondary mb-1">
                {t.contact_admin_section_label}
              </p>
              <div className="flex items-center gap-sm mb-2">
                <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-headline-lg text-primary">
                  {t.contact_admin_heading}
                </h2>
              </div>
              <p className="font-title text-title-md text-on-surface mb-5 pb-3 border-b border-outline">
                {t.contact_admin_office_name}
              </p>

              <ul className="flex flex-col gap-5">
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-on-surface">
                      {t.contact_phone_label}
                    </p>
                    <a
                      href={OFFICIAL_TELEPHONE_HREF}
                      className="font-body text-body-md text-secondary hover:text-primary hover:underline tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    >
                      {t.contact_phone_value}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-on-surface">
                      {t.contact_email_label}
                    </p>
                    <a
                      href={OFFICIAL_EMAIL_HREF}
                      className="font-body text-body-md text-secondary hover:text-primary hover:underline break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    >
                      {t.contact_email_value}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-on-surface">
                      {t.contact_address_label}
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {t.contact_address_value}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-outline flex flex-col gap-3">
                <a
                  href={OFFICIAL_DISTRICT_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary hover:text-primary hover:underline w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  <span>{t.contact_official_website_link}</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <p className="font-body text-label-md text-on-surface-variant">
                  {t.contact_admin_distinction_note}
                </p>
              </div>
            </div>

            {/* Compact Need Help? Card */}
            <div className="bg-surface-low border border-outline rounded-md p-6">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="material-symbols-outlined text-[20px] text-gov-green shrink-0"
                  aria-hidden="true"
                >
                  help_outline
                </span>
                <h3 className="font-headline text-headline-sm text-primary">
                  {t.contact_need_help_heading}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                {t.contact_need_help_body}
              </p>
              <a
                href={OFFICIAL_DISTRICT_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-btn inline-flex items-center gap-1.5 px-4 py-2 rounded bg-surface border border-outline text-primary hover:border-secondary hover:bg-surface-blue font-label text-label-md mb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span>{t.contact_official_website_link}</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              <p className="font-body text-label-md text-on-surface-variant pt-3 border-t border-outline/70">
                {t.contact_need_help_note}
              </p>
            </div>
          </div>

          {/* Right Column: B. Needs-to-Action Network Support Form */}
          <div className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 md:p-8">
            <p className="font-label text-label-sm text-gov-green mb-1">
              {t.contact_project_section_label}
            </p>
            <div className="flex items-center gap-sm mb-2">
              <span className="w-1.5 h-6 bg-gov-green inline-block shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">
                {t.contact_project_heading}
              </h2>
            </div>

            <div className="mb-5 pb-4 border-b border-outline">
              <h3 className="font-title text-title-md text-on-surface mb-1">
                {t.contact_form_heading}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                {t.contact_form_desc}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-md gap-y-1.5 font-body text-body-md text-on-surface-variant">
                {enquiryCategories.map((item) => (
                  <li key={item.value} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-[16px] text-gov-green mt-1 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body text-label-md text-on-surface-variant mt-3">
                {t.contact_team_routing_note}
              </p>

              {(PROJECT_SUPPORT_CONFIG.teamEmail || PROJECT_SUPPORT_CONFIG.teamPhone) && (
                <div className="mt-3 pt-3 border-t border-outline/60 flex flex-wrap gap-x-lg gap-y-1 font-body text-body-md text-on-surface">
                  {PROJECT_SUPPORT_CONFIG.teamEmail && (
                    <a
                      href={`mailto:${PROJECT_SUPPORT_CONFIG.teamEmail}`}
                      className="inline-flex items-center gap-1.5 text-secondary hover:text-primary hover:underline break-words"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        mail
                      </span>
                      <span>{PROJECT_SUPPORT_CONFIG.teamEmail}</span>
                    </a>
                  )}
                  {PROJECT_SUPPORT_CONFIG.teamPhone && (
                    <a
                      href={`tel:${PROJECT_SUPPORT_CONFIG.teamPhone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-secondary hover:text-primary hover:underline tabular-nums"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        call
                      </span>
                      <span>{PROJECT_SUPPORT_CONFIG.teamPhone}</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Honest notice when enquiry backend is not yet connected */}
            {!isInquiryBackendConfigured && submissionState !== 'unconfigured' && (
              <div
                className="mb-6 p-4 rounded bg-saffron-container border border-saffron/60 text-on-saffron-container flex items-start gap-3"
                role="note"
              >
                <span
                  className="material-symbols-outlined text-[20px] mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  info
                </span>
                <div>
                  <p className="font-label text-label-md">{t.contact_backend_notice_title}</p>
                  <p className="font-body text-body-md mt-1">{t.contact_backend_notice_body}</p>
                </div>
              </div>
            )}

            {submissionState === 'unconfigured' && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded bg-saffron-container border border-saffron text-on-saffron-container flex items-start gap-3"
                role="alert"
              >
                <span
                  className="material-symbols-outlined text-[20px] mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  warning
                </span>
                <div>
                  <p className="font-label text-label-lg">
                    {t.contact_backend_submit_blocked_title}
                  </p>
                  <p className="font-body text-body-md mt-1">
                    {t.contact_backend_submit_blocked_body}
                  </p>
                </div>
              </div>
            )}

            {submissionState === 'error' && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded bg-error-container border border-error text-on-error-container"
                role="alert"
              >
                <p className="font-label text-label-lg">{t.contact_submit_error_title}</p>
                <p className="font-body text-body-md mt-1">{t.contact_submit_error_body}</p>
              </div>
            )}

            {submissionState === 'success' && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded bg-gov-green-container border border-gov-green text-on-gov-green-container"
                role="status"
              >
                <p className="font-label text-label-lg">{t.contact_success_title}</p>
                <p className="font-body text-body-md mt-1">{t.contact_success_body}</p>
              </div>
            )}

            {hasErrors && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded bg-error-container border border-error text-on-error-container"
                role="alert"
              >
                <p className="font-label text-label-md">{t.val_form_error_summary}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact_field_name} <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearError('fullName');
                    }}
                    placeholder={t.contact_field_name_placeholder}
                    className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                      errors.fullName
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.fullName && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_fullname}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact_field_info} <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    aria-invalid={Boolean(errors.contactInfo)}
                    value={contactInfo}
                    onChange={(e) => {
                      setContactInfo(e.target.value);
                      clearError('contactInfo');
                    }}
                    placeholder={t.contact_field_info_placeholder}
                    className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                      errors.contactInfo
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.contactInfo && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_contact}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact_field_block}
                  </span>
                  <input
                    type="text"
                    value={blockName}
                    onChange={(e) => setBlockName(e.target.value)}
                    placeholder={t.contact_field_block_placeholder}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.contact_field_subject} <span className="text-error">*</span>
                  </span>
                  <select
                    required
                    aria-invalid={Boolean(errors.subject)}
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      clearError('subject');
                    }}
                    className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                      errors.subject
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  >
                    <option value="">{t.contact_field_subject_placeholder}</option>
                    {enquiryCategories.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_subject}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.contact_field_message} <span className="text-error">*</span>
                </span>
                <textarea
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.message)}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError('message');
                  }}
                  placeholder={t.contact_field_message_placeholder}
                  className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                    errors.message
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.message && (
                  <span className="font-label text-label-sm text-error">
                    {t.val_required_message}
                  </span>
                )}
              </label>

              <div className="pt-xs">
                <button
                  type="submit"
                  disabled={submissionState === 'submitting'}
                  className="portal-btn inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary disabled:opacity-60 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    send
                  </span>
                  <span>
                    {submissionState === 'submitting'
                      ? t.contact_submitting_btn
                      : t.contact_submit_btn}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
