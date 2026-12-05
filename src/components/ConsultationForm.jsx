import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton.jsx';

/**
 * Zod client-side validation schema.
 * Intentionally excludes SSN, ITIN, passport numbers, or bank account fields.
 * Also guards the free-text summary against accidental 9-digit SSN/ITIN patterns.
 */
const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  country: z
    .string()
    .trim()
    .min(2, 'Please specify your current country of residence.')
    .max(60, 'Country name is too long.'),
  situation: z.enum(
    [
      'expat-1040',
      'streamlined-amnesty',
      'foreign-llc-5472',
      'treaty-equity',
      'itin-estate',
    ],
    { errorMap: () => ({ message: 'Please select your primary filing situation.' }) }
  ),
  selectedPlan: z.string().optional(),
  summary: z
    .string()
    .trim()
    .min(12, 'Share a brief overview of your tax years or jurisdictions (min 12 chars).')
    .max(600, 'Please keep your summary under 600 characters.')
    .refine(
      (val) => !/\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/.test(val),
      'Do not include an SSN or ITIN in this form. Use our encrypted portal after intake.'
    ),
  consent: z
    .boolean()
    .refine((val) => val === true, 'Please acknowledge the privacy and security notice.'),
});

/**
 * Book Free Consultation Contact Form
 *
 * -----------------------------------------------------------------------------
 * BACKEND INTEGRATION & SECURITY ARCHITECTURE GUIDE
 * -----------------------------------------------------------------------------
 * When connecting this form to a Node.js / Express or serverless backend
 * (e.g., `POST /api/consultations`), implement the following 5 controls:
 *
 * 1. HTTPS & Transport Security:
 *    Enforce HTTPS in production (redirect HTTP -> HTTPS at the load balancer /
 *    reverse proxy) and enable HSTS headers via `helmet()`.
 *
 * 2. Strict CORS Allow-List:
 *    Never use `Access-Control-Allow-Origin: *` for intake endpoints. Configure:
 *    `cors({ origin: [process.env.APP_URL, 'https://easyustax.com'], methods: ['POST'] })`
 *
 * 3. Rate Limiting:
 *    Protect against spam and credential stuffing using `express-rate-limit`:
 *    e.g. max 5 consultation requests per IP per 15 minutes (`windowMs: 15 * 60 * 1000`).
 *
 * 4. Input Sanitization & Server-Side Re-Validation:
 *    Re-run the exact same Zod schema on the server (`req.body`), strip HTML/script
 *    tags (e.g. DOMPurify or validator.escape) before storing or emailing, and use
 *    parameterized SQL queries / Firestore typed writes.
 *
 * 5. Environment Variables for API Keys:
 *    Store CRM, scheduling, and transactional email credentials exclusively in
 *    server-side environment variables (`process.env.RESEND_API_KEY`,
 *    `process.env.HUBSPOT_ACCESS_TOKEN`). Never prefix secret keys with `VITE_`.
 * -----------------------------------------------------------------------------
 */
