import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumbLabel }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#071B3A] text-white border-b-2 border-[#C9A34A]">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(201, 163, 74, 0.35), transparent 55%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/75">
          <Link to="/" className="hover:text-[#E4C77E] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
          <span className="text-[#E4C77E] font-medium">{breadcrumbLabel}</span>
        </nav>

        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E4C77E]">
            {eyebrow}
          </p>
        )}

        <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl max-w-4xl">
          {title}
        </h1>

        <div className="mt-5 h-0.5 w-20 bg-[#C9A34A]" aria-hidden="true" />

        {subtitle && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
