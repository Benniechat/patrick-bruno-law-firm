import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

const INQUIRY_CATEGORIES = [
  'Inheritance Claim',
  'Estate or Property Claim',
  'Beneficiary Rights',
  'Will-Related Matter',
  'Family Inheritance Dispute',
  'Other',
] as const;

type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  countryState: string;
  inquiryCategory: InquiryCategory;
  description: string;
  preferredContact: 'Email' | 'Phone';
  privacyConsent: boolean;
  companyWebsite: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  countryState: '',
  inquiryCategory: 'Inheritance Claim',
  description: '',
  preferredContact: 'Email',
  privacyConsent: false,
  companyWebsite: '',
};

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us | Patrick Bruno Law Firm',
    description:
      'Contact Patrick Bruno Law Firm at 923 Lyn Rd, Bowling Green, OH 43402, +1 (971) 482-6718, or Info@patrickbrunolawfirm.com to submit an inheritance claim inquiry.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ referenceId: string; message: string } | null>(
    null,
  );

  useEffect(() => {
    const subject = searchParams.get('subject');
    if (subject && INQUIRY_CATEGORIES.includes(subject as InquiryCategory)) {
      setForm((prev) => ({ ...prev, inquiryCategory: subject as InquiryCategory }));
    }
  }, [searchParams]);

  const validateClientSide = (): string | null => {
    if (form.fullName.trim().length < 2) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.phone.trim().length < 6) return 'Please enter a valid phone number.';
    if (form.countryState.trim().length < 2) return 'Please enter your country or state.';
    if (form.description.trim().length < 15) {
      return 'Please provide a brief description of your situation (at least 15 characters).';
    }
    if (!form.privacyConsent) {
      return 'Please confirm that you consent to the Privacy Policy before submitting.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMessage(null);
    const clientError = validateClientSide();
    if (clientError) {
      setErrorMessage(clientError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            'Unable to submit your inquiry right now. Please call +1 (971) 482-6718 or email Info@patrickbrunolawfirm.com.',
        );
      }

      setSuccessInfo({
        referenceId: data.referenceId,
        message: data.message,
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'A network error occurred. Please try again or contact our office directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Patrick Bruno Law Firm"
        subtitle="Reach out to discuss your inheritance or estate claim inquiry. All inquiries are handled with discretion and professionalism."
        breadcrumbLabel="Contact"
      />

      <section className="bg-[#F8F6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Details & Map */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-[#071B3A]/12 bg-white p-8 shadow-xs border-t-4 border-t-[#C9A34A]">
                <BrandLogo variant="card" className="mb-5" />
                <h2 className="font-serif text-2xl font-semibold text-[#071B3A]">
                  Office Contact Information
                </h2>
                <p className="mt-2 text-sm text-[#252A32]/80">
                  Contact our office directly by telephone, email, or via the inquiry form.
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#071B3A]">Office Address</p>
                      <p className="mt-0.5 text-[#252A32]/85 leading-relaxed">
                        {SITE_CONFIG.address.street},<br />
                        {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{' '}
                        {SITE_CONFIG.address.postalCode},<br />
                        {SITE_CONFIG.address.country}.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#071B3A]">Phone</p>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="mt-0.5 inline-block text-[#071B3A] font-medium hover:text-[#C9A34A] transition-colors"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#071B3A]">Email</p>
                      <a
                        href={SITE_CONFIG.emailHref}
                        className="mt-0.5 inline-block text-[#071B3A] font-medium hover:text-[#C9A34A] transition-colors break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#25D366] text-white">
                      <WhatsAppIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#071B3A]">WhatsApp Direct Contact</p>
                      <a
                        href={SITE_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-[#071B3A] font-medium hover:text-[#C9A34A] transition-colors"
                      >
                        Message us on WhatsApp ({SITE_CONFIG.phoneDisplay})
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-[#071B3A]/12 bg-white p-8 sm:p-10 shadow-xs">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#071B3A]">
                  Submit an Inheritance Inquiry
                </h2>
                <p className="mt-2 text-sm text-[#252A32]/80">
                  Please complete the form below. Required fields are marked with an asterisk (*).
                </p>

                {successInfo && (
                  <div
                    role="status"
                    className="mt-6 rounded-sm border border-emerald-700/30 bg-emerald-50 p-5 text-emerald-950"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
                      <div className="space-y-1 text-sm">
                        <p className="font-semibold">
                          Inquiry Received (Reference: {successInfo.referenceId})
                        </p>
                        <p>{successInfo.message}</p>
                      </div>
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-6 rounded-sm border border-red-700/30 bg-red-50 p-4 text-red-950"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" />
                      <p className="text-sm">{errorMessage}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Honeypot field hidden from human users */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#071B3A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#071B3A]">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#071B3A]">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="countryState"
                        className="block text-sm font-medium text-[#071B3A]"
                      >
                        Country / State *
                      </label>
                      <input
                        id="countryState"
                        name="countryState"
                        type="text"
                        required
                        value={form.countryState}
                        onChange={(e) => setForm({ ...form, countryState: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                        placeholder="e.g., Ohio, United States"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiryCategory"
                        className="block text-sm font-medium text-[#071B3A]"
                      >
                        Nature of Inquiry *
                      </label>
                      <select
                        id="inquiryCategory"
                        name="inquiryCategory"
                        required
                        value={form.inquiryCategory}
                        onChange={(e) =>
                          setForm({ ...form, inquiryCategory: e.target.value as InquiryCategory })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                      >
                        {INQUIRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#071B3A]">
                        Preferred Contact Method *
                      </span>
                      <div className="mt-2.5 flex items-center gap-6">
                        {(['Email', 'Phone'] as const).map((method) => (
                          <label
                            key={method}
                            className="inline-flex items-center gap-2 text-sm text-[#252A32] cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="preferredContact"
                              value={method}
                              checked={form.preferredContact === method}
                              onChange={() => setForm({ ...form, preferredContact: method })}
                              className="h-4 w-4 accent-[#071B3A]"
                            />
                            <span>{method}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-[#071B3A]"
                    >
                      Brief Description of Your Situation *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      required
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-[#071B3A]/25 bg-white px-3.5 py-2.5 text-sm text-[#252A32] focus:border-[#071B3A]"
                      placeholder="Please share your relationship to the deceased, the general location of the property or estate, and any key details..."
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="privacyConsent"
                      name="privacyConsent"
                      type="checkbox"
                      checked={form.privacyConsent}
                      onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded-xs accent-[#071B3A]"
                    />
                    <label htmlFor="privacyConsent" className="text-xs sm:text-sm text-[#252A32]/85">
                      I consent to the processing of my submitted information in accordance with the{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-[#071B3A] underline hover:text-[#C9A34A]"
                      >
                        Privacy Policy
                      </Link>
                      . I understand that submitting this form does not establish an attorney-client
                      relationship.
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#071B3A] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 shadow-sm transition-colors hover:bg-[#102B52] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#E4C77E]" />
                          <span>SUBMITTING INQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4 text-[#E4C77E]" aria-hidden="true" />
                          <span>SUBMIT MY INQUIRY</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
