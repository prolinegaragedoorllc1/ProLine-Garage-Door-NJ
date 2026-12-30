import React from 'react';
import { MapPin } from 'lucide-react';

const CITIES = [
  'West Orange', 'Montclair', 'Elizabeth', 'Edison',
  'Woodbridge', 'New Brunswick', 'Trenton', 'Princeton',
  'Bridgewater', 'Morristown', 'Middletown', 'Old Bridge',
  'Lakewood', 'Toms River', 'Freehold', 'Evesham',
  'Bayonne', 'Clifton', 'Wayne', 'Sparta',
  'Mendham', 'Across NJ',
];

export default function ServiceAreaSection() {
  return (
    <section id="service-areas" className="py-16 md:py-20 bg-slate-950">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-yellow-400 font-bold tracking-[0.2em] text-sm mb-3">SERVICE AREA</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Areas We Serve <span className="text-yellow-400">Today</span>
          </h2>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {CITIES.map((city) =>
          <li
            key={city}
            className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 px-4 py-4">
            
              <MapPin className="w-5 h-5 text-yellow-400 flex-shrink-0" aria-hidden="true" />
              <span className="text-white font-semibold text-sm md:text-base leading-tight">{city}</span>
            </li>
          )}
        </ul>
      </div>
    </section>);

}