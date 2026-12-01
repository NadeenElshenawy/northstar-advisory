import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import {
  SERVICES,
  APPROACH_STEPS,
  BOARDROOM_IMAGE,
} from '../data/siteData';
import { ServiceIcon } from '../components/ServiceCard';
import CtaBanner from '../components/CtaBanner';

export default function ServiceDetailPage({ serviceId, navigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  const service =
    SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

  return (
    <div>
      {/* 1. HERO + SERVICE SWITCHER PILLS */}
      <section className="relative overflow-hidden bg-[#F7F3ED] py-16 md:py-20">
        <div
          className="hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border-[40px] border-[#EFE8DC]/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1140px] mx-auto px-6">
          {/* Top Breadcrumb & Service Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#526071] hover:text-[#122238] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All services</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {SERVICES.map((item) => {
                const active = item.id === service.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setOpenFaq(0);
                      navigate('service-detail', item.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#122238] text-white'
                        : 'bg-white text-[#526071] border border-[#EDE6DC] hover:text-[#122238]'
                    }`}
                  >
                    {item.number} · {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  Practice Area {service.number}
                </span>
              </div>
              <h1 className="text-[38px] sm:text-[48px] font-semibold text-[#122238] leading-[1.1] tracking-tight">
                {service.title}
              </h1>
              <p className="text-[15.5px] text-[#526071] leading-[1.7] max-w-[560px]">
                {service.longDesc}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('contact', service.id)}
                  className="inline-flex items-center gap-2 bg-[#E05A3A] hover:bg-[#C94A2C] text-white text-[13.5px] font-semibold px-6 py-3.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  <span>Discuss {service.shortName.toLowerCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] shadow-sm aspect-[4/3] border border-[#EDE6DC]">
                <img
                  src={BOARDROOM_IMAGE}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY BENEFITS & DELIVERABLES */}
      <section className="bg-white py-20">
        <div className="max-w-[1140px] mx-auto px-6 space-y-12">
          <div className="max-w-[520px] space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                Key outcomes
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[34px] font-semibold text-[#122238] leading-[1.15] tracking-tight">
              What this engagement delivers for your team.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-[#FBF9F6] border border-[#EDE6DC] rounded-[14px] p-7 space-y-4"
              >
                <div className="w-9 h-9 rounded-[8px] bg-[#FCECE7] flex items-center justify-center">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h3 className="text-[16px] font-semibold text-[#122238]">
                  {benefit.title}
                </h3>
                <p className="text-[13.5px] text-[#526071] leading-[1.65]">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Core Scope Box */}
          <div className="bg-[#F7F3ED] border border-[#EDE6DC] rounded-[16px] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-[17px] font-semibold text-[#122238]">
                Every engagement includes
              </h3>
              <p className="text-[13.5px] text-[#526071]">
                Direct senior partner involvement from initial scoping through
                execution handoff.
              </p>
            </div>
            <ul className="space-y-2 shrink-0">
              {service.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2.5 text-[13px] font-medium text-[#122238]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E05A3A]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. WORKFLOW / PROCESS */}
      <section className="bg-[#122238] text-white py-20">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="space-y-3 mb-14">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#94A3B8]">
                How we engage
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight">
              A clear, collaborative workflow.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((step) => (
              <div key={step.num} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold text-[#E05A3A]">
                    {step.num}
                  </span>
                  <div className="h-[1px] flex-1 bg-white/15" />
                </div>
                <h3 className="text-[16px] font-semibold">{step.title}</h3>
                <p className="text-[13px] text-[#94A3B8] leading-[1.65]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION */}
      <section className="bg-white py-20">
        <div className="max-w-[780px] mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                Common questions
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[34px] font-semibold text-[#122238] tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="divide-y divide-[#EDE6DC] border-y border-[#EDE6DC]">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-semibold text-[#122238]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E05A3A] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[13.5px] text-[#526071] leading-[1.7] pr-6">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner onAction={() => navigate('contact', service.id)} />
    </div>
  );
}