import { FormEvent, useState } from 'react';
import { PortalImage } from '../components/PortalImage';
import { RevealSection } from '../components/RevealSection';
import {
  APPROACH_OPTIONS,
  CHALLENGE_CATEGORY_LABELS,
  Language,
  NavigationParams,
  StudentChallenge,
  getApproachLabel,
  translations,
} from '../data/portalData';

export interface StudentProposal {
  id: string;
  challengeId: string;
  teamName: string;
  approach: string;
  summary: string;
}

interface ChallengeDetailPageProps {
  language: Language;
  challenge: StudentChallenge;
  proposals: StudentProposal[];
  onSubmitProposal: (proposal: Omit<StudentProposal, 'id'>) => void;
  onNavigate: (params: NavigationParams) => void;
}

type ProposalField = 'teamName' | 'approach' | 'summary';

export function ChallengeDetailPage({
  language,
  challenge,
  proposals,
  onSubmitProposal,
  onNavigate,
}: ChallengeDetailPageProps) {
  const t = translations[language];
  const [teamName, setTeamName] = useState('');
  const [approach, setApproach] = useState('');
  const [summary, setSummary] = useState('');
  const [submittedBanner, setSubmittedBanner] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ProposalField, boolean>>>({});

  const challengeProposals = proposals.filter((p) => p.challengeId === challenge.id);

  const clearError = (field: ProposalField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<ProposalField, boolean>> = {};
    if (!teamName.trim()) nextErrors.teamName = true;
    if (!approach) nextErrors.approach = true;
    if (!summary.trim()) nextErrors.summary = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedBanner(false);
      return;
    }

    setErrors({});
    onSubmitProposal({
      challengeId: challenge.id,
      teamName: teamName.trim(),
      approach,
      summary: summary.trim(),
    });
    setTeamName('');
    setApproach('');
    setSummary('');
    setSubmittedBanner(true);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      {/* Breadcrumb & Title */}
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <button
            type="button"
            onClick={() => onNavigate({ route: 'student-challenges' })}
            className="group inline-flex items-center gap-1 font-label text-label-md text-secondary hover:underline mb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            <span
              className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:-translate-x-0.5"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>{t.challenge_back_btn}</span>
          </button>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm">
              {t.status_verified_challenge}
            </span>
            <span className="font-label text-label-md text-secondary">
              {CHALLENGE_CATEGORY_LABELS[challenge.category][language]} •{' '}
              {challenge.location[language]}
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary">
            {challenge.title[language]}
          </h1>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-xl">
        <RevealSection
          immediate
          className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start"
        >
          {/* Left 8 Cols */}
          <div className="lg:col-span-8 flex flex-col gap-lg">
            <PortalImage
              src={challenge.image}
              alt={challenge.imageAlt[language]}
              className="w-full h-72 object-cover rounded-md border border-outline"
              fallbackIcon="eco"
              fallbackLabel={challenge.title[language]}
            />

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-3">
                {t.challenge_background_heading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {challenge.background[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md items-stretch">
              <div className="bg-surface border border-outline rounded-md p-6 h-full">
                <h3 className="font-headline text-headline-sm text-primary mb-2">
                  {t.challenge_needs_heading}
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {challenge.communityNeeds[language].map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface border border-outline rounded-md p-6 h-full">
                <h3 className="font-headline text-headline-sm text-primary mb-2">
                  {t.challenge_outcome_heading}
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {challenge.expectedOutcomes[language].map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-surface-blue border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-2">
                {t.challenge_support_heading}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                {challenge.supportingInfo[language]}
              </p>
              <p className="font-body text-body-md text-on-surface">
                <strong>{t.challenge_approaches_label}</strong>{' '}
                {challenge.acceptedApproaches[language]}
              </p>
            </div>

            {/* Project Progress & Feedback */}
            <div className="bg-surface border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-4">
                {t.challenge_progress_heading}
              </h3>
              <div className="flex flex-col gap-3">
                {challenge.progress.map((item) => (
                  <div
                    key={item.title.en}
                    className="flex items-start gap-3 p-3 rounded bg-surface-low border border-outline"
                  >
                    <span
                      className={`px-2 py-0.5 rounded-sm font-label text-label-sm shrink-0 ${
                        item.badgeTone === 'green'
                          ? 'bg-gov-green-container text-on-gov-green-container'
                          : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      {item.badge[language]}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-primary">
                        {item.title[language]}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.description[language]}
                      </p>
                    </div>
                  </div>
                ))}

                {challengeProposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    className="portal-expand-fade flex items-start gap-3 p-3 rounded bg-surface-blue border border-secondary/40"
                  >
                    <span className="px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm shrink-0">
                      {t.status_proposal}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-primary">
                        {proposal.teamName} · {getApproachLabel(proposal.approach, language)}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {proposal.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Team Participation & Proposal Submission */}
          <div className="lg:col-span-4 flex flex-col gap-lg">
            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-sm text-primary mb-2">
                {t.challenge_proposal_heading}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                {t.challenge_proposal_desc}
              </p>

              {submittedBanner && (
                <div
                  className="portal-expand-fade mb-4 p-3 rounded bg-gov-green-container border border-gov-green text-on-gov-green-container font-body text-body-md"
                  role="status"
                >
                  {t.challenge_proposal_success}
                </div>
              )}

              {hasErrors && (
                <div
                  className="portal-expand-fade mb-4 p-3 rounded bg-error-container border border-error text-on-error-container font-label text-label-sm"
                  role="alert"
                >
                  {t.val_form_error_summary}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    {t.challenge_field_team} <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    aria-invalid={Boolean(errors.teamName)}
                    value={teamName}
                    onChange={(e) => {
                      setTeamName(e.target.value);
                      clearError('teamName');
                    }}
                    placeholder={t.challenge_field_team_placeholder}
                    className={`w-full rounded border bg-surface px-3 py-2 text-body-md focus:outline-none focus:ring-1 ${
                      errors.teamName
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.teamName && (
                    <span className="font-label text-label-sm text-error">{t.val_required_team}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    {t.challenge_field_approach} <span className="text-error">*</span>
                  </span>
                  <select
                    required
                    aria-invalid={Boolean(errors.approach)}
                    value={approach}
                    onChange={(e) => {
                      setApproach(e.target.value);
                      clearError('approach');
                    }}
                    className={`w-full rounded border bg-surface px-3 py-2 text-body-md focus:outline-none focus:ring-1 ${
                      errors.approach
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  >
                    <option value="">{t.challenge_field_approach_placeholder}</option>
                    {APPROACH_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[language]}
                      </option>
                    ))}
                  </select>
                  {errors.approach && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_approach}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    {t.challenge_field_summary} <span className="text-error">*</span>
                  </span>
                  <textarea
                    rows={4}
                    required
                    aria-invalid={Boolean(errors.summary)}
                    value={summary}
                    onChange={(e) => {
                      setSummary(e.target.value);
                      clearError('summary');
                    }}
                    placeholder={t.challenge_field_summary_placeholder}
                    className={`w-full rounded border bg-surface px-3 py-2 text-body-md focus:outline-none focus:ring-1 ${
                      errors.summary
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline focus:border-primary focus:ring-primary'
                    }`}
                  />
                  {errors.summary && (
                    <span className="font-label text-label-sm text-error">
                      {t.val_required_summary}
                    </span>
                  )}
                </label>

                <button
                  type="submit"
                  className="portal-btn w-full py-2.5 px-4 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {t.challenge_submit_btn}
                </button>
              </form>
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
