import React from 'react';
import { Target, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { BOARDROOM_IMAGE, CORE_VALUES } from '../data/siteData';
import CtaBanner from '../components/CtaBanner';

function ValueIcon({ name }) {
  const cls = 'w-4 h-4 text-[#E05A3A]';
  switch (name) {
    case 'users':
      return <Users className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'target':
    default:
      return <Target className={cls} />;
  }
}

export default function AboutPage({ navigate }) {
  return (
    <div>
      {/* 1. SUBPAGE HERO */}
      <section className="relative overflow-hidden bg-[#F7F3ED] py-20 md:py-24">
        <div
          className="hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border-[40px] border-[#EFE8DC]/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[740px] mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
            <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
              About Northstar
            </span>
          </div>
          <h1 className="text-[38px] sm:text-[48px] font-semibold text-[#122238] leading-[1.1] tracking-tight">
            Good work starts with{' '}
            <span className="font-editorial text-[#E05A3A] font-normal">
              clear thinking.
            </span>
          </h1>
          <p className="text-[14.5px] text-[#526071] leading-[1.65] max-w-[520px] mx-auto">
            We&apos;re an independent advisory firm helping small and mid-sized
            businesses make confident decisions and meaningful progress.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY + MISSION / VISION */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6 space-y-20">
          {/* Split Story Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                  Our story
                </span>
              </div>
              <h2 className="text-[32px] sm:text-[38px] font-semibold text-[#122238] leading-[1.15] tracking-tight max-w-[430px]">
                Built to make expert advice more useful.
              </h2>
              <div className="space-y-4 text-[14px] text-[#526071] leading-[1.75] max-w-[510px]">
                <p>
                  Northstar began with a simple belief: businesses deserve
                  senior-level thinking without big-firm complexity. We brought
                  together strategists and operators who had spent years on both
                  sides of the table.
                </p>
                <p>
                  Today, we work alongside leadership teams during defining
                  moments—from clarifying a growth plan to redesigning how work
                  gets done. Our role is to bring perspective, create alignment,
                  and stay close enough to help the plan become reality.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[490px]">
                <div className="overflow-hidden rounded-[16px] shadow-sm aspect-[4/3.1]">
                  <img
                    src={BOARDROOM_IMAGE}
                    alt="Northstar conference room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-5 sm:-left-5 bg-[#E05A3A] text-white text-[10px] font-semibold tracking-[0.14em] uppercase px-4 py-2.5 rounded-[6px] shadow-md inline-block">
                  Independent since 2010
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Two-Tone Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-[16px] overflow-hidden border border-[#EDE6DC]">
            <div className="bg-[#ECE8E0] p-8 sm:p-11 flex flex-col justify-between min-h-[210px]">
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                Our mission
              </span>
              <p className="text-[20px] sm:text-[22px] font-medium text-[#122238] leading-[1.4] max-w-[380px] mt-10">
                Turn business complexity into confident, practical action.
              </p>
            </div>

            <div className="bg-[#122238] p-8 sm:p-11 flex flex-col justify-between min-h-[210px]">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#94A3B8]">
                  Our vision
                </span>
                <span className="text-[#94A3B8] text-xs">✦</span>
              </div>
              <p className="text-[20px] sm:text-[22px] font-medium text-white leading-[1.4] max-w-[380px] mt-10">
                Better businesses, built with clarity and led with purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="bg-white pb-24">
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-[#E05A3A]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E05A3A]">
                How we work
              </span>
            </div>
            <h2 className="text-[32px] sm:text-[36px] font-semibold text-[#122238] tracking-tight">
              Values you can feel in the work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white border border-[#EDE6DC] rounded-[12px] p-6 space-y-5"
              >
                <div className="w-9 h-9 rounded-[8px] bg-[#FCECE7] flex items-center justify-center">
                  <ValueIcon name={val.iconName} />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#122238]">
                    {val.title}
                  </h3>
                  <p className="text-[13px] text-[#526071] leading-[1.6] mt-1.5">
                    {val.desc}
                  </p>
                </div>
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