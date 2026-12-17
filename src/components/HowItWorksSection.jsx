import React from 'react';
import { Phone, ClipboardCheck, ShieldCheck, PhoneCall } from 'lucide-react';
import { scrollToId } from '@/lib/scrollToSection';

const PHONE = '+12015033118';

const STEPS = [
  {
    icon: Phone,
    title: 'Call or Book Online',
    text: 'Tell us what is wrong. A live dispatcher answers 24/7 — no automated menus.',
  },
  {
    icon: ClipboardCheck,
    title: 'Upfront Quote & Dispatch',
    text: 'We give you a clear price up front and send a licensed technician to your home today.',
  },
  {
    icon: ShieldCheck,
    title: 'Fast Repair & Warranty',
    text: 'Most garage doors are fixed same-day, tested for safety, and backed by our warranty.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-slate-800 bg-slate-900 py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-amber-400 font-bold tracking-[0.22em] text-xs sm:text-sm mb-3">HOW IT WORKS</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Three Steps From Call to <span className="text-amber-400">Fixed Door</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-5xl mx-auto">
          {STEPS.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-slate-700 bg-slate-800/80 p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-slate-900">
                  {index + 1}
                </span>
                <step.icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-8 rounded-2xl border border-amber-400/40 bg-blue-950 p-6 sm:p-8 text-center">
          <p className="text-xl sm:text-2xl font-bold text-white mb-2">Step 1 takes 30 seconds. Call now.</p>
          <p className="text-blue-200 text-sm sm:text-base mb-6">
            Speak directly with a live dispatcher and get a technician on the way today.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={`tel:${PHONE}`}
              aria-label="Call ProLine Garage Door at (201) 503-3118"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-yellow-400">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              CALL NOW
            </a>
            <button
              type="button"
              onClick={() => scrollToId('contact-form')}
              className="inline-flex items-center justify-center rounded-xl border border-amber-400/50 px-8 py-4 text-base font-semibold text-amber-300 transition-colors hover:bg-amber-400/10">
              Book Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}