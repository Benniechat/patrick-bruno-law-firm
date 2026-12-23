import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, Mail, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Authority Bar */}
      <div className="bg-[#071B3A] text-white/90 text-xs border-b border-[#C9A34A]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="hidden sm:block tracking-wide text-[#E4C77E] font-medium">
            {SITE_CONFIG.tagline}
          </p>
          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#E4C77E] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#E4C77E] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
              <span className="truncate">{SITE_CONFIG.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-[#071B3A]/10 ${
          scrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center py-1 pr-3 focus-visible:outline-[#C9A34A]"
            aria-label={`${SITE_CONFIG.firmName} Home`}
          >
            <BrandLogo variant="header" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#071B3A] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#C9A34A]'
                      : 'text-[#252A32]/85 hover:text-[#071B3A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="ml-2 inline-flex items-center justify-center rounded-sm bg-[#071B3A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 shadow-xs transition-all hover:bg-[#102B52] hover:border-[#E4C77E]"
            >
              GET LEGAL ASSISTANCE
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm p-2 text-[#071B3A] hover:bg-[#F8F6F0] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="border-t border-[#071B3A]/10 bg-white px-4 pb-6 pt-3 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F8F6F0] text-[#071B3A] border-l-2 border-[#C9A34A] font-semibold'
                        : 'text-[#252A32] hover:bg-[#F8F6F0]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center rounded-sm bg-[#071B3A] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white border border-[#C9A34A]/60 hover:bg-[#102B52]"
                >
                  GET LEGAL ASSISTANCE
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
