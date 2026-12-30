import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Music,
  Palette,
  Trophy,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import {
  ACADEMIC_WINGS,
  CO_CURRICULAR_ACTIVITIES,
  IMAGES,
  PageRoute,
  TEACHING_METHODOLOGY,
} from '../data/schoolData';
import { PageHeader } from '../components/PageHeader';

interface AcademicsPageProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

const ACTIVITY_ICONS = [Trophy, Music, BookOpen, FlaskConical];

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const [selectedWing, setSelectedWing] = useState<string>('All');

  const visibleWings =
    selectedWing === 'All'
      ? ACADEMIC_WINGS
      : ACADEMIC_WINGS.filter((w) => w.wing === selectedWing);

  return (
    <div className="animate-page-enter">
      <PageHeader
        title="Academics & Student Activities"
        subtitle="Structured K–12 curriculum aligned with CBSE guidelines (Demo), paired with activity-based teaching and vibrant co-curricular life."
        breadcrumbLabel="Academics"
        onNavigate={onNavigate}
      />

      {/* 1. Classes Offered */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
              Nursery to Class XII
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
              Classes Offered
            </h2>
            <p className="mt-3 text-slate-600">
              Select an academic wing below to inspect age groups, core focus, and subjects offered.
            </p>
          </div>

          {/* Interactive Wing Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {['All', ...ACADEMIC_WINGS.map((w) => w.wing)].map((wingName) => {
              const active = selectedWing === wingName;
              return (
                <button
                  key={wingName}
                  type="button"
                  onClick={() => setSelectedWing(wingName)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1E3A8A] text-white shadow-sm ring-2 ring-[#D4AF37]/50'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#1E3A8A]'
                  }`}
                >
                  {wingName}
                </button>
              );
            })}
          </div>

          {/* Wings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleWings.map((wing) => (
              <div
                key={wing.wing}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between border-t-4 border-t-[#1E3A8A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B48A1E] bg-amber-50 px-3 py-1 rounded-full">
                      {wing.classes}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Age: {wing.ageGroup}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#0C1B44] mb-1">{wing.wing}</h3>
                  <p className="text-xs font-semibold text-[#1E3A8A] mb-3">{wing.focus}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{wing.summary}</p>

                  <div className="border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2.5">
                      Key Learning Areas
                    </p>
                    <ul className="space-y-1.5">
                      {wing.subjects.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', 'enquiry-form')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] hover:text-[#B48A1E] transition-colors cursor-pointer"
                  >
                    Enquire for {wing.classes}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Academic Approach */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E]">
                <span className="w-8 h-0.5 bg-[#D4AF37]" />
                Academic Approach
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
                Deep Understanding Over Rote Memorisation
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our academic framework is aligned with the National Education Policy (NEP) and CBSE
                curriculum structure (Demo). We ensure students develop strong language proficiency,
                mathematical fluency, scientific temper, and ethical judgement.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: 'Balanced Assessment System',
                    text: 'Periodic tests, practical notebooks, oral discussions, and term examinations evaluate overall comprehension fairly.',
                  },
                  {
                    title: 'Individual Academic Mentorship',
                    text: 'Class teachers maintain progress observations for each learner and coordinate closely with parents during PTMs.',
                  },
                  {
                    title: 'Olympiad & Board Guidance',
                    text: 'Structured practice worksheets and doubt-clearing sessions prepare senior students for board exams with confidence.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-xl p-4 border border-slate-200 flex items-start gap-3"
                  >
                    <Lightbulb className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0C1B44]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                <img
                  src={IMAGES.interactiveLesson}
                  alt="Students participating in an interactive classroom discussion"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                />
                <div className="p-5 bg-[#1E3A8A] text-white flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-7 h-7 text-[#E5C158] shrink-0" />
                    <div>
                      <p className="text-sm font-bold">Small Class Sizes (1 : 22 Ratio)</p>
                      <p className="text-xs text-blue-200">
                        Ensuring every student is heard, guided, and encouraged.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Teaching Methodology */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
              How We Teach
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
              Our 4-Step Teaching Methodology
            </h2>
            <p className="mt-3 text-slate-600">
              Every lesson combines visual clarity, hands-on experimentation, continuous feedback,
              and compassionate mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEACHING_METHODOLOGY.map((m) => (
              <div
                key={m.step}
                className="relative bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 hover:bg-white hover:shadow-md transition-all"
              >
                <span className="inline-block text-3xl font-extrabold text-[#D4AF37] mb-3">
                  {m.step}
                </span>
                <h3 className="text-lg font-bold text-[#0C1B44] mb-2">{m.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Co-Curricular & Student Activities */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0C1B44] to-[#1E3A8A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5C158] mb-2">
                <Palette className="w-4 h-4" />
                Beyond Textbooks
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Student Activities & Clubs
              </h2>
              <p className="mt-2 text-blue-100 max-w-2xl">
                Co-curricular engagement helps students discover hidden talents, build teamwork,
                and stay physically active throughout the school year.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C59B27] text-[#0C1B44] font-bold text-sm px-5 py-3 rounded-lg transition-colors self-start cursor-pointer"
            >
              See Activity Photos
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CO_CURRICULAR_ACTIVITIES.map((act, idx) => {
              const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
              return (
                <div
                  key={act.title}
                  className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D4AF37] text-[#0C1B44] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{act.title}</h3>
                  <p className="text-sm text-blue-100 leading-relaxed">{act.details}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
