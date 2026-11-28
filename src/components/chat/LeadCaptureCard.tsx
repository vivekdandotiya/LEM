'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';

interface LeadCaptureCardProps {
  sessionId: string;
  defaultService?: string;
  defaultRequirements?: string;
  onSubmitted: (summaryText: string) => void;
  onDismiss: () => void;
}

export function LeadCaptureCard({
  sessionId,
  defaultService = '',
  defaultRequirements = '',
  onSubmitted,
  onDismiss,
}: LeadCaptureCardProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService || 'Search & SEO');
  const [requirements, setRequirements] = useState(defaultRequirements);
  const [preferredContactMethod, setPreferredContactMethod] = useState('Email');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!confirmed) {
      setError('Please confirm that you would like LeadEdge to receive these inquiry details.');
      return;
    }
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/chat/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          name,
          email,
          phone: phone || undefined,
          company: company || undefined,
          service,
          requirements,
          preferredContactMethod,
          confirmed: true,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || 'Could not submit inquiry right now. Please try /contact.');
        setSubmitting(false);
        return;
      }

      setDone(true);
      onSubmitted(json.message);
    } catch {
      setError('Network error submitting inquiry. Please try again or email hello@leadedge.agency.');
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl bg-[#171717] border border-[#C8FF32]/30 p-3.5 text-xs text-[#EAEAEA] flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-white">Inquiry sent to LeadEdge</p>
          <p className="text-[#A1A1A1] mt-0.5">Our strategists typically respond within 24 business hours.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-[#171717] border border-white/15 p-3.5 space-y-2.5 text-xs text-[#EAEAEA]"
      aria-label="Connect with LeadEdge Marketing Agency"
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold text-white tracking-tight">Share Inquiry with LeadEdge</span>
        <button
          type="button"
          onClick={onDismiss}
          className="p-1 rounded-md text-[#777777] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Dismiss inquiry form"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          required
          minLength={2}
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name *"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#C8FF32]/50"
        />
        <input
          type="email"
          required
          maxLength={180}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email *"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#C8FF32]/50"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          maxLength={40}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (optional)"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#C8FF32]/50"
        />
        <input
          type="text"
          maxLength={120}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company / Website"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#C8FF32]/50"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          aria-label="Service of interest"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#C8FF32]/50"
        >
          <option value="Search & SEO">Search &amp; SEO</option>
          <option value="Paid Media (Google / Meta Ads)">Paid Media (Google / Meta Ads)</option>
          <option value="Web Development">Web Development</option>
          <option value="Social Media & Creative">Social Media &amp; Creative</option>
          <option value="Email Marketing">Email Marketing</option>
          <option value="Full-Funnel Growth Strategy">Full-Funnel Growth Strategy</option>
        </select>

        <select
          value={preferredContactMethod}
          onChange={(e) => setPreferredContactMethod(e.target.value)}
          aria-label="Preferred contact method"
          className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#C8FF32]/50"
        >
          <option value="Email">Prefer Email</option>
          <option value="Phone Call">Prefer Phone Call</option>
          <option value="Video Strategy Call">Prefer Video Call</option>
        </select>
      </div>

      <textarea
        required
        minLength={5}
        maxLength={1500}
        rows={2}
        value={requirements}
        onChange={(e) => setRequirements(e.target.value)}
        placeholder="Brief project goals or timeline *"
        className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-xs text-white placeholder-[#777777] resize-none focus:outline-none focus:border-[#C8FF32]/50"
      />

      <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#A1A1A1] select-none">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 rounded border-white/20 bg-[#101010] accent-[#C8FF32]"
        />
        <span>I confirm sharing these details with LeadEdge Marketing Agency to follow up on my request.</span>
      </label>

      {error && <p className="text-[11px] text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-[#C8FF32] hover:bg-[#D8FF65] disabled:opacity-50 text-[#0B0B0B] font-semibold py-2 text-xs transition-colors"
      >
        <Send className="w-3.5 h-3.5" />
        {submitting ? 'Sending inquiry...' : 'Confirm & Send Inquiry'}
      </button>
    </form>
  );
}
