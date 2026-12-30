import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../data/schoolData';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbLabel,
  onNavigate,
}) => {
  return (
    <section className="relative bg-gradient-to-br from-[#0C1B44] via-[#1E3A8A] to-[#1D4ED8] text-white overflow-hidden">
      {/* Subtle geometric pattern overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #D4AF37 1.5px, transparent 1.5px), radial-gradient(circle at 80% 80%, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-blue-200 mb-4" aria-label="Breadcrumb">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-[#E5C158] transition-colors cursor-pointer font-medium"
          >
            Home
          </button>
          <ChevronRight className="w-4 h-4 text-blue-300" />
          <span className="text-[#E5C158] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <div className="w-16 h-1 bg-[#D4AF37] rounded-full mt-4 mb-4" />
        <p className="max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
