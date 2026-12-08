import React, { useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { ASSET_PATHS, PROFILE_DATA } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioLogic';
import { useExperience } from '../context/ExperienceContext';
import { GlassSurface } from '../components/react-bits/GlassSurface';
import { StarBorder } from '../components/react-bits/StarBorder';
import { DotGridField, MagnetButton } from '../components/ui/InteractiveCards';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { AuroraBackdrop } from '../components/effects/ChromeAtmosphere';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { pushToast } = useExperience();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [mailtoFallbackHref, setMailtoFallbackHref] = useState<string | null>(null);

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      pushToast('Email address copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast(`Email: ${PROFILE_DATA.contact.email}`, 'info');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      pushToast('Please complete all required fields.', 'error');
      return;
    }
    setErrors({});
    const href = buildMailtoHref(PROFILE_DATA.contact.email, form);
    setMailtoFallbackHref(href);
    pushToast(
      'Validation complete — opening your default email client to send this inquiry.',
      'info'
    );
    window.location.href = href;
  };

  return (
    <section
      ref={sectionRef}
      id="connection"
      aria-label="Contact Mohammed Shahid A"
      className="relative overflow-hidden px-5 py-24 sm:px-10 lg:px-14"
    >
      <AuroraBackdrop />
      <DotGridField />

      <div className="relative z-10 mx-auto max-w-[1400px] space-y-12">
        <div data-choreo-item>
          <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
            10 · <DecryptedText text="CONNECTION" />
          </p>
          <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
            Establish Engineering Connection
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div data-choreo-item className="lg:col-span-5 space-y-6">
            <GlassSurface borderRadius={24} className="p-6 space-y-6">
              <div>
                <p className="font-mono-label text-xs text-[#8E94A0]">DIRECT EMAIL</p>
                <p className="mt-2 font-display text-lg font-semibold text-white break-all">
                  {PROFILE_DATA.contact.email}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B7BDF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#BDD9F2]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-[#C4C8D0] hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-3">
                <p className="font-mono-label text-xs text-[#8E94A0]">
                  VERIFIED PROFILES · {PROFILE_DATA.contact.region}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <MagnetButton
                    as="a"
                    href={PROFILE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] gap-2 rounded-xl border border-white/15 bg-[#121216] px-4 py-2.5 text-xs font-medium text-white hover:border-[#9B7BDF]"
                  >
                    <FaLinkedinIn className="h-3.5 w-3.5 text-[#BDD9F2]" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3 text-[#8E94A0]" aria-hidden="true" />
                  </MagnetButton>

                  <MagnetButton
                    as="a"
                    href={PROFILE_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] gap-2 rounded-xl border border-white/15 bg-[#121216] px-4 py-2.5 text-xs font-medium text-white hover:border-[#9B7BDF]"
                  >
                    <FaGithub className="h-3.5 w-3.5 text-[#E5E7EB]" aria-hidden="true" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3 text-[#8E94A0]" aria-hidden="true" />
                  </MagnetButton>

                  <MagnetButton
                    as="a"
                    href={ASSET_PATHS.resumePdf}
                    download="Mohammed_Shahid_A_Resume.pdf"
                    className="min-h-[42px] gap-2 rounded-xl border border-white/15 bg-[#121216] px-4 py-2.5 text-xs font-medium text-white hover:border-[#9B7BDF]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#9B7BDF]" aria-hidden="true" />
                    <span>Resume PDF</span>
                  </MagnetButton>
                </div>
              </div>
            </GlassSurface>
          </div>

          <div data-choreo-item className="lg:col-span-7">
            <GlassSurface borderRadius={24} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#E5E7EB]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Recruiter or collaborator name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-white/15 bg-[#050507] px-4 py-3 text-sm text-white placeholder-[#6C6C75] focus:border-[#9B7BDF] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#E5E7EB]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-white/15 bg-[#050507] px-4 py-3 text-sm text-white placeholder-[#6C6C75] focus:border-[#9B7BDF] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#E5E7EB]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="Engineering role, internship, or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-xl border border-white/15 bg-[#050507] px-4 py-3 text-sm text-white placeholder-[#6C6C75] focus:border-[#9B7BDF] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#E5E7EB]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Share context about the opportunity or engineering collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-white/15 bg-[#050507] px-4 py-3 text-sm text-white placeholder-[#6C6C75] focus:border-[#9B7BDF] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-inter text-xs text-[#8E94A0]">
                    Static portfolio build — submitting prepares and opens your email client.
                  </p>
                  <StarBorder type="submit" variant="violet">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose Email</span>
                  </StarBorder>
                </div>

                {mailtoFallbackHref && (
                  <div className="rounded-xl border border-[#9B7BDF]/40 bg-[#9B7BDF]/10 p-3.5 text-xs text-[#E5E7EB]">
                    Email client composer prepared. If it did not open automatically,{' '}
                    <a
                      href={mailtoFallbackHref}
                      className="font-semibold text-white underline underline-offset-4"
                    >
                      click here to open your mail app
                    </a>
                    .
                  </div>
                )}
              </form>
            </GlassSurface>
          </div>
        </div>
      </div>
    </section>
  );
};
