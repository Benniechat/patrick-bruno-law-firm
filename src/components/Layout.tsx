import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F0] text-[#252A32]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#071B3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {/* Floating WhatsApp direct contact button — visible and animated on all pages */}
      <div className="fixed bottom-4 right-4 z-[2147483647] animate-whatsapp-float">
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Patrick Bruno Law Firm on WhatsApp"
          title="Chat with us on WhatsApp"
          className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 sm:px-4 sm:py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-[#E4C77E]/80 transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5D] hover:shadow-2xl hover:ring-[#E4C77E]"
        >
          {/* Sonar pulse ring */}
          <span
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366]/60 animate-whatsapp-ring"
            aria-hidden="true"
          />

          {/* Subtle gold/white sheen on hover */}
          <span
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[140%]" />
          </span>

          <WhatsAppIcon className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
          <span className="hidden sm:inline tracking-wide">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
