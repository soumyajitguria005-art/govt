import { FormEvent, useState } from 'react';
import { PortalImage } from '../components/PortalImage';
import { NavigationParams, StudentChallenge } from '../data/portalData';

export interface StudentProposal {
  id: string;
  challengeId: string;
  teamName: string;
  approach: string;
  summary: string;
}

interface ChallengeDetailPageProps {
  challenge: StudentChallenge;
  proposals: StudentProposal[];
  onSubmitProposal: (proposal: Omit<StudentProposal, 'id'>) => void;
  onNavigate: (params: NavigationParams) => void;
}

const APPROACH_OPTIONS = [
  'Agricultural Practices',
  'Hardware / Low-cost Sensor',
  'Software / Scheduling Tool',
  'Field Research / Market Study',
  'Educational Method',
];

export function ChallengeDetailPage({
  challenge,
  proposals,
  onSubmitProposal,
  onNavigate,
}: ChallengeDetailPageProps) {
  const [teamName, setTeamName] = useState('');
  const [approach, setApproach] = useState('');
  const [summary, setSummary] = useState('');
  const [submittedBanner, setSubmittedBanner] = useState(false);

  const challengeProposals = proposals.filter((p) => p.challengeId === challenge.id);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !approach || !summary.trim()) return;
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

  return (
    <>
      {/* Breadcrumb & Title */}
      <section className="bg-surface-blue border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl py-lg">
          <button
            type="button"
            onClick={() => onNavigate({ route: 'student-challenges' })}
            className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:underline mb-3"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Student Challenge Marketplace</span>
          </button>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-2.5 py-0.5 rounded-sm bg-gov-green-container text-on-gov-green-container font-label text-label-sm">
              Verified Challenge
            </span>
            <span className="font-label text-label-md text-secondary">
              {challenge.category} • {challenge.location}
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary">
            {challenge.title}
          </h1>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-xl">
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left 8 Cols */}
          <div className="lg:col-span-8 flex flex-col gap-lg">
            <PortalImage
              src={challenge.image}
              alt={challenge.imageAlt}
              className="w-full h-72 object-cover rounded-md border border-outline"
              fallbackIcon="eco"
              fallbackLabel={challenge.title}
            />

            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-lg text-primary mb-3">
                Problem Background
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {challenge.background}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md items-stretch">
              <div className="bg-surface border border-outline rounded-md p-6 h-full">
                <h3 className="font-headline text-headline-sm text-primary mb-2">
                  Needs of the Affected Community
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {challenge.communityNeeds.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface border border-outline rounded-md p-6 h-full">
                <h3 className="font-headline text-headline-sm text-primary mb-2">
                  Expected Outcome
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  {challenge.expectedOutcomes.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-surface-blue border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-2">
                Available Supporting Information &amp; Solution Types
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mb-3">
                {challenge.supportingInfo}
              </p>
              <p className="font-body text-body-md text-on-surface">
                <strong>Accepted Approaches:</strong> {challenge.acceptedApproaches}
              </p>
            </div>

            {/* Project Progress & Feedback */}
            <div className="bg-surface border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-4">
                Project Progress &amp; Community Feedback
              </h3>
              <div className="flex flex-col gap-3">
                {challenge.progress.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded bg-surface-low border border-outline"
                  >
                    <span
                      className={`px-2 py-0.5 rounded-sm font-label text-label-sm shrink-0 ${
                        item.badgeTone === 'green'
                          ? 'bg-gov-green-container text-on-gov-green-container'
                          : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-primary">{item.title}</p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}

                {challengeProposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    className="flex items-start gap-3 p-3 rounded bg-surface-blue border border-secondary/40"
                  >
                    <span className="px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm shrink-0">
                      Proposal
                    </span>
                    <div>
                      <p className="font-title text-title-md text-primary">
                        {proposal.teamName} · {proposal.approach}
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
                Submit a Student Proposal
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                Register your student team (2–5 members) to propose a practical solution and schedule a supervised village visit.
              </p>

              {submittedBanner && (
                <div
                  className="mb-4 p-3 rounded bg-gov-green-container border border-gov-green text-on-gov-green-container font-body text-body-md"
                  role="status"
                >
                  Proposal received! Your faculty coordinator will be notified for the next field review.
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Team / School / College Name
                  </span>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g., Egra Rural High School Team B"
                    className="w-full rounded border border-outline bg-surface px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Solution Approach
                  </span>
                  <select
                    required
                    value={approach}
                    onChange={(e) => setApproach(e.target.value)}
                    className="w-full rounded border border-outline bg-surface px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Select approach...</option>
                    {APPROACH_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Proposal Summary
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Briefly outline your practical idea and how you will test it with local farmers."
                    className="w-full rounded border border-outline bg-surface px-3 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
                >
                  Submit Team Proposal
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
