import React from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { scrollToId } from '@/lib/scrollToSection';

export default function HomeStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/95 px-3 py-2.5 pb-[calc(0.625rem_+_env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="flex items-stretch gap-2">
        <a
          href="tel:+12015033118"
          aria-label="Call ProLine Garage Door now"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-yellow-500 px-3 py-3 text-sm font-bold text-white transition-colors hover:bg-yellow-400">
          <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          CALL NOW
        </a>
        <button
          type="button"
          onClick={() => scrollToId('contact-form')}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/70 px-3 py-3 text-sm font-bold leading-tight text-white transition-colors hover:bg-white/10">
          <CalendarCheck className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          Book Repair Online
        </button>
      </div>
    </div>
  );
}