import React, { useMemo } from 'react';
import { Phone, Shield, CheckCircle2, CalendarCheck } from 'lucide-react';
import useVisitorCity from '@/hooks/useVisitorCity';
import { scrollToId } from '@/lib/scrollToSection';

const HERO_IMAGE = 'https://media.base44.com/images/public/6940c0d91636ce363ecbf035/1fdd748961b05c2b878e9eaf507553e2_hero-1200.webp';
const PHONE = '+12015033118';

// Ad landing pages can override the headline with ?service=
const SERVICE_HEADLINES = {
  springs: 'Broken Garage Door Spring Repair',
  opener: 'Garage Door Opener Repair',
  cable: 'Garage Door Cable Repair',
  offtrack: 'Off-Track Garage Door Repair',
  panel: 'Garage Door Panel Replacement',
};

const BENEFITS = [
  'Same-Day Service',
  'All major brands serviced',
  'Upfront Pricing',
  'No Hidden Fees',
];

export default function HomeHero() {
  const city = useVisitorCity();

  const { lead, accent } = useMemo(() => {
    const service = new URLSearchParams(window.location.search).get('service');
    const place = city ? `in ${city}` : 'in New Jersey';
    if (service && SERVICE_HEADLINES[service]) {
      return { lead: SERVICE_HEADLINES[service], accent: place };
    }
    // Non-breaking space keeps "Garage Repair" together on narrow screens
    return { lead: 'Fast 24-Hour Garage\u00A0Repair', accent: place };
  }, [city]);

  return (
    <section id="top" className="relative overflow-hidden bg-blue-950 text-white">
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        width="1024"
        height="683"
        fetchpriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(9,24,66,0.93), rgba(13,34,88,0.78))' }} />

      <div className="relative z-10 container mx-auto px-4 py-12 sm:py-16 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-wide text-yellow-300 sm:text-xs">
              Technicians on call 24/7 · Emergency dispatch
            </span>
          </div>

          <h1 className="mb-5 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white">{lead}</span>
            <span className="block text-yellow-400">{accent}</span>
          </h1>

          <p className="mb-6 max-w-xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
            If your garage door is broken right now, call us. A licensed, insured technician is
            dispatched across New Jersey with same-day repair on most doors.
          </p>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <Shield className="h-5 w-5 flex-shrink-0 text-yellow-400" aria-hidden="true" />
            <span className="text-sm font-semibold sm:text-base">Trusted, Licensed &amp; Qualified</span>
            <span className="text-lg leading-none tracking-[0.08em] text-yellow-400" aria-label="Rated 5 out of 5 stars">
              ★★★★★
            </span>
            <span className="text-sm font-semibold sm:text-base">5.0 (560+ reviews)</span>
          </div>

          <hr className="my-6 max-w-xl border-white/20" />

          <ul className="mb-8 grid max-w-xl gap-2.5 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2.5 text-sm font-semibold sm:text-base">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-yellow-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-950" aria-hidden="true" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE}`}
              aria-label="Call ProLine Garage Door at (201) 503-3118"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-yellow-500 px-7 py-4 text-lg font-bold text-white shadow-lg transition-colors hover:bg-yellow-400">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now (201) 503-3118
            </a>
            <button
              type="button"
              onClick={() => scrollToId('contact-form')}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-white/40 bg-white/5 px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-white/15">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Book Repair Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}