import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PageRoute, SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

interface FooterProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.rawPhone}?text=${encodeURIComponent(
    'Hello Sunrise Public School (RKT WEB STUDIO Demo), I have an admission enquiry.'
  )}`;

  return (
    <footer className="bg-[#0C1B44] text-slate-300 border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolCrest className="w-12 h-12 shrink-0" />
              <div>
                <h3 className="text-lg font-extrabold text-white leading-tight">
                  {SCHOOL_INFO.name}
                </h3>
                <p className="text-xs text-[#E5C158] font-medium">
                  Est. {SCHOOL_INFO.established} • Demo Institution
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {SCHOOL_INFO.tagline}. Providing balanced academic excellence, character values, and
              modern learning facilities from Nursery to Class XII.
            </p>
            <div className="inline-block bg-blue-950/80 border border-[#D4AF37]/30 rounded-lg px-3 py-2 text-xs text-blue-100">
              <span className="text-[#E5C158] font-semibold block">Demo Information Notice</span>
              Sample school website showcasing the{' '}
              <strong className="text-white">{SCHOOL_INFO.demoPackage.packageValue}</strong> Basic
              School Website package.
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About Us & History', route: '/about' as PageRoute },
                { label: 'Academics & Classes', route: '/academics' as PageRoute },
                { label: 'Photo Gallery', route: '/gallery' as PageRoute },
                { label: 'Contact & Admissions', route: '/contact' as PageRoute },
              ].map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="hover:text-[#E5C158] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: School Wings */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              Academic Wings
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>Pre-Primary (Nursery – UKG)</li>
              <li>Primary Wing (Classes I – V)</li>
              <li>Middle Wing (Classes VI – VIII)</li>
              <li>Secondary Wing (Classes IX – X)</li>
              <li>Senior Secondary (XI – XII: Sci, Com, Hum)</li>
            </ul>
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'enquiry-form')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C158] hover:text-white transition-colors cursor-pointer"
            >
              Enquire for Admission 2026–27
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              Contact Campus
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:+${SCHOOL_INFO.rawPhone}`}
                  className="hover:text-[#E5C158] transition-colors"
                >
                  {SCHOOL_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-[#E5C158] transition-colors break-all"
                >
                  {SCHOOL_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{SCHOOL_INFO.officeHours}</span>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal & RKT WEB STUDIO Credit Bar */}
      <div className="bg-[#081333] border-t border-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SCHOOL_INFO.name} (Demo Project). All sample details for
            demonstration purposes.
          </p>
          <p className="font-medium text-slate-300">
            Website Designed by{' '}
            <span className="text-[#E5C158] font-bold tracking-wide">
              {SCHOOL_INFO.demoPackage.studioName}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
