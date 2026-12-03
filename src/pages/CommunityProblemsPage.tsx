import { FormEvent, useEffect, useState } from 'react';
import {
  CommunityProblemReport,
  Language,
  NavigationParams,
  ProblemStatus,
  translations,
} from '../data/portalData';

interface CommunityProblemsPageProps {
  language: Language;
  problems: CommunityProblemReport[];
  onAddProblem: (report: Omit<CommunityProblemReport, 'id' | 'status'>) => void;
  onNavigate: (params: NavigationParams) => void;
}

const PROBLEM_CATEGORIES = [
  'Agriculture',
  'Fisheries',
  'Education',
  'Employment',
  'Women’s Livelihoods',
  'Local Business',
  'Community Infrastructure',
  'Other Local Needs',
];

export function CommunityProblemsPage({
  language,
  problems,
  onAddProblem,
  onNavigate,
}: CommunityProblemsPageProps) {
  const t = translations[language];

  const [reportMode, setReportMode] = useState<'text' | 'voice'>('text');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceNoteSaved, setVoiceNoteSaved] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submittedBanner, setSubmittedBanner] = useState(false);

  const [statusFilter, setStatusFilter] = useState<'All' | ProblemStatus>('All');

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category || !location.trim() || !description.trim() || !consentChecked) {
      return;
    }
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

  const filteredProblems =
    statusFilter === 'All'
      ? problems
      : problems.filter((item) => item.status === statusFilter);

  const scrollToForm = () => {
    const el = document.getElementById('report-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-gov-green text-on-gov-green hover:bg-primary transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              add_circle
            </span>
            <span className="font-label text-label-lg">Report a Problem</span>
          </button>
        </div>
      </section>

      {/* Main Grid: Form + Problem Listings */}
      <section className="py-xl">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left 7 Cols: Report a Problem Form */}
          <div
            id="report-form"
            className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 md:p-8 scroll-mt-6"
          >
            <div className="flex items-center gap-sm mb-2">
              <span className="w-1.5 h-6 bg-primary inline-block" aria-hidden="true" />
              <h2 className="font-headline text-headline-lg text-primary">
                Submit a Community Problem
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Personal contact details are kept confidential and are never displayed publicly on the portal.
            </p>

            {submittedBanner && (
              <div
                className="mb-6 p-4 rounded border border-gov-green bg-gov-green-container text-on-gov-green-container"
                role="status"
              >
                <p className="font-label text-label-lg">Problem report submitted successfully.</p>
                <p className="font-body text-body-md mt-1">
                  Your submission has been recorded with status &ldquo;Submitted&rdquo; and queued for block-level review.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              {/* Text or Voice Report Option */}
              <div>
                <span className="block font-label text-label-md text-on-surface mb-2">
                  Reporting Mode
                </span>
                <div className="grid grid-cols-2 gap-sm">
                  <button
                    type="button"
                    onClick={() => setReportMode('text')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-label text-label-md transition-colors duration-state-change ${
                      reportMode === 'text'
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      edit_note
                    </span>
                    <span>Text Report</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportMode('voice')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-label text-label-md transition-colors duration-state-change ${
                      reportMode === 'voice'
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      mic
                    </span>
                    <span>Voice Report</span>
                  </button>
                </div>

                {reportMode === 'voice' && (
                  <div className="mt-3 p-4 rounded border border-secondary bg-surface-blue flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                    <div className="flex items-center gap-sm">
                      <span
                        className="material-symbols-outlined text-[24px] text-secondary shrink-0"
                        aria-hidden="true"
                      >
                        graphic_eq
                      </span>
                      <span className="font-body text-body-md text-on-surface">
                        {isRecording
                          ? `Recording voice note... (${formatDuration(recordingSeconds)})`
                          : voiceNoteSaved
                          ? `Voice note attached (${voiceNoteSaved}). Ready to submit with report.`
                          : 'Record a short voice note in Bengali or English describing the local issue.'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleRecording}
                      className={`px-3 py-1.5 rounded font-label text-label-sm shrink-0 transition-colors ${
                        isRecording
                          ? 'bg-error text-on-error'
                          : 'bg-secondary text-on-secondary hover:bg-primary'
                      }`}
                    >
                      {isRecording
                        ? 'Stop Recording'
                        : voiceNoteSaved
                        ? `Recorded (${voiceNoteSaved})`
                        : 'Start Recording'}
                    </button>
                  </div>
                )}
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Problem Title <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Seasonal canal siltation affecting paddy irrigation"
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Problem Category <span className="text-error">*</span>
                  </span>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Select category...</option>
                    {PROBLEM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Village, Block &amp; Location <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Egra-I Block, Purba Medinipur"
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Description of the Problem <span className="text-error">*</span>
                </span>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe who is affected, how often the issue occurs, and what support is needed."
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Optional Photograph or Supporting Evidence
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setAttachmentName(file ? file.name : '');
                  }}
                  className="w-full rounded border border-outline bg-surface-low px-3 py-2 text-body-md text-on-surface-variant"
                />
                {attachmentName && (
                  <span className="font-label text-label-sm text-secondary">
                    Attached: {attachmentName}
                  </span>
                )}
              </label>

              <label className="flex items-start gap-sm pt-xs cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-1 rounded border-outline text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface-variant">
                  I confirm this information is accurate to the best of my knowledge and consent to publishing the anonymised problem summary for community review.
                </span>
              </label>

              <div className="pt-sm">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    send
                  </span>
                  <span>Submit Report</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right 5 Cols: Reported Problems List */}
          <div className="lg:col-span-5 flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h2 className="font-headline text-headline-lg text-primary">
                Recent Community Reports
              </h2>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
                {(['All', 'Verified', 'Under Review', 'Submitted'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    aria-pressed={statusFilter === status}
                    className={`px-2.5 py-1 rounded font-label text-label-sm transition-colors duration-state-change ${
                      statusFilter === status
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline bg-surface text-on-surface hover:bg-surface-blue'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-md">
              {filteredProblems.length === 0 ? (
                <div className="bg-surface-low border border-outline rounded-md p-6 text-center">
                  <p className="font-body text-body-md text-on-surface-variant">
                    No reports found for status &ldquo;{statusFilter}&rdquo;.
                  </p>
                </div>
              ) : (
                filteredProblems.map((problem) => (
                  <article
                    key={problem.id}
                    className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-secondary">
                        {problem.category} • {problem.location}
                      </span>
                      {problem.status === 'Verified' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm shrink-0">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            verified
                          </span>
                          Verified
                        </span>
                      )}
                      {problem.status === 'Under Review' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-saffron-container text-on-saffron-container font-label text-label-sm shrink-0">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            pending
                          </span>
                          Under Review
                        </span>
                      )}
                      {problem.status === 'Submitted' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            assignment_turned_in
                          </span>
                          Submitted
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline text-headline-sm text-primary">{problem.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {problem.description}
                    </p>
                    {(problem.voiceDuration || problem.attachmentName) && (
                      <p className="font-label text-label-sm text-on-surface-variant">
                        {problem.voiceDuration ? `Voice note (${problem.voiceDuration})` : ''}
                        {problem.voiceDuration && problem.attachmentName ? ' · ' : ''}
                        {problem.attachmentName ? `Attachment: ${problem.attachmentName}` : ''}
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
                        className="font-label text-label-md text-secondary hover:underline inline-flex items-center gap-1 mt-1 w-fit"
                      >
                        View in Student Challenge Marketplace{' '}
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    )}
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
