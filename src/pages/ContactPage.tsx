import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { PageRoute, SCHOOL_INFO } from '../data/schoolData';
import { PageHeader } from '../components/PageHeader';
import { EnquiryForm } from '../components/EnquiryForm';

interface ContactPageProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.rawPhone}?text=${encodeURIComponent(
    'Hello Sunrise Public School (RKT WEB STUDIO Demo), I would like to connect regarding Admissions 2026-27.'
  )}`;

  const mapsExternalUrl =
    'https://www.google.com/maps/search/?api=1&query=Vidya+Nagar+Jaipur+Rajasthan';

  return (
    <div className="animate-page-enter">
      <PageHeader
        title="Contact & Admissions Desk"
        subtitle="We welcome parents and families to visit our campus, speak with our admission team, or send an enquiry online."
        breadcrumbLabel="Contact Us"
        onNavigate={onNavigate}
      />

      {/* Contact Info Cards + Form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 4 Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#1E3A8A] text-[#E5C158] flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">
                Phone Numbers
              </h3>
              <p className="text-base font-bold text-[#0C1B44]">{SCHOOL_INFO.phone}</p>
              <p className="text-xs text-slate-600 mt-1">Office: {SCHOOL_INFO.landline}</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#1E3A8A] text-[#E5C158] flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">
                Email Address
              </h3>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="text-sm sm:text-base font-bold text-[#0C1B44] hover:text-[#1E3A8A] break-all"
              >
                {SCHOOL_INFO.email}
              </a>
              <p className="text-xs text-slate-600 mt-1">Admissions & General Helpdesk</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#1E3A8A] text-[#E5C158] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">
                Campus Address
              </h3>
              <p className="text-sm font-semibold text-[#0C1B44] leading-snug">
                {SCHOOL_INFO.address}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#1E3A8A] text-[#E5C158] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">
                Visiting Hours
              </h3>
              <p className="text-sm font-bold text-[#0C1B44]">{SCHOOL_INFO.officeHours}</p>
              <p className="text-xs text-slate-600 mt-1">Closed on Sundays & Public Holidays</p>
            </div>
          </div>

          {/* Main Contact Form & WhatsApp / Map Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Contact & Admission Enquiry Form */}
            <div
              id="enquiry-form"
              className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-lg border-t-4 border-t-[#1E3A8A] scroll-mt-24"
            >
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#B48A1E]">
                  Send Us a Message
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1B44] mt-1">
                  Contact & Admission Enquiry Form
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  Please share your contact details and query. Fields marked with{' '}
                  <span className="text-red-600 font-semibold">*</span> are mandatory.
                </p>
              </div>

              <EnquiryForm defaultType="Admission Enquiry" />
            </div>

            {/* Right: WhatsApp Direct Card & Admission Steps */}
            <div className="lg:col-span-5 space-y-6">
              {/* WhatsApp Direct Box */}
              <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 text-white rounded-2xl p-6 sm:p-7 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Instant WhatsApp Enquiry</h3>
                    <p className="text-xs text-emerald-100">Quick response during school hours</p>
                  </div>
                </div>
                <p className="text-sm text-emerald-50 leading-relaxed mb-5">
                  Have a quick question about admissions, school timings, or campus tours? Message
                  our admission desk directly on WhatsApp.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white text-emerald-800 hover:bg-emerald-50 font-bold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp Now
                </a>
              </div>

              {/* Simple Admission Guidance Card (No Login/Fee Management) */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <h3 className="text-lg font-extrabold text-[#0C1B44] mb-3">
                  Simple 3-Step Admission Process
                </h3>
                <ol className="space-y-3 text-sm text-slate-600">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3A8A] text-[#E5C158] text-xs font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span>
                      <strong className="text-slate-800">Submit Enquiry:</strong> Fill the online
                      form or visit the school reception desk.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3A8A] text-[#E5C158] text-xs font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <span>
                      <strong className="text-slate-800">Campus Visit & Interaction:</strong> Meet
                      our faculty and tour classrooms & labs.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3A8A] text-[#E5C158] text-xs font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <span>
                      <strong className="text-slate-800">Document Verification:</strong> Submit birth
                      certificate, photographs & previous report card at office.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B48A1E]">
                Find Us on Map
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1B44]">
                Campus Location (Demo Map)
              </h2>
            </div>
            <a
              href={mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors self-start"
            >
              Open in Google Maps
              <ExternalLink className="w-4 h-4 text-[#E5C158]" />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-white">
            <iframe
              title="Sunrise Public School Demo Campus Location"
              src="https://maps.google.com/maps?q=Vidya%20Nagar%20Jaipur%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-80 sm:h-96 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
