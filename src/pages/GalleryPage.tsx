import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, PageRoute } from '../data/schoolData';
import { PageHeader } from '../components/PageHeader';

interface GalleryPageProps {
  onNavigate: (route: PageRoute, hashSection?: string) => void;
}

type CategoryFilter = 'All' | GalleryItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'School Building',
  'Classrooms',
  'Activities',
  'Events',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activePhoto = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <div className="animate-page-enter">
      <PageHeader
        title="School Photo Gallery"
        subtitle="Explore glimpses of our school building, modern classrooms, student activities, and joyful annual celebrations."
        breadcrumbLabel="Gallery"
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1E3A8A] text-white shadow-sm ring-2 ring-[#D4AF37]/60'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#1E3A8A]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-[#D4AF37] text-[#0C1B44] font-bold' : 'bg-white text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#0C1B44]/0 group-hover:bg-[#0C1B44]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-[#1E3A8A] rounded-full p-2.5 shadow-md">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 bg-[#0C1B44]/85 text-[#E5C158] text-[11px] font-bold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0C1B44] group-hover:text-[#1E3A8A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={handleClose}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-900 flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0C1B44] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0C1B44] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B48A1E]">
                  {activePhoto.category}
                </span>
                <h3 className="text-lg font-bold text-[#0C1B44]">{activePhoto.title}</h3>
                <p className="text-sm text-slate-600 mt-0.5">{activePhoto.description}</p>
              </div>
              <span className="text-xs font-semibold text-slate-400 shrink-0">
                {(selectedIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
