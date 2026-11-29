'use client';

import React, { useState, useEffect } from 'react';
import { contactFormSchema, ContactFormData } from '@/lib/contact-schema';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    companyOrWebsite: '',
    serviceRequired: 'seo',
    budgetRange: 'undecided',
    projectDetails: '',
    honeypot: '',
    formRenderTime: 0,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  useEffect(() => {
    setFormData((prev) => ({ ...prev, formRenderTime: Date.now() }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setStatus('loading');

    const clientValidation = contactFormSchema.safeParse(formData);
    if (!clientValidation.success) {
      const errors: Record<string, string> = {};
      clientValidation.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setFieldErrors(errors);
      setStatus('idle');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus('error');
        setServerMessage(
          result.error ||
            'Unable to send your message right now. Please email us directly at hello@leadedge.agency.'
        );
        return;
      }

      setStatus('success');
      setServerMessage(
        result.message ||
          'Thank you for reaching out. Our team will review your message and reply within 24 business hours.'
      );
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error. Please try again or email hello@leadedge.agency directly.'
      );
    }
  };

  return (
    <div className="rounded-[24px] bg-[#141414] border border-white/[0.1] p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.45)] text-white">
      {status === 'success' ? (
        <div className="py-12 text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#C8FF32]/15 text-[#C8FF32] flex items-center justify-center border border-[#C8FF32]/30">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Message Received
          </h2>

          <p className="text-sm sm:text-base font-sans text-[#A1A1A1] max-w-md leading-relaxed">
            {serverMessage}
          </p>

          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setFormData({
                fullName: '',
                email: '',
                companyOrWebsite: '',
                serviceRequired: 'seo',
                budgetRange: 'undecided',
                projectDetails: '',
                honeypot: '',
                formRenderTime: Date.now(),
              });
            }}
            className="mt-4 px-7 py-3 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] text-sm font-sans font-semibold transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
                Full Name <span className="text-[#C8FF32]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
                Work Email <span className="text-[#C8FF32]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="companyOrWebsite" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
              Company or Website <span className="text-[#777777]">(optional)</span>
            </label>
            <input
              id="companyOrWebsite"
              name="companyOrWebsite"
              type="text"
              value={formData.companyOrWebsite}
              onChange={handleChange}
              placeholder="e.g. yourwebsite.com"
              className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="serviceRequired" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
                What do you need help with? <span className="text-[#C8FF32]">*</span>
              </label>
              <select
                id="serviceRequired"
                name="serviceRequired"
                value={formData.serviceRequired}
                onChange={handleChange}
                className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
              >
                <option value="seo">Search &amp; SEO</option>
                <option value="ppc">Google Ads (PPC)</option>
                <option value="meta-ads">Meta &amp; Instagram Ads</option>
                <option value="social-media">Social Media</option>
                <option value="web-development">Website Design &amp; Dev</option>
                <option value="other">Multiple Services / Not Sure</option>
              </select>
            </div>

            <div>
              <label htmlFor="budgetRange" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
                Monthly Budget <span className="text-[#777777]">(optional)</span>
              </label>
              <select
                id="budgetRange"
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange}
                className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
              >
                <option value="undecided">Not sure yet</option>
                <option value="under-5k">Under $5,000 / mo</option>
                <option value="5k-10k">$5,000 – $10,000 / mo</option>
                <option value="10k-25k">$10,000 – $25,000 / mo</option>
                <option value="25k-plus">$25,000+ / mo</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="projectDetails" className="block text-xs font-medium text-[#D4D4D4] mb-1.5">
              Tell us about your project <span className="text-[#C8FF32]">*</span>
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              rows={4}
              required
              value={formData.projectDetails}
              onChange={handleChange}
              placeholder="What are your main goals or challenges right now?"
              className="w-full rounded-xl bg-[#0B0B0B] border border-white/10 px-4 py-3 text-sm text-white placeholder-[#666666] resize-y focus:outline-none focus:border-[#C8FF32]/60 transition-colors"
            />
            {fieldErrors.projectDetails && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.projectDetails}</p>
            )}
          </div>

          {status === 'error' && (
            <div
              role="alert"
              className="rounded-xl bg-red-500/10 border border-red-400/30 p-3.5 text-xs text-red-300 flex items-center gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{serverMessage}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] disabled:opacity-50 text-[#050505] font-sans font-semibold text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
            </button>

            <span className="text-xs text-[#777777] font-sans">
              We reply within 24 business hours.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
