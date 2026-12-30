import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export const WhatsAppFloatingButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.rawPhone}?text=${encodeURIComponent(
    'Hello Sunrise Public School (RKT WEB STUDIO Demo), I would like to enquire about Admissions.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
};
