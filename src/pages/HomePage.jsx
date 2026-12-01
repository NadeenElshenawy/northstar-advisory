import React from 'react';
import { ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import {
  BOARDROOM_IMAGE,
  COMPANY_INFO,
  SERVICES,
} from '../data/siteData';
import ServiceCard from '../components/ServiceCard';
import ContactForm from '../components/ContactForm';

export default function HomePage({ navigate }) {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F3ED]">
        {/* Diagonal warm sand accent plane on right */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[38%] bg-[#EDE6DA]"
          style={{ clipPath: 'polygon(24% 0, 100% 0, 100% 100%, 0% 100%)' }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1140px] mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  Independent Business Advisory
                </span>
              </div>

              <h1 className="text-[44px] sm:text-[54px] lg:text-[58px] font-semibold text-[#122238] leading-[1.06] tracking-[-0.02em]">
                Clarity to move your business{' '}
                <span className="font-editorial text-[#E05A3A] font-normal">
                  forward.
                </span>
              </h1>

              <p className="text-[15.5px] text-[#526071] leading-[1.65] max-w-[460px]">
                We help ambitious leaders turn complexity into clear strategy,
                stronger operations, and sustainable growth.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 bg-[#E05A3A] hover:bg-[#C94A2C] text-white text-[13.5px] font-semibold px-6 py-3.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="inline-flex items-center justify-center bg-white hover:bg-[#FAF7F2] text-[#122238] border border-[#DDD5C9] text-[13.5px] font-semibold px-6 py-3.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  Learn more
                </button>
              </div>

              {/* Metrics Row */}
              <div className="pt-8 mt-8 border-t border-[#E4DDD2] grid grid-cols-3 gap-6 max-w-[440px]">
                <div>
                  <p className="text-[24px] font-bold text-[#122238] tracking-tight">
                    15+
                  </p>
                  <p className="text-[11.5px] text-[#64748B] mt-0.5">
                    Years experience
                  </p>
                </div>
                <div>
                  <p className="text-[24px] font-bold text-[#122238] tracking-tight">
                    94%
                  </p>
                  <p className="text-[11.5px] text-[#64748B] mt-0.5">
                    Client retention
                  </p>
                </div>
                <div>
                  <p className="text-[24px] font-bold text-[#122238] tracking-tight">
                    60+
                  </p>
                  <p className="text-[11.5px] text-[#64748B] mt-0.5">
                    Businesses guided
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                <div className="overflow-hidden rounded-tl-[84px] rounded-tr-[14px] rounded-br-[14px] rounded-bl-[14px] shadow-md bg-[#E6DFD3] aspect-[4/3.8]">
                  <img
                    src={BOARDROOM_IMAGE}
                    alt="Modern executive boardroom with natural light"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Stat Pill */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:-left-7 bg-white border border-[#EDE6DC] rounded-[12px] px-4 py-3.5 shadow-md flex items-center gap-3.5 max-w-[275px]">
                  <div className="w-9 h-9 rounded-full bg-[#FCECE7] text-[#E05A3A] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#122238]">
                      Built for momentum
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      Strategy and execution, connected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-[460px]">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  What we do
                </span>
              </div>
              <h2 className="text-[32px] sm:text-[38px] font-semibold text-[#122238] leading-[1.15] tracking-tight">
                Expertise that creates meaningful progress.
              </h2>
            </div>

            <p className="text-[13.5px] text-[#526071] leading-[1.65] max-w-[360px]">
              Thoughtful advice is only valuable when it leads to action. We
              partner closely with your team from first question to measurable
              result.
            </p>
          </div>

          {/* 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                showChecklist={false}
                onExplore={(id) => navigate('service-detail', id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / WHY CHOOSE US SECTION */}
      <section className="bg-[#F4EFE6] py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Image with Circular Badge */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[430px]">
                <div className="overflow-hidden rounded-tr-[76px] rounded-tl-[14px] rounded-bl-[14px] rounded-br-[14px] shadow-sm aspect-[4/4.3]">
                  <img
                    src={BOARDROOM_IMAGE}
                    alt="Northstar advisory workspace"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Circular Navy Experience Badge */}
                <div className="absolute -bottom-5 right-4 sm:-right-5 w-[104px] h-[104px] rounded-full bg-[#122238] text-white flex flex-col items-center justify-center text-center shadow-lg p-2">
                  <span className="text-[24px] font-bold leading-none">15</span>
                  <span className="text-[9.5px] uppercase tracking-wider text-[#CBD5E1] mt-1 leading-tight">
                    Years of
                    <br />
                    trusted counsel
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  Why Northstar
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[38px] font-semibold text-[#122238] leading-[1.15] tracking-tight max-w-[460px]">
                A trusted partner, not another playbook.
              </h2>

              <p className="text-[14.5px] text-[#526071] leading-[1.7] max-w-[540px]">
                Every business has a different context. We listen carefully, ask
                better questions, and build solutions tailored to how your team
                actually works.
              </p>

              {/* 3 Value Rows */}
              <div className="divide-y divide-[#E4DDD2] border-y border-[#E4DDD2]">
                {[
                  {
                    title: 'Senior expertise, always',
                    desc: 'Work directly with experienced advisors—never handed off to junior teams.',
                  },
                  {
                    title: 'Practical by design',
                    desc: 'We focus on clear, workable recommendations you can act on immediately.',
                  },
                  {
                    title: 'Invested in the outcome',
                    desc: 'We measure our work by the clarity and momentum your team sustains.',
                  },
                ].map((item) => (
                  <div key={item.title} className="py-4 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#E05A3A] shrink-0 mt-1" />
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#122238]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-[#526071] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#122238] border-b border-[#122238] pb-1 hover:text-[#E05A3A] hover:border-[#E05A3A] transition-colors cursor-pointer"
                >
                  <span>More about our approach</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT SECTION */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="bg-[#122238] rounded-[20px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Dark Navy Copy */}
            <div className="lg:col-span-5 text-white space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  Start a conversation
                </span>
              </div>

              <h2 className="text-[30px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight">
                Ready for a clearer way forward?
              </h2>

              <p className="text-[13.5px] text-[#94A3B8] leading-[1.7]">
                Tell us what you&apos;re working through. We&apos;ll respond within
                one business day with a useful next step.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#E05A3A]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Email us
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[13.5px] font-medium text-white hover:text-[#E05A3A] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#E05A3A]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Call us
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`}
                      className="text-[13.5px] font-medium text-white hover:text-[#E05A3A] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right White Form Card */}
            <div className="lg:col-span-7 bg-white rounded-[14px] p-6 sm:p-8 shadow-lg">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}