import React from 'react';
import { CheckCircle2, Phone } from 'lucide-react';

export default function ServiceGroup({
  id,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  bullets,
  tone = 'white',
  reverse = false,
}) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${tone === 'muted' ? 'bg-slate-50' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className={`img-brand relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm ${reverse ? 'lg:order-2' : ''}`}>
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              width="800"
              height="500"
              className="h-56 w-full object-cover sm:h-72 lg:h-80" />
          </div>

          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.22em] text-blue-700">{eyebrow}</p>
            <h2 className="mb-3 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mb-5 text-base leading-relaxed text-slate-600">{description}</p>

            <ul className="mb-7 grid gap-2.5 sm:grid-cols-2">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-yellow-500" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>

            <a
              href="tel:+12015033118"
              aria-label="Call ProLine Garage Door now"
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-yellow-400">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}