import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  enquiryType: 'Admission Enquiry' | 'General Enquiry' | 'Campus Visit Request';
  classApplying: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  classApplying?: string;
  message?: string;
}

interface EnquiryFormProps {
  compact?: boolean;
  defaultType?: 'Admission Enquiry' | 'General Enquiry' | 'Campus Visit Request';
}

const CLASS_OPTIONS = [
  'Nursery',
  'LKG / UKG',
  'Classes I – V (Primary)',
  'Classes VI – VIII (Middle)',
  'Classes IX – X (Secondary)',
  'Classes XI – XII (Science)',
  'Classes XI – XII (Commerce)',
  'Classes XI – XII (Humanities)',
];

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  compact = false,
  defaultType = 'Admission Enquiry',
}) => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: defaultType,
    classApplying: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validateField = (name: keyof FormValues, val: string, allValues: FormValues): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!val.trim()) return 'Please enter parent or visitor full name.';
        if (val.trim().length < 3) return 'Name must be at least 3 characters.';
        return undefined;
      case 'phone': {
        const digits = val.replace(/\D/g, '');
        if (!digits) return 'Please enter a valid 10-digit mobile number.';
        if (digits.length !== 10) return 'Mobile number must be exactly 10 digits.';
        return undefined;
      }
      case 'email':
        if (!val.trim()) return 'Please enter an email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
          return 'Please enter a valid email address (e.g., parent@example.com).';
        }
        return undefined;
      case 'classApplying':
        if (allValues.enquiryType === 'Admission Enquiry' && !val) {
          return 'Please select the class you are enquiring for.';
        }
        return undefined;
      case 'message':
        if (!val.trim()) return 'Please write your question or message.';
        if (val.trim().length < 10) return 'Please provide at least 10 characters so we can assist better.';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value } as FormValues;
    setValues(nextValues);

    if (touched[name]) {
      const err = validateField(name as keyof FormValues, value, nextValues);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
    if (name === 'enquiryType' && value !== 'Admission Enquiry') {
      setErrors((prev) => ({ ...prev, classApplying: undefined }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name as keyof FormValues, value, values);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {
      fullName: validateField('fullName', values.fullName, values),
      phone: validateField('phone', values.phone, values),
      email: validateField('email', values.email, values),
      classApplying: validateField('classApplying', values.classApplying, values),
      message: validateField('message', values.message, values),
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      classApplying: true,
      message: true,
    });

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    const randomCode = `SPS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(randomCode);
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      phone: '',
      email: '',
      enquiryType: defaultType,
      classApplying: '',
      message: '',
    });
    setErrors({});
    setTouched({});
    setSubmittedRef(null);
  };

  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.rawPhone}?text=${encodeURIComponent(
    'Hello Sunrise Public School (RKT WEB STUDIO Demo), I would like to enquire about Admissions for 2026-27.'
  )}`;

  if (submittedRef) {
    return (
      <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Thank You! Enquiry Received
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto mb-4 leading-relaxed">
          Dear <span className="font-semibold text-slate-800">{values.fullName}</span>, your{' '}
          <span className="font-semibold text-[#1E3A8A]">{values.enquiryType}</span> has been
          recorded with reference ID{' '}
          <span className="font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
            {submittedRef}
          </span>
          .
        </p>
        <p className="text-xs text-slate-500 bg-white/80 border border-emerald-200/80 rounded-lg px-4 py-2.5 max-w-md mx-auto mb-6">
          <strong>Demo Notice:</strong> This is a live demonstration website built by{' '}
          {SCHOOL_INFO.demoPackage.studioName}. No personal data is stored on a live server.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Submit Another Enquiry
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Parent / Visitor Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., Rajesh Verma"
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
              errors.fullName
                ? 'border-red-400 focus:ring-red-200 bg-red-50/30'
                : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-blue-100 bg-white'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Mobile Number (10 Digits) <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={14}
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., 9876543210"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
              errors.phone
                ? 'border-red-400 focus:ring-red-200 bg-red-50/30'
                : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-blue-100 bg-white'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., parent@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
              errors.email
                ? 'border-red-400 focus:ring-red-200 bg-red-50/30'
                : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-blue-100 bg-white'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Enquiry Type */}
        <div>
          <label htmlFor="enquiryType" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={values.enquiryType}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="Admission Enquiry">Admission Enquiry</option>
            <option value="Campus Visit Request">Campus Visit Request</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>
      </div>

      {/* Class Applying For (shown when Admission Enquiry is selected) */}
      {values.enquiryType === 'Admission Enquiry' && (
        <div>
          <label htmlFor="classApplying" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Class Applying For (2026–27) <span className="text-red-600">*</span>
          </label>
          <select
            id="classApplying"
            name="classApplying"
            value={values.classApplying}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.classApplying)}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
              errors.classApplying
                ? 'border-red-400 focus:ring-red-200 bg-red-50/30'
                : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-blue-100 bg-white'
            }`}
          >
            <option value="">-- Select Class / Wing --</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.classApplying && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.classApplying}
            </p>
          )}
        </div>
      )}

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Message / Query <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Write your admission query, preferred visit timing, or message here..."
          aria-invalid={Boolean(errors.message)}
          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
            errors.message
              ? 'border-red-400 focus:ring-red-200 bg-red-50/30'
              : 'border-slate-300 focus:border-[#1E3A8A] focus:ring-blue-100 bg-white'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit + WhatsApp Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#1E3A8A] hover:bg-[#172E6E] text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm border border-transparent hover:border-[#D4AF37]/60 transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#E5C158]" />
          Submit Enquiry
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-3 rounded-lg shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Enquiry
        </a>
      </div>

      <p className="text-xs text-slate-500 pt-1">
        Demo form with live validation — part of the {SCHOOL_INFO.demoPackage.studioName} Basic School Website ({SCHOOL_INFO.demoPackage.packageValue}).
      </p>
    </form>
  );
};
