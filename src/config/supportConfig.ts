/**
 * Configurable Needs-to-Action Network project support settings.
 *
 * Keep project support strictly separate from official District Administration
 * contact details. Configure environment variables when connecting the team's
 * real enquiry endpoint or support contact channels.
 */
export const PROJECT_SUPPORT_CONFIG = {
  /** Optional HTTPS endpoint that accepts JSON POST submissions from the Send an Inquiry form */
  formEndpoint: (import.meta.env.VITE_SUPPORT_FORM_ENDPOINT as string | undefined)?.trim() || '',
  /** Optional project team support email (leave empty until actual team email is assigned) */
  teamEmail: (import.meta.env.VITE_PROJECT_SUPPORT_EMAIL as string | undefined)?.trim() || '',
  /** Optional project team support phone (leave empty until actual team phone is assigned) */
  teamPhone: (import.meta.env.VITE_PROJECT_SUPPORT_PHONE as string | undefined)?.trim() || '',
} as const;

export const isInquiryBackendConfigured = Boolean(PROJECT_SUPPORT_CONFIG.formEndpoint);
