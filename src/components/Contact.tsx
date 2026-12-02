import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROJECT_TYPES, SITE_CONFIG } from '../data/site';
import { MagneticWrap } from './MagneticButton';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ContactProps {
  preselectedProjectType: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
}

export function Contact({ preselectedProjectType }: ContactProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: preselectedProjectType || 'Film Production',
    budget: '',
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [formattedSummary, setFormattedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!form.projectType.trim()) nextErrors.projectType = 'Please choose a project type.';
    if (!form.description.trim()) {
      nextErrors.description = 'Please share a brief description of your project.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = 'New Project Inquiry — SCENE VAULT';
    const bodyLines = [
      'NEW PROJECT INQUIRY — SCENE VAULT',
      '----------------------------------------',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Company / Organization: ${form.company.trim() || 'Not specified'}`,
      `Type of Project: ${form.projectType}`,
      `Estimated Budget: ${form.budget.trim() || 'Not specified'}`,
      '',
      'Project Description:',
      form.description.trim(),
      '----------------------------------------',
      'Sent via SCENE VAULT website inquiry form',
    ];

    const bodyText = bodyLines.join('\n');
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    setFormattedSummary(bodyText);
    setSubmittedMailto(mailtoHref);
    setCopied(false);

    window.location.href = mailtoHref;
  };

  const handleCopySummary = async () => {
    if (!formattedSummary) return;
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const focusForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const inputBase =
    'w-full border bg-black px-4 py-3.5 text-sm text-white placeholder-[#737373] transition-colors duration-200 focus:border-[#EC168C] focus:outline-none';

  return (
    <section
      id="contact"
      className="bg-[#090909] px-6 py-24 text-white md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-14 border-b border-white/15 pb-10"
        >
          <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-[#EC168C]">
            06 // PROJECT INQUIRY & DIRECT CONTACT
          </p>
          <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
            HAVE SOMETHING IN MIND<span className="text-[#EC168C]">?</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2F2F2]/80 sm:text-lg">
            Have an idea, a project, or a story worth telling? Let&apos;s make something
            happen. We are open to collaborations, creative partnerships, commercial
            projects, and independent productions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Primary contact + Direct action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="flex flex-col justify-between gap-10 lg:col-span-5"
          >
            <div className="space-y-8">
              <div className="border border-white/15 bg-black p-7">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#737373]">
                  PRIMARY STUDIO DESK
                </p>
                <p className="mt-2 text-2xl font-black tracking-[-0.03em] uppercase text-white">
                  SCENE VAULT
                </p>

                <div className="mt-6 space-y-4 border-t border-white/15 pt-6 font-mono text-sm">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center gap-3 text-white transition-colors hover:text-[#EC168C]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#EC168C]" />
                    <span className="break-all">{SITE_CONFIG.email}</span>
                  </a>

                  <div className="space-y-2.5 pt-1">
                    {SITE_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="flex items-center gap-3 text-[#F2F2F2]/85 transition-colors hover:text-[#EC168C]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#EC168C]" />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Contact Buttons */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#737373]">
                  DIRECT CONTACT CHANNELS
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group inline-flex items-center justify-between border border-[#EC168C] bg-[#EC168C] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-white hover:border-white hover:text-black sm:col-span-2"
                  >
                    <span>EMAIL SCENE VAULT</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.label}
                      href={phone.href}
                      className="group inline-flex items-center justify-between border border-white/20 bg-black px-5 py-3.5 font-mono text-xs tracking-[0.14em] uppercase text-white transition-colors hover:border-[#EC168C] hover:text-[#EC168C]"
                    >
                      <span>{phone.label}</span>
                      <Phone className="h-3.5 w-3.5 text-[#EC168C]" />
                    </a>
                  ))}

                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between border border-white/20 bg-black px-5 py-3.5 font-mono text-xs tracking-[0.14em] uppercase text-white transition-colors hover:border-[#EC168C] hover:text-[#EC168C]"
                  >
                    <span>WHATSAPP</span>
                    <MessageCircle className="h-4 w-4 text-[#EC168C]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="border-l-2 border-[#EC168C] pl-5 font-mono text-xs leading-relaxed tracking-[0.12em] uppercase text-[#737373]">
              NO AUTOMATED GATEKEEPERS. EVERY INQUIRY GOES STRAIGHT TO OUR CORE
              PRODUCTION TEAM IN KATHMANDU.
            </div>
          </motion.div>

          {/* Right column: Client-side mailto Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="border border-white/15 bg-black p-6 sm:p-10 lg:col-span-7"
          >
            <div className="mb-8 flex items-center justify-between border-b border-white/15 pb-4">
              <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white">
                PROJECT INQUIRY FORM
              </h3>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#737373]">
                * REQUIRED FIELDS
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Your Name <span className="text-[#EC168C]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBase} ${
                      errors.name ? 'border-[#EC168C]' : 'border-white/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 font-mono text-[11px] text-[#EC168C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Your Email Address <span className="text-[#EC168C]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBase} ${
                      errors.email ? 'border-[#EC168C]' : 'border-white/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 font-mono text-[11px] text-[#EC168C]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Phone Number <span className="text-[#EC168C]">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+977 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`${inputBase} ${
                      errors.phone ? 'border-[#EC168C]' : 'border-white/20'
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 font-mono text-[11px] text-[#EC168C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Company / Organization <span className="text-[#737373]">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Brand, artist, or organization"
                    className={`${inputBase} border-white/20`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Type of Project <span className="text-[#EC168C]">*</span>
                  </label>
                  <select
                    id="inquiry-type"
                    name="projectType"
                    required
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    aria-invalid={Boolean(errors.projectType)}
                    className={`${inputBase} ${
                      errors.projectType ? 'border-[#EC168C]' : 'border-white/20'
                    }`}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-black text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                  >
                    Estimated Budget <span className="text-[#737373]">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="e.g. NPR / USD range"
                    className={`${inputBase} border-white/20`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-description"
                  className="mb-2 block font-mono text-[11px] tracking-[0.16em] uppercase text-[#F2F2F2]"
                >
                  Project Description <span className="text-[#EC168C]">*</span>
                </label>
                <textarea
                  id="inquiry-description"
                  name="description"
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell us about your story, concept, timeline, and production goals..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'error-description' : undefined}
                  className={`${inputBase} resize-y ${
                    errors.description ? 'border-[#EC168C]' : 'border-white/20'
                  }`}
                />
                {errors.description && (
                  <p
                    id="error-description"
                    className="mt-1.5 font-mono text-[11px] text-[#EC168C]"
                  >
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticWrap>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 bg-[#EC168C] px-7 py-4 font-mono text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white hover:text-black"
                  >
                    <span>SEND PROJECT INQUIRY</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrap>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group inline-flex items-center gap-2 border border-white/25 px-6 py-4 font-mono text-xs tracking-[0.16em] uppercase text-white transition-colors hover:border-[#EC168C] hover:text-[#EC168C]"
                >
                  <span>EMAIL US DIRECTLY</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Honest mailto instructions confirmation */}
              {submittedMailto && (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-4 border border-[#EC168C] bg-[#090909] p-5"
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#EC168C]">
                    EMAIL CLIENT OPENED — ACTION REQUIRED
                  </p>
                  <p className="text-sm leading-relaxed text-white/90">
                    Your default email application has been opened with your pre-filled
                    project inquiry addressed to{' '}
                    <span className="font-mono text-white underline">
                      {SITE_CONFIG.email}
                    </span>
                    . Please press <strong>Send</strong> in your email application to
                    deliver your inquiry.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-white transition-colors hover:border-[#EC168C] hover:text-[#EC168C]"
                    >
                      <span>RE-OPEN EMAIL APP</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-white transition-colors hover:border-[#EC168C] hover:text-[#EC168C]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#EC168C]" />
                          <span>COPIED INQUIRY TEXT</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>COPY INQUIRY TEXT</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Closing conversion callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mt-20 flex flex-col justify-between gap-8 border-t border-white/15 pt-14 lg:flex-row lg:items-center"
        >
          <h3 className="text-3xl font-black leading-[1.02] tracking-[-0.04em] uppercase sm:text-5xl">
            LET&apos;S CREATE SOMETHING WORTH REMEMBERING
            <span className="text-[#EC168C]">.</span>
          </h3>

          <MagneticWrap>
            <button
              type="button"
              onClick={focusForm}
              className="group inline-flex shrink-0 items-center gap-3 border border-white bg-white px-7 py-4 font-mono text-xs font-semibold tracking-[0.16em] uppercase text-black transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#EC168C] hover:bg-[#EC168C] hover:text-white"
            >
              <span>START YOUR PROJECT WITH SCENE VAULT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </MagneticWrap>
        </motion.div>
      </div>
    </section>
  );
}
