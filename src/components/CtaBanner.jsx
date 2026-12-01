import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner({ onAction }) {
  return (
    <section className="bg-[#E05A3A] py-16 md:py-20">
      <div className="max-w-[1140px] mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="space-y-3 max-w-[540px]">
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-[1.5px] bg-white/75" />
            <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white/90">
              Let&apos;s make progress
            </span>
          </div>
          <h2 className="text-[32px] sm:text-[38px] font-semibold text-white leading-[1.15] tracking-tight">
            Bring your next challenge into focus.
          </h2>
        </div>

        <div>
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF7F2] text-[#122238] text-[13.5px] font-semibold px-6 py-3.5 rounded-[8px] shadow-xs transition-colors cursor-pointer"
          >
            <span>Book a consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}