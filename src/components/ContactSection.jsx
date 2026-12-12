import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (cleanPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    }
    if (!form.checkOut) {
      nextErrors.checkOut = 'Please select a check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after check-in date.';
    }
    if (!form.guests || Number(form.guests) < 1) {
      nextErrors.guests = 'Please specify the number of guests.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedMessage) {
      setSubmittedMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const inquiryText = [
      `Hello ${siteConfig.brand.shortName}, I would like to inquire about stay availability:`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(inquiryText);
    window.open(getWhatsAppUrl(inquiryText), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
            Contact &amp; Inquiries
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            Plan Your Stay With Us
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            Reach out directly on WhatsApp or send your stay dates below to check
            availability and rates.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact Info + Map (kept at opacity-100 so crawlers always see the phone number) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-timber-900">
                Get in Touch
              </h3>
              <p className="mt-2 text-sm text-timber-800/75">
                We are happy to assist with stay availability, directions, and
                any questions.
              </p>

              <div className="mt-6 space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peach-100 text-timber-800">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-timber-600">
                      Phone
                    </p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-0.5 block break-all text-base font-semibold text-timber-900 hover:text-peach-500 sm:break-normal"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peach-100 text-timber-800">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-timber-600">
                      Address
                    </p>
                    <p className="mt-0.5 break-words text-sm font-medium leading-relaxed text-timber-900">
                      {siteConfig.contact.addressLine1}
                      <br />
                      {siteConfig.contact.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-timber-800 px-6 py-3.5 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-timber-700"
                >
                  <MessageCircle className="h-5 w-5 text-peach-200" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Google Maps */}
            <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-card">
              {siteConfig.contact.googleMapsEmbedUrl ? (
                <div className="flex flex-1 flex-col">
                  <iframe
                    title={`${siteConfig.brand.shortName} Location`}
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    className="h-64 w-full flex-1 border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream-200 bg-cream-50/70 px-4 py-3 sm:px-5">
                    <span className="text-xs font-medium text-timber-800">
                      {siteConfig.contact.addressLine1},{' '}
                      {siteConfig.contact.addressLine2}
                    </span>
                    <a
                      href={siteConfig.contact.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-timber-900 underline hover:text-peach-500"
                    >
                      <span>Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex h-56 flex-col items-center justify-center bg-gradient-to-br from-peach-100/70 via-cream-50 to-cream-100 p-6 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slateRoof-700 text-cream-50 shadow-sm">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-display text-lg font-bold tracking-tight text-timber-900">
                    Google Maps Location
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-timber-700">
                    {siteConfig.contact.addressLine1},{' '}
                    {siteConfig.contact.addressLine2}
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-timber-800/25 bg-white px-4 py-2 text-xs font-semibold text-timber-900 transition-colors hover:bg-timber-800 hover:text-cream-50"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:p-8"
            >
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-timber-900">
                Stay Inquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-timber-800/75">
                Fill in your stay details and send your inquiry straight to our
                WhatsApp desk.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Full Name *
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Arun Kumar"
                    className={`mt-1.5 w-full rounded-xl border bg-cream-50/70 px-4 py-3 text-sm text-timber-900 placeholder:text-timber-700/40 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-cream-300 focus:border-timber-700 focus:ring-peach-100'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="guest-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="e.g. +919187336744"
                    className={`mt-1.5 w-full rounded-xl border bg-cream-50/70 px-4 py-3 text-sm text-timber-900 placeholder:text-timber-700/40 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-cream-300 focus:border-timber-700 focus:ring-peach-100'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Check-in Date */}
                <div>
                  <label
                    htmlFor="check-in"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Check-in Date *
                  </label>
                  <input
                    id="check-in"
                    type="date"
                    min={todayStr}
                    value={form.checkIn}
                    onChange={handleChange('checkIn')}
                    className={`mt-1.5 w-full min-w-0 rounded-xl border bg-cream-50/70 px-4 py-3 text-sm text-timber-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.checkIn
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-cream-300 focus:border-timber-700 focus:ring-peach-100'
                    }`}
                  />
                  {errors.checkIn && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.checkIn}
                    </p>
                  )}
                </div>

                {/* Check-out Date */}
                <div>
                  <label
                    htmlFor="check-out"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Check-out Date *
                  </label>
                  <input
                    id="check-out"
                    type="date"
                    min={form.checkIn || todayStr}
                    value={form.checkOut}
                    onChange={handleChange('checkOut')}
                    className={`mt-1.5 w-full min-w-0 rounded-xl border bg-cream-50/70 px-4 py-3 text-sm text-timber-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.checkOut
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-cream-300 focus:border-timber-700 focus:ring-peach-100'
                    }`}
                  />
                  {errors.checkOut && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.checkOut}
                    </p>
                  )}
                </div>

                {/* Number of Guests */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="guest-count"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Number of Guests *
                  </label>
                  <input
                    id="guest-count"
                    type="number"
                    min="1"
                    max="20"
                    value={form.guests}
                    onChange={handleChange('guests')}
                    className={`mt-1.5 w-full rounded-xl border bg-cream-50/70 px-4 py-3 text-sm text-timber-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.guests
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-cream-300 focus:border-timber-700 focus:ring-peach-100'
                    }`}
                  />
                  {errors.guests && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.guests}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="guest-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-timber-800"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="guest-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share your stay preferences or any questions..."
                    className="mt-1.5 w-full rounded-xl border border-cream-300 bg-cream-50/70 px-4 py-3 text-sm text-timber-900 placeholder:text-timber-700/40 focus:border-timber-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100"
                  />
                </div>
              </div>

              {submittedMessage && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-peach-300 bg-peach-100/60 p-4 text-sm text-timber-900"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-timber-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      Your stay inquiry is ready!
                    </p>
                    <p className="mt-0.5 text-xs text-timber-800/80">
                      If WhatsApp did not open automatically,{' '}
                      <a
                        href={getWhatsAppUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline hover:text-timber-700"
                      >
                        click here to send your inquiry on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-timber-800 px-7 py-3.5 text-base font-semibold text-cream-50 shadow-sm transition-all duration-200 hover:bg-timber-700 active:scale-[0.99]"
                >
                  <Send className="h-4 w-4 text-peach-200" aria-hidden="true" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
