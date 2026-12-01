import React from 'react';
import { SERVICES, APPROACH_STEPS } from '../data/siteData';
import ServiceCard from '../components/ServiceCard';
import CtaBanner from '../components/CtaBanner';

export default function ServicesPage({ navigate }) {
  return (
    <div>
      {/* 1. SERVICES HERO */}
      <section className="relative overflow-hidden bg-[#F7F3ED] py-20 md:py-24">
        <div
          className="hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border-[40px] border-[#EFE8DC]/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[740px] mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
            <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
              Our services
            </span>
          </div>
          <h1 className="text-[38px] sm:text-[48px] font-semibold text-[#122238] leading-[1.1] tracking-tight">
            The right expertise at the{' '}
            <span className="font-editorial text-[#E05A3A] font-normal">
              right moment.
            </span>
          </h1>
          <p className="text-[14.5px] text-[#526071] leading-[1.65] max-w-[520px] mx-auto">
            Focused advisory support for the decisions, systems, and people that
            shape your business.
          </p>
        </div>
      </section>

      {/* 2. DETAILED 3-CARD GRID */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                showChecklist={true}
                onExplore={(id) => navigate('service-detail', id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. A SIMPLE APPROACH (DARK NAVY 4-STEP SECTION) */}
      <section className="bg-[#122238] text-white py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#94A3B8]">
                A simple approach
              </span>
            </div>
            <h2 className="text-[32px] sm:text-[38px] font-semibold tracking-tight">
              From uncertainty to forward motion.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((step) => (
              <div key={step.num} className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold text-[#E05A3A]">
                    {step.num}
                  </span>
                  <div className="h-[1px] flex-1 bg-white/15" />
                </div>
                <h3 className="text-[16px] font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-[13px] text-[#94A3B8] leading-[1.65]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <CtaBanner onAction={() => navigate('contact')} />
    </div>
  );
}