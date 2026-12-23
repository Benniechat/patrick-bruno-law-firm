import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FaqAccordion } from '../components/FaqAccordion';
import { FAQS_DATA } from '../data/faqs';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqsPage() {
  usePageMeta({
    title: 'Frequently Asked Questions | Patrick Bruno Law Firm',
    description:
      'Answers to common questions about inheritance claims, estate and property claims, beneficiary rights, intestate succession, and contacting Patrick Bruno Law Firm.',
    path: '/faqs',
  });

  return (
    <>
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Inheritance & Estate Claims FAQs"
        subtitle="General educational answers to common questions regarding inheritance rights, estate documentation, and how to begin an inquiry."
        breadcrumbLabel="FAQs"
      />

      <section className="bg-[#F8F6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS_DATA} />

          <div className="mt-10 rounded-sm bg-white border border-[#071B3A]/12 p-8 text-center shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-[#071B3A]">
              Have a Question Specific to Your Situation?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#252A32]/85 max-w-xl mx-auto">
              Because inheritance laws vary by jurisdiction and family circumstances, we encourage
              you to reach out directly to discuss your inquiry.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#071B3A] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 hover:bg-[#102B52] transition-colors"
              >
                <span>CONTACT PATRICK BRUNO LAW FIRM</span>
                <ArrowRight className="h-4 w-4 text-[#E4C77E]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
