import { FormEvent, useEffect, useState } from 'react';
import { RevealSection } from '../components/RevealSection';
import {
  CommunityProblemReport,
  Language,
  NavigationParams,
  PROBLEM_CATEGORIES,
  ProblemStatus,
  getProblemCategoryLabel,
  translations,
} from '../data/portalData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { localizeDigits } from '../i18n';

interface CommunityProblemsPageProps {
  language: Language;
  problems: CommunityProblemReport[];
  initialCategory?: string;
  onAddProblem: (report: Omit<CommunityProblemReport, 'id' | 'status'>) => void;
  onNavigate: (params: NavigationParams) => void;
}

type ProblemFormField = 'title' | 'category' | 'location' | 'description' | 'consent';

const isValidProblemCategory = (value?: string): value is string =>
  Boolean(value && PROBLEM_CATEGORIES.some((item) => item.value === value));

export function CommunityProblemsPage({
  language,
  problems,
  initialCategory,
  onAddProblem,
  onNavigate,
}: CommunityProblemsPageProps) {
  const t = translations[language];
  const reducedMotion = useReducedMotion();

  const [reportMode, setReportMode] = useState<'text' | 'voice'>('text');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceNoteSaved, setVoiceNoteSaved] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(() =>
    isValidProblemCategory(initialCategory) ? initialCategory : ''
  );
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submittedBanner, setSubmittedBanner] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ProblemFormField, boolean>>>({});

  const [statusFilter, setStatusFilter] = useState<'All' | ProblemStatus>('All');

  useEffect(() => {
    if (isValidProblemCategory(initialCategory)) {
      setCategory(initialCategory);
      setErrors((prev) => {
        if (!prev.category) return prev;
        const next = { ...prev };
        delete next.category;
        return next;
      });
    }
  }, [initialCategory]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const formatDuration = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      const durationLabel = formatDuration(Math.max(recordingSeconds, 1));
      setVoiceNoteSaved(durationLabel);
    } else {
      setVoiceNoteSaved(null);
      setRecordingSeconds(0);
      setIsRecording(true);
    }
  };

  const clearError = (field: ProblemFormField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<ProblemFormField, boolean>> = {};
    if (!title.trim()) nextErrors.title = true;
    if (!category) nextErrors.category = true;
    if (!location.trim()) nextErrors.location = true;
    if (!description.trim()) nextErrors.description = true;
    if (!consentChecked) nextErrors.consent = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedBanner(false);
      return;
    }

    setErrors({});
    onAddProblem({
      title: title.trim(),
      category,
      location: location.trim(),
      description: description.trim(),
      mode: reportMode,
      voiceDuration: voiceNoteSaved || undefined,
      attachmentName: attachmentName || undefined,
    });
    setTitle('');
    setCategory('');
    setLocation('');
    setDescription('');
    setAttachmentName('');
    setConsentChecked(false);
    setVoiceNoteSaved(null);
    setIsRecording(false);
    setRecordingSeconds(0);
    setSubmittedBanner(true);
  };

  const getStatusLabel = (status: 'All' | ProblemStatus) => {
    if (status === 'All') return t.problems_filter_all;
    if (status === 'Verified') return t.status_verified;
    if (status === 'Under Review') return t.status_under_review;
    return t.status_submitted;
  };

  const filteredProblems =
    statusFilter === 'All'
      ? problems
      : problems.filter((item) => item.status === statusFilter);

  const scrollToForm = () => {
    const el = document.getElementById('report-form');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">
              {t.problems_title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              {t.problems_subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToForm}
            className="portal-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-gov-green text-on-gov-green hover:bg-primary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              add_circle
            </span>
            <span className="font-label text-label-lg">{t.problems_report_cta}</span>
          </button>
        </div>
      </section>

      {/* Main Grid: Form + Problem Listings */}
      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start"
        >
          {/* Left 7 Cols: Report a Problem Form */}
          <div
            id="report-form"
            className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 md:p-8 scroll-mt-6"
          >
            <div className="flex items-center gap-sm mb-2">
              <span className="w-1.5 h-6 bg-primary inline-block shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">
                {t.problems_form_heading}
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              {t.problems_confidential_note}
            </p>

            {submittedBanner && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded border border-gov-green bg-gov-green-container text-on-gov-green-container"
                role="status"
              >
                <p className="font-label text-label-lg">{t.problems_success_title}</p>
                <p className="font-body text-body-md mt-1">{t.problems_success_body}</p>
              </div>
            )}

            {hasErrors && (
              <div
                className="portal-expand-fade mb-6 p-4 rounded border border-error bg-error-container text-on-error-container"
                role="alert"
              >
                <p className="font-label text-label-md">{t.val_form_error_summary}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
              {/* Text or Voice Report Option */}
              <div>
                <span className="block font-label text-label-md text-on-surface mb-2">
                  {t.problems_mode_label}
                </span>
                <div className="grid grid-cols-2 gap-sm">
                  <button
                    type="button"
                    onClick={() => setReportMode('text')}
                    aria-pressed={reportMode === 'text'}
                    className={`portal-btn flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      reportMode === 'text'
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      edit_note
                    </span>
                    <span>{t.problems_mode_text}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportMode('voice')}
                    aria-pressed={reportMode === 'voice'}
                    className={`portal-btn flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      reportMode === 'voice'
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      mic
                    </span>
                    <span>{t.problems_mode_voice}</span>
                  </button>
                </div>

                {reportMode === 'voice' && (
                  <div className="portal-expand-fade mt-3 p-4 rounded border border-secondary bg-surface-blue flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                    <div className="flex items-center gap-sm">
                      <span
                        className="material-symbols-outlined text-[24px] text-secondary shrink-0"
                        aria-hidden="true"
                      >
                        graphic_eq
                      </span>
                      <span className="font-body text-body-md text-on-surface">
                        {isRecording
                          ? `${t.problems_voice_recording} (${localizeDigits(
                              formatDuration(recordingSeconds),
                              language
                            )})`
                          : voiceNoteSaved
                          ? `${t.problems_voice_attached_prefix} (${localizeDigits(
                              voiceNoteSaved,
                              language
                            )}). ${t.problems_voice_attached_suffix}`
                          : t.problems_voice_prompt}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleRecording}
                      className={`portal-btn px-3 py-1.5 rounded font-label text-label-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                        isRecording
                          ? 'bg-error text-on-error'
                          : 'bg-secondary text-on-secondary hover:bg-primary'
                      }`}
                    >
                      {isRecording
                        ? t.problems_voice_stop
                        : voiceNoteSaved
                        ? `${t.problems_voice_recorded} (${localizeDigits(
                            voiceNoteSaved,
                            language
                          )})`
                        : t.problems_voice_start}
                    </button>
                  </div>
                )}
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.problems_field_title} <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  aria-invalid={Boolean(errors.title)}
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    clearError('title');
                  }}
                  placeholder={t.problems_field_title_placeholder}
                  className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                    errors.title
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.title && (
                  <span className="font-label text-label-sm text-error">{t.val_required_title}</span>
                )}
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.problems_field_category} <span className="text-error">*</span>
                  </span>
                  <select
                    required
                    aria-invalid={Boolean(errors.category)}
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      clearError('category');
                    }}
                    className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                      errors.category
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  >
                    <option value="">{t.problems_field_category_placeholder}</option>
                    {PROBLEM_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label[language]}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_category}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.problems_field_location} <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    aria-invalid={Boolean(errors.location)}
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      clearError('location');
                    }}
                    placeholder={t.problems_field_location_placeholder}
                    className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                      errors.location
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.location && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_location}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.problems_field_description} <span className="text-error">*</span>
                </span>
                <textarea
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.description)}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    clearError('description');
                  }}
                  placeholder={t.problems_field_description_placeholder}
                  className={`w-full rounded border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:ring-1 ${
                    errors.description
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.description && (
                  <span className="font-label text-label-sm text-error">
                    {t.val_required_description}
                  </span>
                )}
              </label>

              {/* Accessible bilingual file input */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.problems_field_attachment}
                </span>
                <label className="flex flex-wrap items-center gap-3 w-full rounded border border-outline bg-surface-low px-3.5 py-2.5 cursor-pointer hover:border-secondary transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-primary">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setAttachmentName(file ? file.name : '');
                    }}
                    className="sr-only"
                  />
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-surface border border-outline font-label text-label-sm text-primary">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      upload_file
                    </span>
                    {t.problems_file_choose}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant truncate">
                    {attachmentName
                      ? `${t.problems_file_attached}: ${attachmentName}`
                      : t.problems_file_none}
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-1 pt-xs">
                <label className="flex items-start gap-sm cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    aria-invalid={Boolean(errors.consent)}
                    checked={consentChecked}
                    onChange={(e) => {
                      setConsentChecked(e.target.checked);
                      clearError('consent');
                    }}
                    className="mt-1 rounded border-outline text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    {t.problems_consent_label}
                  </span>
                </label>
                {errors.consent && (
                  <span className="font-label text-label-sm text-error">
                    {t.val_required_consent}
                  </span>
                )}
              </div>

              <div className="pt-sm">
                <button
                  type="submit"
                  className="portal-btn inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    send
                  </span>
                  <span>{t.problems_submit_btn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right 5 Cols: Reported Problems List */}
          <div className="lg:col-span-5 flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h2 className="font-headline text-headline-lg text-primary">
                {t.problems_recent_heading}
              </h2>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.problems_filter_aria}>
                {(['All', 'Verified', 'Under Review', 'Submitted'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    aria-pressed={statusFilter === status}
                    className={`portal-btn px-2.5 py-1 rounded font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      statusFilter === status
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    {getStatusLabel(status)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-md">
              {filteredProblems.length === 0 ? (
                <div className="bg-surface-low border border-outline rounded-md p-6 text-center">
                  <p className="font-body text-body-md text-on-surface-variant">
                    {t.problems_empty_prefix} &ldquo;{getStatusLabel(statusFilter)}&rdquo;
                  </p>
                </div>
              ) : (
                filteredProblems.map((problem) => {
                  const displayTitle =
                    language === 'bn' && problem.titleBn ? problem.titleBn : problem.title;
                  const displayDescription =
                    language === 'bn' && problem.descriptionBn
                      ? problem.descriptionBn
                      : problem.description;
                  const displayLocation =
                    language === 'bn' && problem.locationBn
                      ? problem.locationBn
                      : problem.location;

                  return (
                    <article
                      key={problem.id}
                      className="portal-card-interactive bg-surface border border-outline hover:border-secondary/60 rounded-md p-5 flex flex-col gap-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-secondary">
                          {getProblemCategoryLabel(problem.category, language)} • {displayLocation}
                        </span>
                        {problem.status === 'Verified' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm shrink-0">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              verified
                            </span>
                            {t.status_verified}
                          </span>
                        )}
                        {problem.status === 'Under Review' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-saffron-container text-on-saffron-container font-label text-label-sm shrink-0">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              pending
                            </span>
                            {t.status_under_review}
                          </span>
                        )}
                        {problem.status === 'Submitted' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              assignment_turned_in
                            </span>
                            {t.status_submitted}
                          </span>
                        )}
                      </div>
                      <h3 className="font-headline text-headline-sm text-primary">
                        {displayTitle}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {displayDescription}
                      </p>
                      {(problem.voiceDuration || problem.attachmentName) && (
                        <p className="font-label text-label-sm text-on-surface-variant">
                          {problem.voiceDuration
                            ? `${t.problems_voice_note_label} (${localizeDigits(
                                problem.voiceDuration,
                                language
                              )})`
                            : ''}
                          {problem.voiceDuration && problem.attachmentName ? ' · ' : ''}
                          {problem.attachmentName
                            ? `${t.problems_attachment_label}: ${problem.attachmentName}`
                            : ''}
                        </p>
                      )}
                      {problem.linkedChallengeId && (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              route: 'challenge-detail',
                              challengeId: problem.linkedChallengeId,
                            })
                          }
                          className="group font-label text-label-md text-secondary hover:underline inline-flex items-center gap-1 mt-1 w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                        >
                          <span>{t.problems_view_challenge}</span>
                          <span
                            className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </button>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
