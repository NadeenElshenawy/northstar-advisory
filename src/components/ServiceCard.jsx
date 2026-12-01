import React from 'react';
import { Target, SlidersHorizontal, Users, Check, ArrowRight } from 'lucide-react';

export function ServiceIcon({ name }) {
  const iconClass = 'w-4 h-4 text-[#E05A3A]';
  switch (name) {
    case 'sliders':
      return <SlidersHorizontal className={iconClass} />;
    case 'users':
      return <Users className={iconClass} />;
    case 'target':
    default:
      return <Target className={iconClass} />;
  }
}

export default function ServiceCard({
  service,
  showChecklist = false,
  onExplore,
}) {
  return (
    <div className="bg-[#FBF9F6] border border-[#EDE6DC] rounded-[14px] p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#D9CFC1] hover:shadow-sm">
      <div>
        {/* Top Row: Icon Badge + Number */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-10 h-10 rounded-[10px] bg-[#FCECE7] flex items-center justify-center">
            <ServiceIcon name={service.iconName} />
          </div>
          <span className="text-[11px] font-semibold tracking-wider text-[#94A3B8]">
            {service.number}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-[18px] font-semibold text-[#122238] tracking-tight mb-2.5">
          {service.title}
        </h3>
        <p className="text-[13.5px] leading-[1.65] text-[#526071]">
          {service.shortDesc}
        </p>

        {/* Optional Checklist (Shown on Services Page) */}
        {showChecklist && service.highlights && (
          <ul className="mt-6 pt-5 border-t border-[#EDE6DC] space-y-2.5">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] text-[#526071]"
              >
                <Check className="w-3.5 h-3.5 text-[#E05A3A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Bottom Link */}
      <div className="mt-7 pt-2">
        <button
          type="button"
          onClick={() => onExplore(service.id)}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#122238] hover:text-[#E05A3A] transition-colors group cursor-pointer"
        >
          <span>Explore service</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}