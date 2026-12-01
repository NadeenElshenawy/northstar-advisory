import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import { NorthstarLogo } from './Navbar';

export default function Footer({ navigate }) {
  return (
    <footer className="bg-[#0D1B2A] text-white pt-16 pb-10">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="cursor-pointer focus:outline-none"
            >
              <NorthstarLogo darkText={false} />
            </button>
            <p className="text-[#94A3B8] text-[13.5px] leading-relaxed max-w-[260px]">
              {COMPANY_INFO.tagline}
            </p>
            {/* Minimal Social Dots / Links */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { label: 'LinkedIn', href: '#linkedin' },
                { label: 'X', href: '#twitter' },
                { label: 'Substack', href: '#newsletter' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.label}
                  className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-white/40 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#64748B]">
              Company
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#CBD5E1]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#64748B]">
              Services
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#CBD5E1]">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => navigate('service-detail', srv.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {srv.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#64748B]">
              Contact
            </p>
            <div className="space-y-2 text-[13.5px] text-[#CBD5E1]">
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p className="leading-relaxed text-[#94A3B8]">
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#64748B]">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#CBD5E1] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="hover:text-[#CBD5E1] transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}