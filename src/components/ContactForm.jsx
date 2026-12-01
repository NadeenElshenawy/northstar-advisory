import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';

export default function ContactForm({
  preselectedService = '',
  showHeading = false,
  withCardWrapper = false,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: preselectedService || '',
    message: '',
    botcheck: '', // Hidden honeypot field for spam protection
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [simulateError, setSimulateError] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!value.trim()) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return 'Please enter a valid email address (e.g. alex@company.com).';
        }
        return '';
      case 'phone':
        if (value.trim() && !/^[+\d\s().-]{7,20}$/.test(value.trim())) {
          return 'Please enter a valid phone number.';
        }
        return '';
      case 'message':
        if (!value.trim()) return 'Please share a few details about your goals.';
        if (value.trim().length < 10) {
          return 'Please include at least 10 characters so we can prepare.';
        }
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam honeypot check
    if (formData.botcheck) {
      return;
    }

    const newErrors = {
      fullName: validateField('fullName', formData.fullName),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
      message: validateField('message', formData.message),
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      message: true,
    });

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    setStatus('submitting');

    try {
      // Simulate API latency; replace with Web3Forms or Formspree fetch endpoint:
      // const response = await fetch('https://api.web3forms.com/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      //   body: JSON.stringify({
      //     access_key: import.meta.env.VITE_WEB3FORMS_KEY,
      //     name: formData.fullName,
      //     email: formData.email,
      //     phone: formData.phone,
      //     service: formData.service,
      //     message: formData.message,
      //   }),
      // });
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (simulateError) {
        throw new Error('Simulated network error');
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      botcheck: '',
    });
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  const inputBaseClass = (fieldName) =>
    `w-full rounded-[8px] border bg-white px-3.5 py-2.5 text-[13.5px] text-[#122238] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 ${
      errors[fieldName]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
        : 'border-[#E2E8F0] focus:border-[#122238] focus:ring-[#122238]/10'
    }`;

  const content = (
    <div>
      {showHeading && (
        <h3 className="text-[19px] font-semibold text-[#122238] mb-6">
          Tell us a little about you.
        </h3>
      )}

      {status === 'success' ? (
        <div
          role="status"
          className="rounded-[12px] bg-[#F6F2EC] border border-[#EDE6DC] p-7 text-center space-y-3"
        >
          <div className="w-11 h-11 rounded-full bg-[#FCECE7] text-[#E05A3A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-[18px] font-semibold text-[#122238]">
            Message received
          </h4>
          <p className="text-[13.5px] text-[#526071] max-w-md mx-auto leading-relaxed">
            Thank you, <span className="font-medium text-[#122238]">{formData.fullName}</span>.
            We&apos;ve sent your inquiry to our advisory team and will respond within one
            business day.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#E05A3A] hover:text-[#C94A2C] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Send another message</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Hidden Honeypot for Spam Protection */}
          <input
            type="text"
            name="botcheck"
            value={formData.botcheck}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* Row 1: Full Name & Email Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-[10px] font-semibold tracking-[0.08em] uppercase text-[#475569] mb-1.5"
              >
                Full Name <span className="text-[#E05A3A]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                placeholder="e.g. Alex Morgan"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.fullName)}
                className={inputBaseClass('fullName')}
              />
              {errors.fullName && (
                <p className="mt-1 text-[11.5px] text-red-600" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-semibold tracking-[0.08em] uppercase text-[#475569] mb-1.5"
              >
                Email Address <span className="text-[#E05A3A]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                className={inputBaseClass('email')}
              />
              {errors.email && (
                <p className="mt-1 text-[11.5px] text-red-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Phone Number & Service Dropdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="phone"
                  className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#475569]"
                >
                  Phone Number
                </label>
                <span className="text-[10px] text-[#94A3B8]">Optional</span>
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.phone)}
                className={inputBaseClass('phone')}
              />
              {errors.phone && (
                <p className="mt-1 text-[11.5px] text-red-600" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="service"
                  className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#475569]"
                >
                  I&apos;m interested in
                </label>
                <span className="text-[10px] text-[#94A3B8]">Optional</span>
              </div>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`${inputBaseClass('service')} cursor-pointer`}
              >
                <option value="">Select a service</option>
                {SERVICES.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-[10px] font-semibold tracking-[0.08em] uppercase text-[#475569] mb-1.5"
            >
              How can we help? <span className="text-[#E05A3A]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Share a few details about your goals..."
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.message)}
              className={inputBaseClass('message')}
            />
            {errors.message && (
              <p className="mt-1 text-[11.5px] text-red-600" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {/* Error Alert Banner */}
          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[8px] bg-red-50 border border-red-200 p-3.5 text-[12.5px] text-red-700"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Unable to send message</p>
                <p className="text-red-600">
                  Something went wrong on our end. Please try again or email us
                  directly at hello@northstar.co.
                </p>
              </div>
            </div>
          )}

          {/* Submit Row */}
          <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 bg-[#E05A3A] hover:bg-[#C94A2C] disabled:opacity-70 text-white text-[13px] font-semibold px-5 py-3 rounded-[8px] transition-colors cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <span className="text-[11px] text-[#94A3B8]">
                By submitting, you agree to our privacy policy.
              </span>
            </div>

            {/* QA Helper to preview error state */}
            <label className="inline-flex items-center gap-1.5 text-[11px] text-[#94A3B8] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={simulateError}
                onChange={(e) => setSimulateError(e.target.checked)}
                className="rounded border-slate-300 text-[#E05A3A] focus:ring-0"
              />
              <span>Preview error state</span>
            </label>
          </div>
        </form>
      )}
    </div>
  );

  if (withCardWrapper) {
    return (
      <div className="bg-[#FBF9F6] border border-[#EDE6DC] rounded-[16px] p-7 sm:p-9 shadow-xs">
        {content}
      </div>
    );
  }

  return content;
}