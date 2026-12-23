import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | Patrick Bruno Law Firm',
    description: 'Privacy Policy for Patrick Bruno Law Firm website and prospective client inquiries.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        breadcrumbLabel="Privacy Policy"
      />
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#252A32]/90">
          <p>
            Patrick Bruno Law Firm respects your privacy and is committed to protecting the
            personal information you share with us when you visit our website or submit an
            inquiry.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#071B3A] pt-2">
            Information We Collect
          </h2>
          <p>
            When you complete our contact form, we collect the information you voluntarily provide,
            including your full name, email address, telephone number, country or state, nature of
            inquiry, preferred contact method, and your description of the matter.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#071B3A] pt-2">
            How We Use Your Information
          </h2>
          <p>
            Information submitted through this website is used solely to review your inquiry,
            communicate with you using your preferred contact method, and evaluate whether our
            firm may be able to assist you. We do not sell or rent your personal information to
            third parties.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#071B3A] pt-2">
            Contact Us Regarding Privacy
          </h2>
          <p>
            If you have questions regarding this Privacy Policy or wish to request updates to your
            submitted inquiry details, please contact us at{' '}
            <a href={SITE_CONFIG.emailHref} className="font-medium text-[#071B3A] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            or call {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsOfUsePage() {
  usePageMeta({
    title: 'Terms of Use | Patrick Bruno Law Firm',
    description: 'Terms of Use governing access to the Patrick Bruno Law Firm website.',
    path: '/terms-of-use',
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Terms of Use"
        breadcrumbLabel="Terms of Use"
      />
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#252A32]/90">
          <p>
            By accessing and using the Patrick Bruno Law Firm website, you agree to be bound by
            these Terms of Use and all applicable laws and regulations.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#071B3A] pt-2">
            Informational Purpose Only
          </h2>
          <p>
            All materials published on this website are provided for general informational purposes
            only. They are not intended to serve as legal advice on any specific matter, nor does
            viewing this site or submitting an inquiry create an attorney-client relationship.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#071B3A] pt-2">
            Intellectual Property
          </h2>
          <p>
            The Patrick Bruno Law Firm name, logo, and original website content are the property of
            Patrick Bruno Law Firm and may not be reproduced or redistributed without prior written
            permission.
          </p>
        </div>
      </section>
    </>
  );
}

export function LegalDisclaimerPage() {
  usePageMeta({
    title: 'Legal Disclaimer | Patrick Bruno Law Firm',
    description: 'Legal Disclaimer for Patrick Bruno Law Firm.',
    path: '/legal-disclaimer',
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Legal Disclaimer"
        breadcrumbLabel="Legal Disclaimer"
      />
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#252A32]/90">
          <p className="font-medium text-[#071B3A]">{SITE_CONFIG.disclaimer}</p>
          <p>
            Prospective clients should not act or refrain from acting based solely on general
            information contained on this website without seeking appropriate professional counsel
            regarding the specific facts and governing jurisdiction of their matter.
          </p>
          <p>
            Past or general descriptions of inheritance procedures do not guarantee any outcome.
            Every inheritance and estate claim is subject to applicable law, eligibility,
            documentation, and professional assessment.
          </p>
        </div>
      </section>
    </>
  );
}
