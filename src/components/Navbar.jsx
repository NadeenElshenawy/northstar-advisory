import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function NorthstarLogo({ darkText = true }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="2"
          width="16.97"
          height="16.97"
          rx="2.5"
          transform="rotate(45 14 2)"
          stroke="#E05A3A"
          strokeWidth="1.75"
        />
        <path
          d="M14 8.5L15.4 12.6L19.5 14L15.4 15.4L14 19.5L12.6 15.4L8.5 14L12.6 12.6L14 8.5Z"
          fill="#E05A3A"
        />
      </svg>
      <span
        className={`text-[17px] font-semibold tracking-tight ${
          darkText ? 'text-[#122238]' : 'text-white'
        }`}
      >
        {COMPANY_INFO.name}
      </span>
    </span>
  );
}

export default function Navbar({ currentPage, navigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (pageId) => {
    navigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#EDE6DC]/80">
      <div className="max-w-[1140px] mx-auto px-6 h-[76px] flex items-center justify-between">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer focus:outline-none"
          aria-label="Northstar Home"
        >
          <NorthstarLogo darkText />
        </button>

        {/* Desktop Links + CTA */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'services' && currentPage === 'service-detail');
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#122238] font-semibold'
                      : 'text-[#526071] hover:text-[#122238]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#E05A3A] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="bg-[#E05A3A] hover:bg-[#C94A2C] text-white text-[13px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors shadow-xs cursor-pointer"
          >
            Book a consultation
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[#122238] hover:bg-[#F6F2EC] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#EDE6DC] px-6 py-5 space-y-3">
          {navLinks.map((link) => {
            const isActive =
              currentPage === link.id ||
              (link.id === 'services' && currentPage === 'service-detail');
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`block w-full text-left py-2 text-[15px] font-medium ${
                  isActive ? 'text-[#E05A3A] font-semibold' : 'text-[#122238]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full bg-[#E05A3A] hover:bg-[#C94A2C] text-white text-[14px] font-semibold py-3 rounded-[8px] transition-colors"
            >
              Book a consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}