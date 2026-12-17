import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { scrollToId } from '@/lib/scrollToSection';

const SECTION_LINKS = [
  { label: 'Spring Repair', id: 'springs' },
  { label: 'Opener Repair', id: 'openers' },
  { label: 'Other Repairs', id: 'other-repairs' },
  { label: 'Google Reviews', id: 'reviews' },
  { label: 'Service Areas', id: 'service-area' },
  { label: 'Book a Repair', id: 'contact-form' },
];

export default function HomeFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-14 text-white">
      <div className="container mx-auto px-4">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="mb-2 text-lg font-bold text-white">ProLine Garage Door LLC</h3>
            <p className="mb-2 text-sm text-slate-300">Locally owned &amp; operated garage door service</p>
            <p className="text-sm text-slate-400">Licensed · Insured · Bonded</p>
            <p className="text-sm text-slate-400">HIC License #13VH14019600</p>
            <p className="mt-4 text-sm font-semibold text-green-400">24/7 Emergency Service</p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold text-blue-400">On This Page</h3>
            <ul className="space-y-2">
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold text-blue-400">Contact</h3>
            <div className="mb-4 space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-blue-400" aria-hidden="true" />
                <a href="tel:+12015033118" className="font-semibold text-slate-200 hover:text-blue-400" dir="ltr">
                  (201) 503-3118
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-blue-400" aria-hidden="true" />
                <a href="mailto:info@prolinegaragedoorllc.com" className="text-sm text-slate-400 hover:text-blue-400">
                  info@prolinegaragedoorllc.com
                </a>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-300">Serving New Jersey</p>
            <p className="text-sm text-slate-400">
              Bergen, Hudson, Essex, Union, Middlesex, Monmouth, Ocean, Passaic, Morris, Somerset,
              Mercer, Burlington and surrounding counties.
            </p>
            <p className="mt-4 text-sm italic text-slate-400">
              We are a service-area business. We do not operate a walk-in storefront.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-700 pt-6 md:flex-row">
          <p className="text-sm text-slate-400">© 2026 ProLine Garage Door LLC — All Rights Reserved</p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy-policy" className="text-slate-400 hover:text-blue-400">Privacy Policy</Link>
            <span className="text-slate-600">•</span>
            <Link to="/terms" className="text-slate-400 hover:text-blue-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}