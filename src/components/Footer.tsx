import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#071B3A] text-white border-t-2 border-[#C9A34A]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo and Short Introduction */}
          <div className="space-y-4">
            <Link to="/" aria-label={SITE_CONFIG.firmName}>
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              A client-focused legal services firm helping rightful heirs, families, and
              beneficiaries understand and pursue their inheritance rights.
            </p>
            <p className="text-xs font-medium tracking-wider uppercase text-[#E4C77E]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wide text-[#E4C77E] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/" className="hover:text-[#E4C77E] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E4C77E] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E4C77E] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#E4C77E] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#E4C77E] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E4C77E] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wide text-[#E4C77E] mb-4">
              Our Services
            </h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link
                  to="/services#inheritance-claims"
                  className="hover:text-[#E4C77E] transition-colors"
                >
                  Inheritance Claims
                </Link>
              </li>
              <li>
                <Link
                  to="/services#estate-property-claims"
                  className="hover:text-[#E4C77E] transition-colors"
                >
                  Estate and Property Claims
                </Link>
              </li>
              <li>
                <Link
                  to="/services#beneficiary-rights"
                  className="hover:text-[#E4C77E] transition-colors"
                >
                  Beneficiary Rights
                </Link>
              </li>
              <li>
                <Link
                  to="/services#will-based-inheritance"
                  className="hover:text-[#E4C77E] transition-colors"
                >
                  Will-Based Inheritance Matters
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wide text-[#E4C77E] mb-4">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C9A34A] mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.address.short}.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-[#E4C77E] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}.
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="hover:text-[#E4C77E] transition-colors break-all"
                >
                  {SITE_CONFIG.email}.
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer & Policy Links */}
        <div className="mt-12 border-t border-white/15 pt-8 space-y-5">
          <p className="text-xs leading-relaxed text-white/70">
            <strong className="text-[#E4C77E] font-semibold">Legal Disclaimer: </strong>
            {SITE_CONFIG.disclaimer}
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
            <p>{SITE_CONFIG.copyright}</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-[#E4C77E] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-use" className="hover:text-[#E4C77E] transition-colors">
                Terms of Use
              </Link>
              <Link to="/legal-disclaimer" className="hover:text-[#E4C77E] transition-colors">
                Legal Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
