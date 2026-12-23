import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Scale, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'About Us | Patrick Bruno Law Firm',
    description:
      'Learn about Patrick Bruno Law Firm, our mission, and our commitment to helping families, children, rightful heirs, and beneficiaries understand their inheritance rights.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        eyebrow="About Patrick Bruno Law Firm"
        title="Understanding Your Rights. Protecting Your Inheritance."
        subtitle="A client-focused legal services firm helping rightful heirs, families, and beneficiaries understand and pursue their inheritance rights."
        breadcrumbLabel="About Us"
      />

      {/* Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                Who We Are
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#071B3A]">
                Dedicated Guidance for Inheritance &amp; Estate Claims
              </h2>
              <div className="h-0.5 w-16 bg-[#C9A34A]" aria-hidden="true" />
              <div className="space-y-4 text-base leading-relaxed text-[#252A32]/90">
                <p>
                  Patrick Bruno Law Firm focuses on inheritance claims, estate matters, and
                  assisting rightful heirs and beneficiaries who are seeking to pursue properties,
                  assets, and inheritances left behind by deceased property owners.
                </p>
                <p>
                  Losing a loved one is deeply personal, and the legal or administrative steps
                  required to secure an estate can quickly become overwhelming—especially when
                  families face unfamiliar procedures, incomplete records, or differing
                  expectations among relatives.
                </p>
                <p>
                  We believe that every prospective client deserves clear communication,
                  discretion, and thoughtful guidance so they can understand their legal position
                  and make informed decisions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#071B3A]/15 shadow-md">
                <img
                  src="/images/estate-documents.jpg"
                  alt="Legal estate documentation on executive desk"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Commitment */}
      <section className="bg-[#F8F6F0] py-16 sm:py-20 border-y border-[#071B3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <article className="rounded-sm border border-[#071B3A]/12 bg-white p-8 sm:p-10 shadow-xs border-t-4 border-t-[#071B3A]">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#071B3A]">Our Mission</h2>
              <p className="mt-4 text-base leading-relaxed text-[#252A32]/90">
                &ldquo;To help families, children, rightful heirs, and beneficiaries understand
                their inheritance rights and pursue the properties and assets lawfully entitled to
                them.&rdquo;
              </p>
            </article>

            <article className="rounded-sm border border-[#071B3A]/12 bg-white p-8 sm:p-10 shadow-xs border-t-4 border-t-[#C9A34A]">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#071B3A]">Our Commitment</h2>
              <p className="mt-4 text-base leading-relaxed text-[#252A32]/90">
                &ldquo;Every inheritance matter deserves attention, clarity, and a careful
                understanding of the applicable legal framework. We are committed to helping
                individuals navigate the complexities associated with inheritance claims and
                estate-related matters.&rdquo;
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Client-Focused Philosophy */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Client-Focused Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#071B3A]">
              How We Approach Every Inquiry
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-sm bg-[#F8F6F0] p-6 border border-[#071B3A]/10">
              <Scale className="h-6 w-6 text-[#C9A34A] mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-[#071B3A]">Clarity First</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#252A32]/85">
                We explain inheritance concepts and procedural steps in plain, transparent
                language so you know where you stand.
              </p>
            </div>
            <div className="rounded-sm bg-[#F8F6F0] p-6 border border-[#071B3A]/10">
              <ShieldCheck className="h-6 w-6 text-[#C9A34A] mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-[#071B3A]">
                Discretion &amp; Respect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#252A32]/85">
                Estate and family matters are handled with sensitivity, confidentiality, and
                professionalism.
              </p>
            </div>
            <div className="rounded-sm bg-[#F8F6F0] p-6 border border-[#071B3A]/10">
              <Compass className="h-6 w-6 text-[#C9A34A] mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-[#071B3A]">
                Jurisdiction-Aware Review
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#252A32]/85">
                Every inquiry is evaluated with attention to applicable laws, eligibility, and
                documentation requirements.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-sm bg-[#071B3A] p-8 sm:p-10 text-center text-white border border-[#C9A34A]/50">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E4C77E]">
              {SITE_CONFIG.tagline}
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
              {SITE_CONFIG.primaryMessage}
            </h3>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C9A34A] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#071B3A] hover:bg-[#E4C77E] transition-colors"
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
