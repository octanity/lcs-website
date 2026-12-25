import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolContent';

interface InquirySectionProps {
  preselectedGrade: string;
}

interface InquiryFormState {
  parentName: string;
  email: string;
  phone: string;
  gradeLevel: string;
  preferredVisit: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const GRADE_OPTIONS = [
  'Kindergarten',
  'Grades 1 – 3',
  'Grades 4 – 6',
  'Transfer / General Inquiry',
];

export function InquirySection({ preselectedGrade }: InquirySectionProps) {
  const [form, setForm] = useState<InquiryFormState>({
    parentName: '',
    email: '',
    phone: '',
    gradeLevel: preselectedGrade || 'Kindergarten',
    preferredVisit: 'Morning (8:30 AM – 11:00 AM)',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<InquiryFormState | null>(null);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedGrade) {
      setForm((prev) => ({ ...prev, gradeLevel: preselectedGrade }));
      setSubmittedData(null);
    }
  }, [preselectedGrade]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please provide a reachable phone or mobile number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your inquiry (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitNotice(null);

    try {
      if (SCHOOL_PROFILE.inquiryFormEndpoint) {
        const res = await fetch(SCHOOL_PROFILE.inquiryFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission service returned an error.');
        }
        setSubmitNotice('Your inquiry was transmitted directly to the admissions inbox.');
      } else {
        setSubmitNotice(
          `Your inquiry summary is ready below. Send it directly to ${SCHOOL_PROFILE.email} via your email client or copy the message.`
        );
      }
      setSubmittedData({ ...form });
    } catch {
      setSubmitNotice(
        'Direct sending could not be reached. Please use the email link or copy button below to deliver your inquiry.'
      );
      setSubmittedData({ ...form });
    } finally {
      setSubmitting(false);
    }
  };

  const buildPlainSummary = (data: InquiryFormState) =>
    [
      `Parent / Guardian: ${data.parentName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Incoming Division / Grade: ${data.gradeLevel}`,
      `Preferred Visit Window: ${data.preferredVisit}`,
      `Message: ${data.message}`,
    ].join('\n');

  const handleCopy = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildPlainSummary(submittedData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${SCHOOL_PROFILE.email}?subject=${encodeURIComponent(
        `Admissions Inquiry — ${submittedData.gradeLevel} (${submittedData.parentName})`
      )}&body=${encodeURIComponent(buildPlainSummary(submittedData))}`
    : '#';

  return (
    <section
      id="inquire"
      className="py-20 lg:py-28 bg-[#F2ECE1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Verified live-site contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
              08. Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
              Visit our campus or reach our office.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#3E3947]">
              We are located in the heart of Lahug, Cebu City. Feel free to visit during
              office hours, call our landline or mobile lines, or message us on Facebook.
            </p>

            <dl className="mt-10 pt-8 border-t border-[#DCD4E4] space-y-6 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#8F6B0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#3D2566]">Campus Address</dt>
                  <dd className="mt-0.5 text-[#3E3947] leading-relaxed">
                    {SCHOOL_PROFILE.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#8F6B0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#3D2566]">Office Hours</dt>
                  <dd className="mt-0.5 text-[#3E3947] tabular-nums">
                    {SCHOOL_PROFILE.officeHours}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#8F6B0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#3D2566]">Telephone & Mobile</dt>
                  <dd className="mt-0.5 text-[#3E3947] tabular-nums space-y-1">
                    <a
                      href={`tel:${SCHOOL_PROFILE.landline.replace(/[^0-9+]/g, '')}`}
                      className="block text-[#3D2566] hover:text-[#8F6B0B] transition-colors"
                    >
                      {SCHOOL_PROFILE.landline}
                    </a>
                    <div className="flex flex-wrap gap-x-2">
                      {SCHOOL_PROFILE.mobileNumbers.map((num, i) => (
                        <span key={num} className="inline-flex items-center gap-2">
                          <a
                            href={`tel:${num}`}
                            className="text-[#3E3947] hover:text-[#8F6B0B] transition-colors"
                          >
                            {num}
                          </a>
                          {i === 0 && (
                            <span aria-hidden="true" className="text-[#5B5463]">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#8F6B0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#3D2566]">Official Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${SCHOOL_PROFILE.email}`}
                      className="text-[#5B3C91] border-b border-[#B88D14]/70 hover:text-[#8F6B0B] transition-colors break-all"
                    >
                      {SCHOOL_PROFILE.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DCD4E4]">
                <dt className="text-xs font-semibold tracking-wide text-[#3D2566] mb-3">
                  Official Facebook Pages
                </dt>
                <dd className="flex flex-col gap-2">
                  {SCHOOL_PROFILE.facebookLinks.map((fb) => (
                    <a
                      key={fb.url}
                      href={fb.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#5B3C91] hover:text-[#8F6B0B] transition-colors w-fit"
                    >
                      {fb.label}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Validated inquiry form */}
          <div className="lg:col-span-7 bg-[#FAF7F1] border border-[#DCD4E4] p-6 sm:p-10">
            {submittedData ? (
              <div>
                <div className="flex items-center gap-3 text-[#3D2566]">
                  <CheckCircle2 className="w-6 h-6 text-[#8F6B0B] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold">
                    Inquiry Prepared Successfully
                  </h3>
                </div>

                {submitNotice && (
                  <p className="mt-3 text-sm leading-relaxed text-[#3E3947]">
                    {submitNotice}
                  </p>
                )}

                <dl className="mt-6 pt-5 border-t border-[#DCD4E4] space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5463]">Parent / Guardian</dt>
                    <dd className="font-medium text-[#3D2566]">{submittedData.parentName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5463]">Email</dt>
                    <dd className="font-medium text-[#3D2566]">{submittedData.email}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5463]">Phone</dt>
                    <dd className="font-medium text-[#3D2566] tabular-nums">
                      {submittedData.phone}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5463]">Division / Grade</dt>
                    <dd className="font-medium text-[#3D2566]">{submittedData.gradeLevel}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5463]">Preferred Visit</dt>
                    <dd className="font-medium text-[#3D2566]">
                      {submittedData.preferredVisit}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send to {SCHOOL_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#5B3C91] text-[#5B3C91] hover:bg-[#F4F0F9] transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {copied ? 'Copied Summary' : 'Copy Message'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({
                        parentName: '',
                        email: '',
                        phone: '',
                        gradeLevel: 'Kindergarten',
                        preferredVisit: 'Morning (8:30 AM – 11:00 AM)',
                        message: '',
                      });
                    }}
                    className="text-xs font-medium text-[#5B5463] hover:text-[#3D2566] underline underline-offset-4 ml-1 cursor-pointer"
                  >
                    Start New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-4 border-b border-[#DCD4E4]">
                  <h3 className="font-display text-2xl font-semibold text-[#3D2566]">
                    Parent Inquiry Form
                  </h3>
                  <p className="mt-1 text-xs text-[#5B5463]">
                    Messages are addressed to {SCHOOL_PROFILE.email}.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                    >
                      Parent / Guardian Name
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => {
                        setForm({ ...form, parentName: e.target.value });
                        if (errors.parentName) {
                          setErrors({ ...errors, parentName: undefined });
                        }
                      }}
                      placeholder="e.g., Maria Santos"
                      aria-invalid={Boolean(errors.parentName)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 text-xs text-[#9A3412]">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="gradeLevel"
                      className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                    >
                      Incoming Division / Grade
                    </label>
                    <select
                      id="gradeLevel"
                      value={form.gradeLevel}
                      onChange={(e) => setForm({ ...form, gradeLevel: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                    >
                      {GRADE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="parent@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9A3412]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                    >
                      Mobile or Telephone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="0917 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] tabular-nums rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9A3412]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferredVisit"
                    className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                  >
                    Preferred Campus Visit Window
                  </label>
                  <select
                    id="preferredVisit"
                    value={form.preferredVisit}
                    onChange={(e) =>
                      setForm({ ...form, preferredVisit: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                  >
                    <option value="Morning (8:30 AM – 11:00 AM)">
                      Morning (8:30 AM – 11:00 AM)
                    </option>
                    <option value="Afternoon (1:30 PM – 3:30 PM)">
                      Afternoon (1:30 PM – 3:30 PM)
                    </option>
                    <option value="Email / Phone Inquiry First">
                      Email / Phone Inquiry First
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#3D2566] mb-1.5"
                  >
                    Questions or Notes
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share your child’s current age, prospective school year, or questions about tuition and scheduling..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] disabled:opacity-60 transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {submitting ? 'Preparing Inquiry...' : 'Submit Inquiry'}
                  </button>
                  <p className="text-xs text-[#5B5463]">
                    Optional Formspree / PHP endpoint supported
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
