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
    <header id="home-sticky-top" className="sticky top-0 z-50 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 md:grid-cols-[auto_1fr_auto] items-center gap-2 py-2 sm:py-2.5">
          <button type="button" onClick={scrollToTop} className="justify-self-start" aria-label="ProLine Garage Door, back to top">
            <img
              src={LOGO}
              alt="ProLine Garage Door LLC"
              width="200"
              height="80"
              fetchpriority="high"
              className="h-9 w-auto sm:h-11" />
          </button>

          <span className="inline-flex items-center gap-1.5 justify-self-center rounded-full border-2 border-yellow-500 px-2.5 py-1 text-[11px] font-bold text-blue-900 sm:text-xs">
            <Clock className="h-3.5 w-3.5 text-yellow-500" aria-hidden="true" />
            24/7
          </span>

          <a
            href={`tel:${PHONE}`}
            aria-label="Call ProLine Garage Door at (201) 503-3118"
            className="inline-flex items-center gap-1.5 justify-self-end rounded-full bg-yellow-500 px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-yellow-400 md:gap-4 md:rounded-xl md:px-6 md:py-3">
            <span className="flex-shrink-0 md:rounded-lg md:bg-white/20 md:p-2.5">
              <Phone className="h-4 w-4 md:h-7 md:w-7" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap md:flex md:flex-col md:items-start md:leading-tight">
              <span className="hidden md:block md:text-sm md:font-semibold">Call Now</span>
              <span className="text-sm font-bold md:text-2xl lg:text-3xl" dir="ltr">(201) 503-3118</span>
            </span>
          </a>
        </div>
      </div>

      <nav aria-label="Page sections" className="border-y border-yellow-500/30 bg-blue-950">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToId(link.id)}
                className="whitespace-nowrap px-3 py-2.5 text-[13px] font-semibold text-blue-50 transition-colors hover:text-yellow-400 sm:text-sm">
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}