'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionTransition } from '@/components/ui/SectionTransition';

type ClassOption = 'Dance' | 'Zumba' | 'Gymnastics';

interface FormState {
  fullName: string;
  phone: string;
  interestedClass: ClassOption;
  preferredTiming: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  interestedClass: 'Dance',
  preferredTiming: SITE_CONFIG.preferredTimings[2],
  message: '',
  website: '',
};

export function EnquirySection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [enquiryId, setEnquiryId] = useState<string | null>(null);

  // Sync ?class= query param and custom events from class cards
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paramClass = params.get('class');
    if (paramClass === 'Dance' || paramClass === 'Zumba' || paramClass === 'Gymnastics') {
      setForm((prev) => ({ ...prev, interestedClass: paramClass }));
    }

    const onSelectClass = (ev: Event) => {
      const detail = (ev as CustomEvent<string>).detail;
      if (detail === 'Dance' || detail === 'Zumba' || detail === 'Gymnastics') {
        setForm((prev) => ({ ...prev, interestedClass: detail }));
      }
    };
    window.addEventListener('jhankar:select-class', onSelectClass);
    return () => window.removeEventListener('jhankar:select-class', onSelectClass);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');
    setFieldErrors({});
    setEnquiryId(null);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        success?: boolean;
        enquiryId?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Could not submit your enquiry. Please check your details.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus('success');
      setEnquiryId(data.enquiryId || null);
      setFeedback(
        data.message ||
          'Enquiry received! Our team will review your details and connect with you.'
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        'Network error while submitting your enquiry. Please check your connection and try again.'
      );
    }
  };

  return (
    <section
      id="enquiry"
      className="relative scroll-mt-20 overflow-hidden bg-[#07070B] py-24 sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#E11D8F]/16 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-[#8B5CF6]/18 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E6B85C]">
              <Sparkles className="h-3.5 w-3.5" />
              Enquiry & Admission
            </div>

            <h2 className="mt-5 font-display text-[clamp(2.25rem,4.7vw,4rem)] uppercase leading-[0.98] tracking-[-0.03em] text-white">
              <span className="font-light text-white/75">Let&apos;s Create </span>
              <span className="font-serif-accent font-semibold italic tracking-normal text-gradient-aurora lowercase">
                magic.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#B5B0C2]">
              Ready to discover your rhythm? Become a part of the Jhankar family.
            </p>

            <div className="glass-panel mt-10 rounded-3xl p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6B85C]">
                What Happens Next
              </p>
              <ol className="mt-4 space-y-3 text-sm text-white/75">
                <li className="flex gap-3">
                  <span className="font-display font-bold text-[#E6B85C]">01</span>
                  Submit your preferred discipline and batch timing.
                </li>
                <li className="flex gap-3">
                  <span className="font-display font-bold text-[#E11D8F]">02</span>
                  Your request is validated and securely saved by our backend.
                </li>
                <li className="flex gap-3">
                  <span className="font-display font-bold text-[#8B5CF6]">03</span>
                  Connect with our studio team in Kanpur for batch availability.
                </li>
              </ol>
            </div>
          </div>

          {/* Validated Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel relative overflow-hidden rounded-[2rem] border border-white/12 p-7 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] sm:p-10"
            >
              {/* Subtle top luminous border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#8B5CF6] via-[#E6B85C] to-[#E11D8F]"
              />

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                  >
                    Full Name <span className="text-[#E11D8F]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="mt-2.5 w-full rounded-2xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E6B85C] focus:outline-none focus:ring-2 focus:ring-[#E6B85C]/25"
                  />
                  {fieldErrors.fullName ? (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.fullName}</p>
                  ) : null}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                  >
                    Phone Number <span className="text-[#E11D8F]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-2.5 w-full rounded-2xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E6B85C] focus:outline-none focus:ring-2 focus:ring-[#E6B85C]/25"
                  />
                  {fieldErrors.phone ? (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.phone}</p>
                  ) : null}
                </div>

                {/* Interested Class */}
                <div>
                  <label
                    htmlFor="interestedClass"
                    className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                  >
                    Interested Class <span className="text-[#E11D8F]">*</span>
                  </label>
                  <select
                    id="interestedClass"
                    name="interestedClass"
                    value={form.interestedClass}
                    onChange={(e) =>
                      setForm({ ...form, interestedClass: e.target.value as ClassOption })
                    }
                    className="mt-2.5 w-full rounded-2xl border border-white/12 bg-[#0D0D14] px-4 py-3.5 text-sm text-white focus:border-[#E6B85C] focus:outline-none focus:ring-2 focus:ring-[#E6B85C]/25"
                  >
                    <option value="Dance">Dance</option>
                    <option value="Zumba">Zumba</option>
                    <option value="Gymnastics">Gymnastics</option>
                  </select>
                  {fieldErrors.interestedClass ? (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.interestedClass}</p>
                  ) : null}
                </div>

                {/* Preferred Timing */}
                <div>
                  <label
                    htmlFor="preferredTiming"
                    className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                  >
                    Preferred Timing <span className="text-[#E11D8F]">*</span>
                  </label>
                  <select
                    id="preferredTiming"
                    name="preferredTiming"
                    value={form.preferredTiming}
                    onChange={(e) => setForm({ ...form, preferredTiming: e.target.value })}
                    className="mt-2.5 w-full rounded-2xl border border-white/12 bg-[#0D0D14] px-4 py-3.5 text-sm text-white focus:border-[#E6B85C] focus:outline-none focus:ring-2 focus:ring-[#E6B85C]/25"
                  >
                    {SITE_CONFIG.preferredTimings.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.preferredTiming ? (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.preferredTiming}</p>
                  ) : null}
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Share experience level, age group, or any question for the academy..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2.5 w-full resize-none rounded-2xl border border-white/12 bg-black/45 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E6B85C] focus:outline-none focus:ring-2 focus:ring-[#E6B85C]/25"
                />
                {fieldErrors.message ? (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                ) : null}
              </div>

              {/* Feedback Alerts */}
              {status === 'success' ? (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-white">Enquiry Saved</p>
                    <p className="mt-0.5 text-xs text-emerald-100/85">{feedback}</p>
                    {enquiryId ? (
                      <p className="mt-1.5 text-[11px] text-emerald-200/70">
                        Reference ID: <code className="text-white">{enquiryId.slice(0, 8)}</code>
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {status === 'error' ? (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  <p className="text-xs leading-relaxed sm:text-sm">{feedback}</p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-gradient-to-r from-[#8B5CF6] via-[#C026D3] to-[#E11D8F] px-8 py-4 text-xs font-bold text-white shadow-[0_0_34px_rgba(139,92,246,0.45)] hover:shadow-[0_0_48px_rgba(225,29,143,0.55)]"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </MagneticButton>
                <p className="text-[11px] text-white/45">
                  Protected with server validation & rate limiting.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <SectionTransition accent="#F97316" />
    </section>
  );
}
