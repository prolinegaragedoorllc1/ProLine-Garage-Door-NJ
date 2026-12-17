import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Phone, Mail, Clock } from 'lucide-react';
import { getTrackingParams } from '@/lib/TrackingParamPreserver';

export default function HomeContactSection() {
  const [formData, setFormData] = useState({ name: '', phone: '', zipcode: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setFormError('Please enter a valid 10-digit US phone number.');
      return;
    }
    setFormLoading(true);
    setFormError('');
    const tracking = getTrackingParams();
    const body = new URLSearchParams({
      name: formData.name,
      phone: formData.phone,
      zipcode: formData.zipcode,
      message: formData.message || '',
      ...(tracking.gclid ? { gclid: tracking.gclid } : {}),
      ...(tracking.utm_source ? { utm_source: tracking.utm_source } : {}),
      ...(tracking.utm_medium ? { utm_medium: tracking.utm_medium } : {}),
      ...(tracking.utm_campaign ? { utm_campaign: tracking.utm_campaign } : {}),
    });
    const res = await fetch('https://formspree.io/f/xjgpgbpq', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    const data = await res.json();
    setFormLoading(false);
    if (res.ok) {
      setFormSent(true);
    } else {
      setFormError(data?.errors?.[0]?.message || 'Something went wrong. Please call us directly.');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200';

  return (
    <section id="contact-form" className="bg-blue-800 py-14 text-white sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-x-12 lg:gap-y-6">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="mb-2 text-xs font-bold tracking-[0.22em] text-yellow-400">BOOK YOUR REPAIR</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Request Immediate Service</h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-xl sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {formSent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-green-600" aria-hidden="true" />
                <p className="text-xl font-bold text-slate-900">Thank you, we will call you shortly</p>
                <p className="mt-2 text-sm text-slate-600">
                  If it is urgent, call (201) 503-3118 and we will dispatch a technician.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot || ''}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off" />

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-name" className="text-sm font-semibold text-slate-700">Full Name</label>
                  <input
                    id="cf-name"
                    required
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-phone" className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <input
                    id="cf-phone"
                    required
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
                    className={inputClass} />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="cf-zip" className="text-sm font-semibold text-slate-700">Zip Code</label>
                  <input
                    id="cf-zip"
                    required
                    name="zipcode"
                    type="text"
                    inputMode="numeric"
                    placeholder="Zip Code"
                    autoComplete="postal-code"
                    value={formData.zipcode}
                    onChange={(e) => setFormData({ ...formData, zipcode: e.target.value.replace(/\D/g, '').slice(0, 5) })}
                    className={inputClass} />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="cf-message" className="text-sm font-semibold text-slate-700">What is the door doing?</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    placeholder="Describe your issue"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                    className={`${inputClass} resize-none`} />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-semibold text-red-600 sm:col-span-2">{formError}</p>
                )}

                <button
                  type="submit"
                  disabled={formLoading}
                  aria-label="Submit contact form"
                  className="flex items-center justify-center gap-2 rounded-lg bg-yellow-500 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-yellow-400 disabled:opacity-70 sm:col-span-2">
                  {formLoading ? 'Sending...' : (
                    <>
                      Contact Us <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <p className="mb-6 text-base leading-relaxed text-blue-100">
              Tell us what the door is doing and we will call you back to confirm a same-day arrival
              window. No obligation, and no hidden fees.
            </p>

            <div className="space-y-4">
              <a href="tel:+12015033118" className="flex items-center gap-3 text-slate-100 hover:text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Phone className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </span>
                <span className="text-lg font-bold" dir="ltr">(201) 503-3118</span>
              </a>
              <a href="mailto:info@prolinegaragedoorllc.com" className="flex items-center gap-3 text-slate-100 hover:text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Mail className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">info@prolinegaragedoorllc.com</span>
              </a>
              <div className="flex items-center gap-3 text-slate-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Clock className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">Open 24/7 for emergency calls</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}