import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

const ENGAGEMENT_STAGES = [
  {
    number: '01',
    title: 'Initial Inquiry',
    description:
      'You reach out to Patrick Bruno Law Firm via our online inquiry form, telephone, or email to briefly outline your inheritance or estate-related concern.',
  },
  {
    number: '02',
    title: 'Preliminary Information Gathering',
    description:
      'We gather foundational background details—such as your relationship to the deceased, the location of the estate or property, and whether a will is known to exist.',
  },
  {
    number: '03',
    title: 'Document Submission Where Appropriate',
    description:
      'Where relevant and requested, you may share copies of available supporting records such as death certificates, wills, property deeds, family records, or estate notices.',
  },
  {
    number: '04',
    title: 'Assessment of Relevant Circumstances',
    description:
      'Your circumstances and available documentation are reviewed in light of applicable jurisdictional rules, eligibility requirements, and procedural considerations.',
  },
  {
    number: '05',
    title: 'Explanation of Potential Legal Options',
    description:
      'We communicate clearly regarding your potential legal position, relevant procedural pathways, and important considerations before any formal steps are taken.',
  },
  {
    number: '06',
    title: 'Next Steps and Communication',
    description:
      'Subject to eligibility, jurisdiction, and mutual agreement on scope, you receive transparent guidance on next steps and ongoing communication throughout the matter.',
  },
];

export function HowItWorksPage() {
  usePageMeta({
    title: 'How It Works | Patrick Bruno Law Firm',
    description:
      'Understand our six-stage client engagement process for inheritance and estate claim inquiries at Patrick Bruno Law Firm.',
    path: '/how-it-works',
  });

  return (
    <>
      <PageHeader
        eyebrow="Client Engagement Process"
        title="How It Works"
        subtitle="A clear, structured process designed to help you understand your inheritance situation, organize relevant information, and evaluate appropriate next steps."
        breadcrumbLabel="How It Works"
      />

      <section className="bg-[#F8F6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {ENGAGEMENT_STAGES.map((stage) => (
              <article
                key={stage.number}
                className="flex flex-col sm:flex-row gap-6 rounded-sm border border-[#071B3A]/12 bg-white p-7 sm:p-8 shadow-xs"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] font-serif text-xl font-bold text-[#E4C77E] border border-[#C9A34A]">
                  {stage.number}
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#071B3A]">
                    {stage.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Qualification Notice */}
          <div className="mt-10 rounded-sm border border-[#C9A34A]/50 bg-white p-6 sm:p-7 flex items-start gap-4">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#C9A34A] mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#252A32]/85">
              <strong className="text-[#071B3A] font-semibold">Important Notice: </strong>
              Submitting an inquiry or sharing preliminary information does not guarantee that a
              particular claim will succeed, nor does it automatically establish an attorney-client
              relationship or result in legal representation. Every matter depends on applicable
              law, jurisdiction, documentation, and professional assessment.
            </p>
          </div>

          {/* Prominent Contact CTA */}
          <div className="mt-12 rounded-sm bg-[#071B3A] p-8 sm:p-10 text-center text-white border-t-4 border-t-[#C9A34A]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Ready to Take the First Step?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
              Contact Patrick Bruno Law Firm today to share the details of your inheritance or
              estate claim inquiry.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C9A34A] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#071B3A] hover:bg-[#E4C77E] transition-colors"
              >
                <span>DISCUSS YOUR INHERITANCE CLAIM</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
