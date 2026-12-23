import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Phone,
  Scale,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICES_DATA } from '../data/services';
import { FAQS_DATA } from '../data/faqs';
import { ServiceIcon } from '../components/ServiceIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { usePageMeta } from '../hooks/usePageMeta';

const TRUST_CARDS = [
  {
    title: 'KNOW YOUR RIGHTS',
    description:
      'Understand your legal position and the inheritance rights available to you under applicable law.',
    icon: Scale,
  },
  {
    title: 'PROTECT YOUR INTERESTS',
    description:
      'Receive guidance on navigating inheritance-related challenges and protecting your legal interests.',
    icon: Shield,
  },
  {
    title: 'PURSUE YOUR INHERITANCE',
    description:
      'Get assistance understanding the appropriate legal processes for pursuing properties and assets left behind by deceased owners.',
    icon: Compass,
  },
];

const PROCESS_STEPS = [
  {
    step: 'STEP 1',
    title: 'CONTACT US',
    description: 'Reach out and briefly explain your inheritance situation.',
  },
  {
    step: 'STEP 2',
    title: 'SHARE THE DETAILS',
    description:
      'Provide relevant information and available documentation concerning the deceased, the estate, and your relationship to the inheritance.',
  },
  {
    step: 'STEP 3',
    title: 'UNDERSTAND YOUR OPTIONS',
    description:
      'Have your circumstances reviewed and receive guidance on applicable legal rights and possible next steps.',
  },
  {
    step: 'STEP 4',
    title: 'TAKE THE NEXT STEPS',
    description:
      'Proceed with the appropriate legal process, subject to eligibility, jurisdiction, and professional assessment.',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'Patrick Bruno Law Firm | Inheritance & Estate Claims Legal Services',
    description:
      'Patrick Bruno Law Firm helps rightful heirs, families, and beneficiaries understand and pursue their inheritance rights, estate claims, and property inheritances.',
    path: '/',
  });

  return (
    <>
      {/* B. Hero Section */}
      <section className="relative overflow-hidden bg-[#071B3A] text-white">
        <img
          src="/images/hero-law-office.jpg"
          alt="Executive law office and legal library at Patrick Bruno Law Firm"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071B3A] via-[#071B3A]/90 to-[#071B3A]/70"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="animate-fade-up mb-5 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9A34A]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E4C77E]">
                {SITE_CONFIG.practiceFocus}
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
              CLAIM WHAT IS RIGHTFULLY YOURS.
            </h1>

            <p className="animate-fade-up-delay-2 mt-5 font-serif text-xl sm:text-2xl text-[#E4C77E] font-medium">
              Professional Legal Assistance for Inheritance and Estate Claims.
            </p>

            <p className="animate-fade-up-delay-2 mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl">
              When a loved one passes away, securing the property and assets they leave behind
              should not become an overwhelming struggle. We help rightful heirs and beneficiaries
              understand their legal rights and pursue the inheritance they are entitled to.
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C9A34A] px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#071B3A] shadow-md transition-all hover:bg-[#E4C77E]"
              >
                <span>DISCUSS YOUR INHERITANCE CLAIM</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-sm border border-[#E4C77E]/65 bg-[#071B3A]/60 px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#102B52] hover:border-[#E4C77E]"
              >
                EXPLORE OUR SERVICES
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Gold Bottom Trim */}
        <div className="h-1 w-full bg-gradient-to-r from-[#C9A34A] via-[#E4C77E] to-[#C9A34A]" />
      </section>

      {/* C. Trust and Value Proposition Section */}
      <section className="bg-[#F8F6F0] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              {SITE_CONFIG.tagline}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#071B3A] sm:text-4xl">
              Your Inheritance Deserves Protection.
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-[#C9A34A]" aria-hidden="true" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {TRUST_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="flex flex-col rounded-sm border border-[#071B3A]/12 bg-white p-8 shadow-xs transition-shadow hover:shadow-md border-t-4 border-t-[#C9A34A]"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold tracking-wide text-[#071B3A]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. About the Firm Preview */}
      <section className="bg-white py-18 sm:py-22 border-y border-[#071B3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-sm border border-[#071B3A]/15 shadow-md">
                <img
                  src="/images/estate-documents.jpg"
                  alt="Estate and inheritance legal documents with brass fountain pen and justice scales"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#C9A34A]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                About Patrick Bruno Law Firm
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#071B3A] sm:text-4xl leading-snug">
                Committed to Helping Families Secure Their Inheritance.
              </h2>
              <div className="h-0.5 w-16 bg-[#C9A34A]" aria-hidden="true" />
              <div className="space-y-4 text-base leading-relaxed text-[#252A32]/90">
                <p>
                  Patrick Bruno Law Firm provides legal assistance to families, children, rightful
                  heirs, and beneficiaries seeking to claim properties, assets, and inheritances
                  left behind by deceased property owners.
                </p>
                <p>
                  We understand that inheritance matters can involve complicated documentation,
                  family disagreements, and legal uncertainties.
                </p>
                <p>
                  Our commitment is to help eligible individuals understand their rights, navigate
                  relevant legal procedures, and pursue the inheritance lawfully due to them.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#071B3A] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/50 transition-colors hover:bg-[#102B52]"
                >
                  <span>LEARN MORE ABOUT US</span>
                  <ArrowRight className="h-4 w-4 text-[#E4C77E]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Services Preview */}
      <section className="bg-[#F8F6F0] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                Practice Focus
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#071B3A] sm:text-4xl">
                How We Can Help You
              </h2>
              <p className="mt-3 text-base text-[#252A32]/85">
                Focused legal assistance across inheritance and estate claim matters, tailored to
                helping heirs and beneficiaries understand their options under applicable law.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B3A] hover:text-[#102B52] shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4 text-[#C9A34A]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-sm border border-[#071B3A]/12 bg-white p-7 shadow-xs transition-all hover:border-[#C9A34A] hover:shadow-md"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#F8F6F0] border border-[#C9A34A]/40">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#071B3A]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#252A32]/85">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#071B3A]/10">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#071B3A] hover:text-[#C9A34A] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works */}
      <section className="bg-white py-18 sm:py-22 border-t border-[#071B3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Our Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#071B3A] sm:text-4xl">
              Your Path Towards Securing Your Inheritance
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-[#C9A34A]" aria-hidden="true" />
          </div>

          {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
          <div className="relative mt-14">
            <div
              className="hidden lg:block absolute top-8 left-12 right-12 h-0.5 bg-[#C9A34A]/40"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4">
              {PROCESS_STEPS.map((item, idx) => (
                <li key={item.step} className="relative flex flex-col">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-[#071B3A] text-[#E4C77E] font-serif text-xl font-bold border-2 border-[#C9A34A] shadow-xs">
                      0{idx + 1}
                    </div>
                    <div className="lg:mt-5">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A34A]">
                        {item.step}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#071B3A]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#252A32]/85 pl-20 lg:pl-0">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B3A] hover:text-[#C9A34A] transition-colors"
            >
              <span>Read Full Engagement Process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* G. Strong Conversion Section */}
      <section className="relative overflow-hidden bg-[#071B3A] text-white py-18 sm:py-22 border-y-2 border-[#C9A34A]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(201, 163, 74, 0.35), transparent 55%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A34A]/60 bg-[#102B52]">
            <ShieldCheck className="h-6 w-6 text-[#E4C77E]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            DON&apos;T LET YOUR INHERITANCE REMAIN UNCLAIMED.
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-white/85 max-w-3xl mx-auto">
            <p>
              Have you been left with property, land, money, or other valuable assets that you are
              legally entitled to inherit?
            </p>
            <p>
              Are you experiencing difficulties accessing an inheritance left behind by a deceased
              loved one?
            </p>
            <p className="text-[#E4C77E] font-medium">
              You do not have to navigate the process without guidance.
            </p>
          </div>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#C9A34A] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#071B3A] shadow-md transition-colors hover:bg-[#E4C77E]"
            >
              <span>LET&apos;S DISCUSS YOUR CASE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#E4C77E]/70 bg-[#102B52]/70 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#102B52]"
            >
              <Phone className="h-4 w-4 text-[#E4C77E]" aria-hidden="true" />
              <span>CALL OUR OFFICE</span>
            </a>
          </div>
        </div>
      </section>

      {/* H. Frequently Asked Questions */}
      <section id="faqs" className="bg-[#F8F6F0] py-18 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Common Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#071B3A] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#252A32]/80">
              General educational information regarding inheritance claims and estate matters.
              Inheritance laws vary by jurisdiction and individual circumstances.
            </p>
          </div>

          <FaqAccordion items={FAQS_DATA} />
        </div>
      </section>

      {/* I. Final Homepage CTA */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#071B3A]/10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
            {SITE_CONFIG.firmName}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#071B3A] sm:text-4xl">
            THE INHERITANCE YOU DESERVE IS WORTH PURSUING.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#252A32]/85 max-w-2xl mx-auto">
            Take the first step towards understanding and protecting your inheritance rights.
            Contact Patrick Bruno Law Firm today.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#071B3A] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 shadow-sm transition-colors hover:bg-[#102B52]"
            >
              <span>CONTACT US TODAY</span>
              <ArrowRight className="h-4 w-4 text-[#E4C77E]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
