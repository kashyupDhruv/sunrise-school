import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, GraduationCap, Sparkles } from 'lucide-react';
import { PageRoute, SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Academics', route: '/academics' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Contact Us', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute, hashSection?: string) => {
    setMobileOpen(false);
    onNavigate(route, hashSection);
  };

  return (
    <>
      {/* Top School Utility & Demo Identification Strip */}
      <div className="bg-[#0C1B44] text-slate-200 text-xs border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:+${SCHOOL_INFO.rawPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <span className="hidden md:inline-flex items-center gap-1.5 text-emerald-300 font-medium">
              <GraduationCap className="w-3.5 h-3.5" />
              Admissions Open 2026–27
            </span>
            <span className="inline-flex items-center gap-1.5 bg-blue-900/80 border border-[#D4AF37]/40 text-[#E5C158] px-2.5 py-0.5 rounded-full font-medium tracking-wide">
              <Sparkles className="w-3 h-3" />
              <span>Demo: {SCHOOL_INFO.demoPackage.studioName} ({SCHOOL_INFO.demoPackage.packageValue})</span>
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
            : 'bg-white border-b border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2.5">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-lg p-1 -ml-1"
            >
              <SchoolCrest className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 transition-transform duration-200 group-hover:scale-105" />
              <div>
                <span className="block text-base sm:text-lg font-extrabold text-[#1E3A8A] leading-tight tracking-tight">
                  {SCHOOL_INFO.name}
                </span>
                <span className="block text-[11px] sm:text-xs font-medium text-slate-500">
                  Est. {SCHOOL_INFO.established} • Nursery to Class XII <span className="text-[#B48A1E]">(Demo)</span>
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.route;
                return (
                  <button
                    key={link.route}
                    type="button"
                    onClick={() => handleLinkClick(link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1E3A8A] bg-blue-50/90'
                        : 'text-slate-600 hover:text-[#1E3A8A] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#D4AF37] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleLinkClick('/contact', 'enquiry-form')}
                className="hidden sm:inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm border border-transparent hover:border-[#D4AF37]/60 transition-all cursor-pointer"
              >
                Admission Enquiry
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-[#1E3A8A] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.route;
                return (
                  <button
                    key={link.route}
                    type="button"
                    onClick={() => handleLinkClick(link.route)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-[#1E3A8A] border-l-4 border-[#D4AF37]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/contact', 'enquiry-form')}
                  className="w-full bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-semibold py-3 px-4 rounded-lg shadow-sm transition-colors"
                >
                  Admission Enquiry 2026–27
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
