import React from 'react';
import {
  Compass,
  Target,
  ShieldCheck,
  Bus,
  Droplets,
  Stethoscope,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import {
  IMAGES,
  INFRASTRUCTURE_ITEMS,
  PageRoute,
  SCHOOL_INFO,
} from '../data/schoolData';
import { PageHeader } from '../components/PageHeader';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

const HISTORY_MILESTONES = [
  {
    year: '2008',
    title: 'Foundation of Sunrise Public School',
    detail:
      'Established with 140 students from Nursery to Class V on a single academic wing with 12 dedicated teachers.',
  },
  {
    year: '2013',
    title: 'Middle & Secondary Expansion',
    detail:
      'Inaugurated dedicated Science & Computer Laboratories, Central Library, and upgraded to Class X.',
  },
  {
    year: '2018',
    title: 'Senior Secondary & Smart Campus',
    detail:
      'Introduced Science, Commerce, and Humanities streams for Classes XI–XII alongside 100% digital classrooms.',
  },
  {
    year: '2026',
    title: '1,450+ Students & Modern Sports Complex',
    detail:
      'Continuing our mission as a trusted K–12 community institution focused on holistic excellence (Demo Data).',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-page-enter">
      <PageHeader
        title="About Sunrise Public School"
        subtitle="Discover our journey since 2008, our educational philosophy, leadership message, and student-first campus infrastructure."
        breadcrumbLabel="About Us"
        onNavigate={onNavigate}
      />

      {/* 1. School History */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E]">
                <span className="w-8 h-0.5 bg-[#D4AF37]" />
                Our Heritage & History
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
                Growing Together Since {SCHOOL_INFO.established}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Sunrise Public School began its journey in 2008 as a neighbourhood primary school
                with a simple yet powerful vision: to make high-quality, value-rooted education
                accessible in a nurturing campus atmosphere.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Over the past 18 years, guided by progressive educators and supportive parents,
                the institution expanded thoughtfully into a full K–12 school. Every classroom,
                laboratory, and playground has been designed to foster curiosity, discipline, and
                mutual respect.
              </p>

              {/* Milestone Timeline */}
              <div className="pt-4 space-y-4">
                {HISTORY_MILESTONES.map((m) => (
                  <div
                    key={m.year}
                    className="flex gap-4 items-start bg-slate-50 border border-slate-200/80 rounded-xl p-4"
                  >
                    <div className="inline-flex items-center gap-1.5 bg-[#1E3A8A] text-[#E5C158] text-xs font-extrabold px-3 py-1.5 rounded-lg shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {m.year}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0C1B44]">{m.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <img
                  src={IMAGES.campusLawn}
                  alt="Sunrise Public School main campus building and green lawn"
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
                  <img
                    src={IMAGES.campusCourtyard}
                    alt="School courtyard pathways"
                    className="w-full h-44 object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
                  <img
                    src={IMAGES.campusExterior}
                    alt="Modern educational wing"
                    className="w-full h-44 object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
              Guiding Principles
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
              Our Vision & Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 border-t-4 border-t-[#1E3A8A]">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0C1B44] mb-3">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To be a beacon of trustworthy, joyful, and future-ready school education—empowering
                every learner to think independently, act ethically, and contribute meaningfully to
                a changing world.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 border-t-4 border-t-[#D4AF37]">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#B48A1E] flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0C1B44] mb-3">Our Mission</h3>
              <ul className="space-y-2.5 text-slate-600 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                  <span>Deliver concept-driven academics supported by modern classrooms & labs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                  <span>Cultivate honesty, empathy, discipline, and respect for diversity.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                  <span>Encourage balanced participation in sports, arts, and leadership activities.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Principal's Message */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-gradient-to-br from-[#0C1B44] to-[#1E3A8A] text-white rounded-3xl p-8 sm:p-12 shadow-xl">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-52 h-64 rounded-2xl overflow-hidden border-4 border-[#D4AF37] shadow-2xl mb-5">
                <img
                  src={SCHOOL_INFO.principal.photo}
                  alt={SCHOOL_INFO.principal.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-bold">{SCHOOL_INFO.principal.name}</h3>
              <p className="text-xs text-[#E5C158] font-semibold mt-1">
                {SCHOOL_INFO.principal.qualification}
              </p>
              <p className="text-xs text-blue-200 mt-1">
                {SCHOOL_INFO.principal.role} (Demo)
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5C158]">
                <span className="w-8 h-0.5 bg-[#D4AF37]" />
                From the Principal’s Desk
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Partnering with Parents to Shape Confident Citizens
              </h2>
              <div className="space-y-4 text-blue-100 leading-relaxed text-sm sm:text-base">
                {SCHOOL_INFO.principal.welcomeMessage.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-white">{SCHOOL_INFO.principal.name}</p>
                  <p className="text-xs text-[#E5C158]">Principal, {SCHOOL_INFO.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'enquiry-form')}
                  className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C59B27] text-[#0C1B44] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Schedule a Meeting
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. School Infrastructure Overview */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
              Campus Facilities
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
              School Infrastructure Overview
            </h2>
            <p className="mt-3 text-slate-600">
              Thoughtfully planned learning spaces designed for safety, hygiene, discovery, and
              physical well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {INFRASTRUCTURE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0C1B44] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Essential Campus Safety & Support Amenities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: '24×7 CCTV Surveillance',
                text: 'Monitored corridors, gates, and common areas with visitor verification.',
              },
              {
                icon: Bus,
                title: 'GPS School Transport',
                text: 'Safe bus routes across major city sectors with trained lady attendants.',
              },
              {
                icon: Droplets,
                title: 'RO Drinking Water',
                text: 'Clean chilled RO water stations & sanitized washrooms on every floor.',
              },
              {
                icon: Stethoscope,
                title: 'Medical Infirmary',
                text: 'Equipped first-aid room with a qualified nurse during all school hours.',
              },
            ].map((amenity) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={amenity.title}
                  className="bg-white rounded-xl p-5 border border-slate-200 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0C1B44]">{amenity.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{amenity.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