export function ConsultationForm({
  preselectedPlan = '',
  preselectedSituation = '',
  reducedMotion = false,
  theme = 'editorial',
}) {
  const isLedger = theme === 'ledger';
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      country: '',
      situation: preselectedSituation || 'expat-1040',
      selectedPlan: preselectedPlan || 'Global Professional ($890)',
      summary: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (preselectedPlan) {
      setValue('selectedPlan', preselectedPlan);
    }
  }, [preselectedPlan, setValue]);

  useEffect(() => {
    if (preselectedSituation) {
      setValue('situation', preselectedSituation);
    }
  }, [preselectedSituation, setValue]);

  const onSubmit = async (data) => {
    // Replace this simulated latency with a real `fetch('/api/consultations', { method: 'POST', ... })`
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmittedData(data);
  };

  const labelCls = `block text-xs font-semibold ${isLedger ? 'text-charcoal' : 'text-navy'}`;
  const reqCls = isLedger ? 'text-brass-dark' : 'text-red';
  const inputCls = isLedger
    ? 'mt-1.5 w-full rounded-lg border border-ledger-border bg-parchment/55 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-stone-muted/60 focus:border-obsidian focus:bg-white focus:outline-none'
    : 'mt-1.5 w-full rounded-lg border border-border-hairline bg-off-white/50 px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-muted/60 focus:border-navy focus:bg-white focus:outline-none';
  const errCls = `mt-1 text-xs font-medium ${isLedger ? 'text-brass-dark' : 'text-red'}`;

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-xl border p-8 shadow-sm ${
          isLedger
            ? 'border-ledger-border bg-ivory'
            : 'border-border-hairline bg-white'
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
              isLedger ? 'bg-obsidian text-brass' : 'bg-navy text-white'
            }`}
          >
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3
              className={`font-display text-2xl font-semibold ${
                isLedger ? 'text-charcoal' : 'text-navy'
              }`}
            >
              Consultation Request Received
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                isLedger ? 'text-stone-muted' : 'text-slate-muted'
              }`}
            >
              Thank you,{' '}
              <span className={`font-semibold ${isLedger ? 'text-charcoal' : 'text-navy'}`}>
                {submittedData.fullName}
              </span>
              . A licensed US cross-border Enrolled Agent covering{' '}
              <span className={`font-semibold ${isLedger ? 'text-charcoal' : 'text-navy'}`}>
                {submittedData.country}
              </span>{' '}
              will email{' '}
              <span className={`font-semibold ${isLedger ? 'text-charcoal' : 'text-navy'}`}>
                {submittedData.email}
              </span>{' '}
              within one business day with calendar times and your encrypted portal invite.
            </p>
            <div
              className={`mt-5 rounded-lg px-4 py-3 text-xs ${
                isLedger
                  ? 'bg-parchment text-charcoal/85'
                  : 'bg-off-white text-navy/80'
              }`}
            >
              Reminder: Never send sensitive documents, tax IDs, or bank statements by email. Wait
              for your private encrypted portal link.
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedData(null);
                reset();
              }}
              className={`mt-6 text-sm font-semibold underline underline-offset-4 cursor-pointer ${
                isLedger
                  ? 'text-brass-dark hover:text-charcoal'
                  : 'text-red hover:text-red-dark'
              }`}
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`relative overflow-hidden rounded-xl border p-6 pt-7 sm:p-8 sm:pt-9 ${
        isLedger
          ? 'border-ledger-border bg-white shadow-[0_18px_45px_rgba(13,17,23,0.08)]'
          : 'border-border-hairline bg-white shadow-[0_18px_45px_rgba(10,49,97,0.08)]'
      }`}
      aria-label="Book Free Consultation Form"
    >
      <div
        aria-hidden="true"
        className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${
          isLedger
            ? 'from-obsidian via-brass to-brass'
            : 'from-navy via-navy to-red'
        }`}
      />
      <div
        className={`mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
          isLedger ? 'border-ledger-border' : 'border-border-hairline'
        }`}
      >
        <div>
          <h3
            className={`font-display text-2xl font-semibold ${
              isLedger ? 'text-charcoal' : 'text-navy'
            }`}
          >
            Book Free Consultation
          </h3>
          <p className={`mt-1 text-sm ${isLedger ? 'text-stone-muted' : 'text-slate-muted'}`}>
            20-minute cross-border tax assessment · Fixed-fee written quote
          </p>
        </div>
      </div>

      {/* Mandatory Security & Zero-SSN Notice */}
      <div
        role="note"
        className={`mb-6 flex items-start gap-3 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
          isLedger
            ? 'border-brass/40 bg-parchment text-charcoal'
            : 'border-red/25 bg-red/5 text-navy'
        }`}
      >
        <AlertTriangle
          className={`mt-0.5 h-4 w-4 shrink-0 ${
            isLedger ? 'text-brass-dark' : 'text-red'
          }`}
          aria-hidden="true"
        />
        <div>
          <span className={`font-semibold ${isLedger ? 'text-charcoal' : 'text-red'}`}>
            Never send sensitive documents by email.
          </span>{' '}
          Do not enter your SSN, ITIN, passport number, or bank account details here. Tax
          documents are collected exclusively inside our encrypted client vault after onboarding.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Full Name <span className={reqCls}>*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ayesha Siddiqui"
            aria-invalid={Boolean(errors.fullName)}
            {...register('fullName')}
            className={inputCls}
          />
          {errors.fullName && (
            <p role="alert" className={errCls}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelCls}>
            Email Address <span className={reqCls}>*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className={inputCls}
          />
          {errors.email && (
            <p role="alert" className={errCls}>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Country of Residence */}
        <div>
          <label htmlFor="country" className={labelCls}>
            Country of Residence <span className={reqCls}>*</span>
          </label>
          <input
            id="country"
            type="text"
            autoComplete="country-name"
            placeholder="e.g. UK, UAE, Pakistan, India, Canada"
            aria-invalid={Boolean(errors.country)}
            {...register('country')}
            className={inputCls}
          />
          {errors.country && (
            <p role="alert" className={errCls}>
              {errors.country.message}
            </p>
          )}
        </div>

        {/* Primary Filing Situation */}
        <div>
          <label htmlFor="situation" className={labelCls}>
            Primary Filing Situation <span className={reqCls}>*</span>
          </label>
          <select
            id="situation"
            aria-invalid={Boolean(errors.situation)}
            {...register('situation')}
            className={inputCls}
          >
            <option value="expat-1040">US Citizen / Green Card Abroad (1040 + FBAR)</option>
            <option value="streamlined-amnesty">Streamlined Offshore Amnesty (Catch-Up)</option>
            <option value="foreign-llc-5472">Non-Resident US LLC / Form 5472</option>
            <option value="treaty-equity">Treaty Optimization, RSUs &amp; Foreign Funds</option>
            <option value="itin-estate">ITIN Application or Foreign Gift (Form 3520)</option>
          </select>
          {errors.situation && (
            <p role="alert" className={errCls}>
              {errors.situation.message}
            </p>
          )}
        </div>
      </div>

      {/* Selected Plan (Pre-filled from pricing cards or estimator) */}
      <div className="mt-4">
        <label htmlFor="selectedPlan" className={labelCls}>
          Preferred Service Tier
        </label>
        <input
          id="selectedPlan"
          type="text"
          {...register('selectedPlan')}
          className={inputCls}
        />
      </div>

      {/* Brief Non-Sensitive Overview */}
      <div className="mt-4">
        <label htmlFor="summary" className={labelCls}>
          Brief Situation Summary (No SSN/ITIN) <span className={reqCls}>*</span>
        </label>
        <textarea
          id="summary"
          rows={3}
          placeholder="Mention tax years needed, residency timeline, or entity type without personal ID numbers."
          aria-invalid={Boolean(errors.summary)}
          {...register('summary')}
          className={inputCls}
        />
        {errors.summary && (
          <p role="alert" className={errCls}>
            {errors.summary.message}
          </p>
        )}
      </div>

      {/* Consent Checkbox */}
      <div className="mt-4">
        <label
          className={`flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer ${
            isLedger ? 'text-stone-muted' : 'text-slate-muted'
          }`}
        >
          <input
            type="checkbox"
            {...register('consent')}
            className={`mt-0.5 h-4 w-4 rounded ${
              isLedger
                ? 'border-ledger-border text-obsidian focus:ring-obsidian'
                : 'border-border-hairline text-navy focus:ring-navy'
            }`}
          />
          <span>
            I confirm I have not included an SSN, ITIN, or financial account number, and agree to
            receive a consultation scheduling link from easyUS Tax.
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className={errCls}>
            {errors.consent.message}
          </p>
        )}
      </div>

      {/* Submit CTA */}
      <div className="mt-6">
        <MagneticButton
          type="submit"
          variant={isLedger ? 'brass' : 'primary'}
          disabled={isSubmitting}
          reducedMotion={reducedMotion}
          className="w-full py-3.5"
        >
          {isSubmitting ? 'Securing Request...' : 'Request Free Consultation'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </div>

      {/* Privacy & Encryption Trust Indicators */}
      <div
        className={`mt-6 grid grid-cols-1 gap-3 border-t pt-4 text-xs sm:grid-cols-3 ${
          isLedger
            ? 'border-ledger-border text-stone-muted'
            : 'border-border-hairline text-slate-muted'
        }`}
      >
        <div className="flex items-center gap-2">
          <Lock
            className={`h-3.5 w-3.5 shrink-0 ${
              isLedger ? 'text-brass-dark' : 'text-navy'
            }`}
            aria-hidden="true"
          />
          <span>256-Bit TLS Encrypted</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck
            className={`h-3.5 w-3.5 shrink-0 ${
              isLedger ? 'text-brass-dark' : 'text-navy'
            }`}
            aria-hidden="true"
          />
          <span>Zero-SSN Public Intake</span>
        </div>
        <div className="flex items-center gap-2">
          <FileCheck2
            className={`h-3.5 w-3.5 shrink-0 ${
              isLedger ? 'text-brass-dark' : 'text-navy'
            }`}
            aria-hidden="true"
          />
          <span>IRS Authorized E-File</span>
        </div>
      </div>
    </form>
  );
}
