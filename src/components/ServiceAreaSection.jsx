import React from 'react';
import { MapPin } from 'lucide-react';

const CITIES = [
  'West Orange', 'Montclair', 'Elizabeth', 'Edison', 'Woodbridge',
  'New Brunswick', 'Trenton', 'Princeton', 'Bridgewater', 'Morristown',
  'Middletown', 'Old Bridge', 'Lakewood', 'Toms River', 'Freehold',
  'Evesham', 'Bayonne', 'Clifton', 'Wayne',
];

export default function ServiceAreaSection() {
  return (
    <section id="service-area" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-amber-400 font-bold tracking-[0.22em] text-xs sm:text-sm mb-3">SERVICE AREA</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Areas We Serve <span className="text-amber-400">Today</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {CITIES.map((city) => (
            <div
              key={city}
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-3">
              <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" aria-hidden="true" />
              <span className="text-slate-100 text-sm font-semibold leading-tight">{city}</span>
            </div>
          ))}

          <div className="flex items-center gap-2 rounded-xl border border-amber-400/40 bg-slate-800/80 px-3.5 py-3">
            <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" aria-hidden="true" />
            <span className="text-slate-100 text-sm font-semibold leading-tight">
              Sparta<br />Mendham<br />Across NJ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}