import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Images,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  IMAGES,
  PageRoute,
  SCHOOL_HIGHLIGHTS,
  SCHOOL_INFO,
  WHY_CHOOSE_POINTS,
} from '../data/schoolData';
import { EnquiryForm } from '../components/EnquiryForm';

interface HomePageProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

const HIGHLIGHT_ICONS = [Award, Users, Sparkles, ShieldCheck];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const latestPhotos = [
    GALLERY_ITEMS[0], // Main Academic Block
    GALLERY_ITEMS[3], // Interactive Smart Classroom
    GALLERY_ITEMS[5], // Central School Library
    GALLERY_ITEMS[11], // Annual Day Music Ensemble
  ];

  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.rawPhone}?text=${encodeURIComponent(
    'Hello Sunrise Public School (RKT WEB STUDIO Demo), I would like to enquire about Admissions for 2026-27.'
  )}`;

  return (
    <div className="animate-page-enter">
      {/* 1. Professional Hero Section */}
      <section className="relative bg-[#0C1B44] text-white overflow-hidden">
        {/* Background Campus Image with Royal Blue Gradient Overlay */}
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroCampus}
            alt="Sunrise Public School Campus Building"
            className="w-full h-full object-cover object-center opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1B44]/95 via-[#1E3A8A]/85 to-[#1E3A8A]/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-[#D4AF37]/50 text-[#E5C158] text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full">
                <GraduationCap className="w-4 h-4" />
                <span>Admissions Open 2026–27 • {SCHOOL_INFO.affiliation}</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {SCHOOL_INFO.name}
                </h1>
                <p className="mt-3 text-lg sm:text-2xl font-semibold text-[#E5C158]">
                  {SCHOOL_INFO.tagline}
                </p>
              </div>

              <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl">
                A trusted K–12 institution dedicated to blending strong academic foundations,
                modern digital classrooms, and timeless human values in a safe, joyful campus
                environment.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'enquiry-form')}
                  className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C59B27] text-[#0C1B44] font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-lg transition-all cursor-pointer"
                >
                  Admission Enquiry
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/academics')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg backdrop-blur-sm transition-all cursor-pointer"
                >
                  Explore Academics
                </button>
              </div>
            </div>

            {/* Hero Right Info Card */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-white/95 backdrop-blur-md text-slate-800 rounded-2xl p-6 shadow-2xl border-t-4 border-[#D4AF37]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] bg-blue-50 px-3 py-1 rounded-full">
                    Campus Snapshot
                  </span>
                  <span className="text-xs font-medium text-slate-500">Est. {SCHOOL_INFO.established}</span>
                </div>
                <img
                  src={IMAGES.smartClassroom}
                  alt="Students learning in smart classroom"
                  className="w-full h-48 object-cover rounded-xl mb-4"
                  loading="eager"
                />
                <h3 className="text-lg font-bold text-[#1E3A8A]">
                  Holistic Growth from Nursery to Class XII
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Balanced focus on conceptual clarity, laboratory discovery, sports, and ethical
                  character building.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1E3A8A]">
                  <span>CBSE Pattern Curriculum (Demo)</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-1 text-[#B48A1E] hover:underline cursor-pointer"
                  >
                    About School <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. School Highlights Strip */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SCHOOL_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <div
                key={item.label}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-md border border-slate-200/80 border-b-4 border-b-[#1E3A8A] hover:border-b-[#D4AF37] transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A]">
                      {item.stat}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wide text-[#B48A1E]">
                      {item.label}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. School Introduction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src={IMAGES.primaryClassroom}
                  alt="Teacher guiding students inside Sunrise Public School classroom"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 bg-[#1E3A8A] text-white rounded-xl p-4 shadow-lg absolute -bottom-5 right-6 border border-[#D4AF37]/50">
                <BookOpen className="w-7 h-7 text-[#E5C158] shrink-0" />
                <div>
                  <p className="text-xs text-blue-200 font-medium">Trusted Since 2008</p>
                  <p className="text-sm font-bold">1,450+ Happy Learners (Demo)</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E]">
                <span className="w-8 h-0.5 bg-[#D4AF37]" />
                Welcome to Sunrise Public School
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44] leading-tight">
                A Place Where Young Minds Learn with Joy & Confidence
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Sunrise Public School is committed to providing a caring, disciplined, and
                academically vibrant atmosphere for students from Nursery to Class XII. We combine
                structured NCERT/CBSE-aligned learning with modern smart classrooms, science
                exploration, and character education.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our campus in Sector 14, Vidya Nagar (Demo) offers bright classrooms, well-stocked
                libraries, dedicated playgrounds, and mentors who partner closely with parents at
                every stage of a child’s growth.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Value-Based Moral Education',
                  'Activity & Lab-Driven Learning',
                  'Safe CCTV & GPS Transport',
                  'Regular Parent-Teacher Connect',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'enquiry-form')}
                  className="inline-flex items-center gap-2 border border-[#1E3A8A] text-[#1E3A8A] hover:bg-blue-50 text-sm font-semibold px-5 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Book a Campus Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Principal's Welcome Message */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 bg-gradient-to-b from-[#1E3A8A] to-[#0C1B44] p-8 flex flex-col items-center justify-center text-center text-white">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-xl mb-5">
                  <img
                    src={SCHOOL_INFO.principal.photo}
                    alt={`${SCHOOL_INFO.principal.name} - Principal`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{SCHOOL_INFO.principal.name}</h3>
                <p className="text-xs text-[#E5C158] font-semibold mt-1">
                  {SCHOOL_INFO.principal.qualification}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">
                  {SCHOOL_INFO.principal.role} (Demo Profile)
                </p>
              </div>

              <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-3">
                  <span className="w-8 h-0.5 bg-[#D4AF37]" />
                  Principal’s Welcome Message
                </div>
                <blockquote className="text-xl sm:text-2xl font-bold text-[#1E3A8A] leading-snug mb-5 border-l-4 border-[#D4AF37] pl-4">
                  “{SCHOOL_INFO.principal.shortQuote}”
                </blockquote>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {SCHOOL_INFO.principal.welcomeMessage[1]}
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {SCHOOL_INFO.principal.welcomeMessage[2]}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:text-[#B48A1E] transition-colors cursor-pointer"
                  >
                    Read Full Principal’s Message
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Our School */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
              Why Choose Our School
              <span className="w-6 h-0.5 bg-[#D4AF37]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
              Designed Around Every Child’s Potential
            </h2>
            <p className="mt-3 text-slate-600">
              Parents trust Sunrise Public School for our balanced emphasis on academic strength,
              safety, personal care, and all-round development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_POINTS.map((point, index) => (
              <div
                key={point.title}
                className="group bg-slate-50/70 hover:bg-white rounded-xl p-6 border border-slate-200 hover:border-[#1E3A8A]/40 hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-[#1E3A8A] text-[#E5C158] font-extrabold text-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold text-[#0C1B44] mb-2">{point.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest School Photographs */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B48A1E] mb-2">
                <span className="w-8 h-0.5 bg-[#D4AF37]" />
                Campus Life in Focus
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0C1B44]">
                Latest School Photographs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Images className="w-4 h-4 text-[#E5C158]" />
              View Full Gallery
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => onNavigate('/gallery')}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={photo.imageUrl}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-[#0C1B44]/85 text-[#E5C158] text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {photo.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{photo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Admission Enquiry CTA & Contact Information */}
      <section className="py-16 sm:py-20 bg-[#0C1B44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5C158]">
                <HeartHandshake className="w-4 h-4" />
                Admissions & Parent Helpdesk
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Begin Your Child’s Journey With Us
              </h2>
              <p className="text-blue-100 leading-relaxed text-sm sm:text-base">
                Admissions are open for the 2026–27 academic session across Nursery to Class IX and
                Class XI. Reach out to our admission desk or submit an enquiry below.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 bg-white/5 border border-white/10 rounded-xl p-4">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#E5C158]">
                      Campus Address
                    </p>
                    <p className="text-sm text-blue-100 mt-0.5">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4">
                    <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#E5C158]">
                        Phone
                      </p>
                      <p className="text-sm text-blue-100 mt-0.5">{SCHOOL_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4">
                    <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#E5C158]">
                        Office Hours
                      </p>
                      <p className="text-sm text-blue-100 mt-0.5">Mon–Sat, 8 AM – 2:30 PM</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 bg-white/5 border border-white/10 rounded-xl p-4">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#E5C158]">
                      Email
                    </p>
                    <p className="text-sm text-blue-100 mt-0.5 break-all">{SCHOOL_INFO.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  View Campus Map
                </button>
              </div>
            </div>

            {/* Quick Enquiry Form Card */}
            <div className="lg:col-span-7 bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl border-t-4 border-[#D4AF37]">
              <h3 className="text-2xl font-extrabold text-[#0C1B44] mb-1">
                Admission Enquiry Form
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Fill in your details below and our admission counsellor will get in touch.
              </p>
              <EnquiryForm compact defaultType="Admission Enquiry" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
