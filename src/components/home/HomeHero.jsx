import React, { useMemo } from 'react';
import { Phone, Shield, SquareCheck, CalendarCheck } from 'lucide-react';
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

  const { line1, line2, line3 } = useMemo(() => {
    const service = new URLSearchParams(window.location.search).get('service');
    const place = city ? `in ${city}` : 'in New Jersey';
    if (service && SERVICE_HEADLINES[service]) {
      return { line1: '', line2: SERVICE_HEADLINES[service], line3: place };
    }
    // Non-breaking space keeps "Garage Door" together on narrow screens
    return { line1: 'Fast 24-Hour', line2: 'Garage\u00A0Door Repair', line3: place };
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
        style={{ background: 'linear-gradient(180deg, rgba(6,18,50,0.94), rgba(10,26,70,0.88))' }} />

      <div className="relative z-10 container mx-auto px-4 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-6 text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {line1 && <span className="block text-white">{line1}</span>}
            <span className="block text-yellow-400">{line2}</span>
            <span className="mt-1 block text-[1.55rem] font-bold text-white sm:text-3xl lg:text-4xl">{line3}</span>
          </h1>

          <p className="mx-auto mb-7 max-w-xl text-[15px] leading-relaxed text-blue-50/90 sm:text-lg">
            If your garage door is broken right now, call us. We answer 24/7, give you a clear price up
            front, and have a technician at your home today.
          </p>

          <div className="flex items-center justify-center gap-2">
            <Shield className="h-5 w-5 flex-shrink-0 text-yellow-400" aria-hidden="true" />
            <span className="text-[15px] font-bold sm:text-lg">Trusted, Licensed &amp; Qualified</span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-base leading-none tracking-[0.08em] text-yellow-400 sm:text-lg" aria-label="Rated 4.9 out of 5 stars">
              ★★★★★
            </span>
            <span className="text-[15px] font-semibold sm:text-base">4.9 (560+ reviews)</span>
          </div>

          <div className="mx-auto my-7 h-px w-2/3 max-w-sm bg-yellow-400/40" />

          <ul className="mx-auto mb-8 w-fit space-y-3 text-left">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-[15px] font-semibold sm:text-lg">
                <SquareCheck className="h-5 w-5 flex-shrink-0 text-yellow-400" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="hidden justify-center gap-3 lg:flex">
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