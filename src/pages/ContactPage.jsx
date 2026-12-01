import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import ContactForm from '../components/ContactForm';

export default function ContactPage({ preselectedService = '' }) {
  return (
    <div>
      {/* 1. CONTACT HERO */}
      <section className="relative overflow-hidden bg-[#F7F3ED] py-20 md:py-24">
        <div
          className="hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border-[40px] border-[#EFE8DC]/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[740px] mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
            <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
              Contact us
            </span>
          </div>
          <h1 className="text-[38px] sm:text-[48px] font-semibold text-[#122238] leading-[1.1] tracking-tight">
            Let&apos;s talk about what&apos;s{' '}
            <span className="font-editorial text-[#E05A3A] font-normal">
              next.
            </span>
          </h1>
          <p className="text-[14.5px] text-[#526071] leading-[1.65] max-w-[500px] mx-auto">
            Whether you have a defined project or an early question, we&apos;d be
            glad to hear what&apos;s on your mind.
          </p>
        </div>
      </section>

      {/* 2. CONTACT DETAILS + FORM CARD */}
      <section className="bg-white py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                  <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                    Get in touch
                  </span>
                </div>
                <h2 className="text-[32px] font-semibold text-[#122238] leading-[1.15] tracking-tight">
                  Start with a conversation.
                </h2>
                <p className="text-[13.5px] text-[#526071]">
                  We respond within one business day.
                </p>
              </div>

              <div className="divide-y divide-[#EDE6DC] border-y border-[#EDE6DC]">
                {/* Email */}
                <div className="py-4 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[8px] bg-[#FCECE7] flex items-center justify-center text-[#E05A3A] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#94A3B8]">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[13.5px] font-medium text-[#122238] hover:text-[#E05A3A] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="py-4 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[8px] bg-[#FCECE7] flex items-center justify-center text-[#E05A3A] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#94A3B8]">
                      Phone
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`}
                      className="text-[13.5px] font-medium text-[#122238] hover:text-[#E05A3A] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="py-4 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[8px] bg-[#FCECE7] flex items-center justify-center text-[#E05A3A] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#94A3B8]">
                      Office
                    </p>
                    <p className="text-[13.5px] font-medium text-[#122238] leading-snug">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[12.5px] font-semibold text-[#122238]">
                  Business hours
                </p>
                <p className="text-[13px] text-[#526071]">
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <ContactForm
                preselectedService={preselectedService}
                showHeading={true}
                withCardWrapper={true}
              />
            </div>
          </div>

          {/* 3. STYLIZED STREET-GRID MAP PLACEHOLDER */}
          <div className="mt-16 rounded-[14px] overflow-hidden border border-[#E2E6DF] bg-[#DFE4DC] h-[250px] relative flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1000 280"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="1000" height="280" fill="#DFE4DC" />
              <g stroke="#CBD3C7" strokeWidth="5" fill="none">
                <path d="M-20 40 L240 160 L540 20 L840 180 L1020 90" />
                <path d="M80 -10 L320 290" />
                <path d="M360 -10 L620 290" />
                <path d="M680 -10 L910 290" />
                <path d="M-20 210 L390 110 L760 240 L1020 170" />
                <path d="M190 55 L460 190" />
                <path d="M550 85 L810 35" />
              </g>
            </svg>

            {/* Center Location Pin + Callout */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E05A3A] text-white flex items-center justify-center shadow-md ring-4 ring-white/80">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="bg-white rounded-[8px] px-3.5 py-2 shadow-md border border-[#EDE6DC]">
                <p className="text-[12px] font-semibold text-[#122238]">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="text-[10.5px] text-[#64748B]">Portland, Maine</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}