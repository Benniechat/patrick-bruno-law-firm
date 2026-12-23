import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES_DATA } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta({
    title: 'Our Services | Patrick Bruno Law Firm',
    description:
      'Explore inheritance claims, estate and property claims, beneficiary rights, will-based inheritance matters, family inheritance matters, and legal guidance for heirs.',
    path: '/services',
  });

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Inheritance & Estate Claims Legal Services"
        subtitle="Focused legal assistance to help rightful heirs, beneficiaries, and families understand their rights and pursue properties and assets left behind by deceased owners."
        breadcrumbLabel="Our Services"
      />

      <section className="bg-[#F8F6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 rounded-sm border border-[#071B3A]/12 bg-white p-8 sm:p-10 shadow-xs border-l-4 border-l-[#C9A34A]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                      <ServiceIcon name={service.iconName} className="h-6 w-6 text-[#E4C77E]" />
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#071B3A]">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-base font-medium text-[#071B3A]/90">{service.summary}</p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                    {service.detail}
                  </p>

                  <ul className="pt-2 space-y-2.5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#252A32]/90">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#C9A34A] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-center lg:h-full">
                  <div className="w-full rounded-sm bg-[#F8F6F0] p-6 border border-[#071B3A]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A34A]">
                      Need Guidance?
                    </p>
                    <p className="mt-2 text-sm text-[#252A32]/85">
                      Share your situation with our team for a preliminary review subject to
                      applicable law and jurisdiction.
                    </p>
                    <Link
                      to={`/contact?subject=${encodeURIComponent(service.inquiryCategory)}`}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#071B3A] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 hover:bg-[#102B52] transition-colors"
                    >
                      <span>DISCUSS THIS MATTER WITH US</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#E4C77E]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
