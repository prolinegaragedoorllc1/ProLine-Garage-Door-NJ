import React from 'react';
import { Phone, Clock } from 'lucide-react';
import { scrollToId, scrollToTop } from '@/lib/scrollToSection';

const LOGO = 'https://media.base44.com/images/public/6940c0d91636ce363ecbf035/0aa3b8802cb30d7717579ad62c18688e_logo-400.png';
const PHONE = '+12015033118';

const NAV_LINKS = [
  { label: 'Springs Repair', id: 'springs' },
  { label: 'Opener Repair', id: 'openers' },
  { label: 'Other Repair', id: 'other-repairs' },
  { label: 'Location', id: 'service-area' },
];

export default function HomeHeader() {
  return (
    <header id="home-sticky-top" className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-2 py-2 sm:py-2.5">
          <button type="button" onClick={scrollToTop} className="flex-shrink-0" aria-label="ProLine Garage Door, back to top">
            <img
              src={LOGO}
              alt="ProLine Garage Door LLC"
              width="200"
              height="80"
              fetchpriority="high"
              className="h-10 w-auto sm:h-12" />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-900 sm:text-xs">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              24/7
            </span>
            <a
              href={`tel:${PHONE}`}
              aria-label="Call ProLine Garage Door now"
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-yellow-400 sm:px-5 sm:text-base">
              <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>
      </div>

      <nav aria-label="Page sections" className="border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToId(link.id)}
                className="whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700 sm:text-sm">
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}