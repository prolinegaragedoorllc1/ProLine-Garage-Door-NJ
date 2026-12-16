import React from 'react';
import { Phone } from 'lucide-react';

const IMG = (file) => `https://media.base44.com/images/public/6940c0d91636ce363ecbf035/${file}`;

const REPAIRS = [
  {
    title: 'Off-Track Repair',
    description: 'Door jumped the track or bent a roller? We realign the door and replace the damaged hardware, usually in under two hours.',
    image: IMG('9c9f659d60bff53df99fd1cf4d1356ab_svc-offtrack.webp'),
  },
  {
    title: 'Cable Repair & Replacement',
    description: 'Frayed or snapped cables are a safety risk. We replace both lift cables and reset the door balance the same day.',
    image: IMG('57708c632d9c0ed3e707fdb355d179d0_hero-cable.webp'),
  },
  {
    title: 'Panel Replacement',
    description: 'Dented or cracked section? We swap the damaged panel to restore the look and structural strength of the door.',
    image: IMG('e92f125fd583bac4dee1bbb63a0d6f74_svc-newdoor.webp'),
  },
  {
    title: 'Tune-Up & Maintenance',
    description: 'Lubrication, balance check and hardware tightening that quiet the door and add years to its life.',
    image: IMG('dff142a33604599b72e47971ec43dd1e_svc-tuneup.webp'),
  },
  {
    title: 'Weatherseal & Rollers',
    description: 'Bottom seals, side seals and roller replacement that keep the garage weatherproof and running smoothly.',
    image: IMG('fe04c613c528aa007b1fd73ac007015a_svc-weatherseal.webp'),
  },
];

export default function OtherRepairsGrid() {
  return (
    <section id="other-repairs" className="bg-white py-14 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold tracking-[0.22em] text-blue-700">OTHER REPAIRS</p>
          <h2 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
            Everything Else Your Door Needs
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            One team for the whole door: tracks, cables, panels, rollers, seals and seasonal tune-ups.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REPAIRS.map((repair) => (
            <article
              key={repair.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="img-brand relative">
                <img
                  src={repair.image}
                  alt={repair.title}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="224"
                  className="h-44 w-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-bold text-slate-900">{repair.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{repair.description}</p>
              </div>
            </article>
          ))}

          <div className="flex flex-col justify-center rounded-2xl bg-blue-800 p-6 text-white">
            <h3 className="mb-2 text-lg font-bold">Not sure what broke?</h3>
            <p className="mb-5 text-sm leading-relaxed text-blue-100">
              Describe the sound or the symptom and we will tell you what it likely is and what it takes to fix it.
            </p>
            <a
              href="tel:+12015033118"
              aria-label="Call ProLine Garage Door now"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-yellow-400">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}