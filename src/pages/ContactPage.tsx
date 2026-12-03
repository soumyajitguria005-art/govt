import { FormEvent, useState } from 'react';
import { Language, translations } from '../data/portalData';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const t = translations[language];
  const [fullName, setFullName] = useState('');
  const [blockName, setBlockName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contactInfo.trim() || !message.trim()) return;
    setSubmitted(true);
    setFullName('');
    setBlockName('');
    setContactInfo('');
    setMessage('');
  };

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
        <div className="max-w-[1440px] mx-auto px-md md:px-lg lg:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left 5 Cols: Official Placeholders */}
          <div className="lg:col-span-5 flex flex-col gap-md">
            <div className="bg-surface border border-outline rounded-md p-6">
              <h2 className="font-headline text-headline-sm text-primary mb-4">
                Official District Contact (Placeholders)
              </h2>
              <ul className="flex flex-col gap-md">
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary mt-0.5"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-md text-on-surface">
                      District Administration Helpline
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      [District Contact Number Placeholder — To be updated with authorised number]
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary mt-0.5"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div>
                    <p className="font-label text-label-md text-on-surface">Official Email</p>
                    <p className="font-body text-body-md text-on-surface-variant break-all">
                      [official-email@purbamedinipur-placeholder.gov.in]
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-md text-on-surface">Office Address</p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      [District Collectorate / Needs-to-Action Cell, Tamluk, Purba Medinipur, West Bengal — Address Placeholder]
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-surface-low border border-outline rounded-md p-6">
              <h3 className="font-headline text-headline-sm text-primary mb-2">
                Help &amp; Support Hours
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Monday to Friday, 10:00 AM – 5:30 PM (excluding state government holidays). Citizens may also visit their nearest Gram Panchayat or Block Development Office facilitation desk.
              </p>
            </div>
          </div>

          {/* Right 7 Cols: Contact Form */}
          <div className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 md:p-8">
            <h2 className="font-headline text-headline-lg text-primary mb-2">Send an Inquiry</h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Use this form for general questions, school–village participation requests, or technical assistance.
            </p>

            {submitted && (
              <div
                className="mb-6 p-4 rounded bg-gov-green-container border border-gov-green text-on-gov-green-container"
                role="status"
              >
                <p className="font-label text-label-lg">Inquiry submitted successfully.</p>
                <p className="font-body text-body-md mt-1">
                  Thank you for contacting the Purba Medinipur District Needs-to-Action Network.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Full Name <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Block / Municipality
                  </span>
                  <input
                    type="text"
                    value={blockName}
                    onChange={(e) => setBlockName(e.target.value)}
                    placeholder="e.g., Tamluk, Contai, Haldia, Egra"
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Email or Phone <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="Enter email address or 10-digit phone number"
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Message <span className="text-error">*</span>
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message or support request..."
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    send
                  </span>
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
