import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SMS_BASE,
  type ServiceItem,
} from '../data/content'

interface EstimateSectionProps {
  selectedService: ServiceItem['id']
}

const SERVICE_LABELS: Record<ServiceItem['id'] | 'commercial', string> = {
  standard: 'Standard Cleaning',
  deep: 'Deep Cleaning',
  move: 'Move-In / Move-Out Cleaning',
  commercial: 'Commercial Cleaning',
}

export const EstimateSection: React.FC<EstimateSectionProps> = ({
  selectedService,
}) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [service, setService] = useState<ServiceItem['id'] | 'commercial'>(
    selectedService,
  )
  const [bedrooms, setBedrooms] = useState('3 Bedrooms')
  const [bathrooms, setBathrooms] = useState('2.5 Bathrooms')
  const [frequency, setFrequency] = useState('One-Time')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setService(selectedService)
  }, [selectedService])

  const smsBody = encodeURIComponent(
    `Hi Kamila! I'd like a free estimate from Premium Cleaning Services.\n` +
      `Name: ${name || 'Homeowner'}\n` +
      `Service: ${SERVICE_LABELS[service]}\n` +
      `Home: ${bedrooms}, ${bathrooms} (${frequency})\n` +
      `Area: ${city || 'Metro Atlanta, GA'}` +
      (notes ? `\nNotes: ${notes}` : ''),
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="estimate" className="py-16 sm:py-24 bg-ivory scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Direct Contact Card */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold/70" />
              <span className="font-brand text-xs tracking-[0.24em] uppercase text-gold-dark font-semibold">
                Free Estimates
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-espresso leading-tight">
              Ready for a{' '}
              <span className="italic font-medium text-gold-dark">
                Spotless Home?
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-espresso-muted leading-relaxed">
              Tell us a little about your home and we’ll get back to you quickly
              with a fair, no-obligation estimate — or call/text us directly for
              the fastest response.
            </p>

            {/* Champagne Gold Direct Contact Panel */}
            <div className="mt-7 rounded-3xl bg-gold text-white p-6 sm:p-7 shadow-gold">
              <p className="font-brand text-xs uppercase tracking-[0.22em] text-white/85">
                Fastest Way to Book
              </p>
              <a
                href={PHONE_HREF}
                className="mt-2 inline-flex items-center gap-3 font-display text-3xl sm:text-4xl font-semibold hover:opacity-90 transition"
              >
                <Phone className="w-6 h-6 shrink-0" />
                {PHONE_DISPLAY}
              </a>
              <p className="mt-2 text-sm text-white/90">
                Call or text for a free residential or commercial estimate.
              </p>

              <div className="mt-6 pt-5 border-t border-white/25 space-y-3 text-sm text-white/95">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Atlanta, Marietta &amp; Metro GA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Monday – Saturday · 8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-white"
                  >
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Free Estimate Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2rem] p-6 sm:p-9 border border-linen-dark/80 shadow-soft">
              {submitted ? (
                <div className="py-6 text-center max-w-md mx-auto">
                  <div className="w-14 h-14 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-espresso">
                    Estimate Details Ready!
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-espresso-muted leading-relaxed">
                    Thank you, <strong className="text-espresso">{name}</strong>!
                    For an instant response from Kamila, tap below to send your
                    pre-filled details directly by text message or call us now.
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`${SMS_BASE}?&body=${smsBody}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-white text-sm font-semibold shadow-gold transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send via Text Message
                    </a>
                    <a
                      href={PHONE_HREF}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-gold/40 text-espresso hover:bg-ivory text-sm font-semibold transition"
                    >
                      <Phone className="w-4 h-4 text-gold-dark" />
                      Call {PHONE_DISPLAY}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs font-medium text-espresso-soft underline underline-offset-4 hover:text-espresso"
                  >
                    Edit request details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-espresso">
                      Request Your Free Estimate
                    </h3>
                    <p className="text-xs sm:text-sm text-espresso-muted mt-1">
                      No obligation · Quick quote · Friendly local service
                    </p>
                  </div>

                  {/* Service Type Pill Selector */}
                  <div role="group" aria-labelledby="cleaning-type-label">
                    <p
                      id="cleaning-type-label"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-2"
                    >
                      Cleaning Type
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        Object.keys(SERVICE_LABELS) as Array<
                          keyof typeof SERVICE_LABELS
                        >
                      ).map((key) => {
                        const active = service === key
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setService(key)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                              active
                                ? 'bg-gold text-white border-gold shadow-sm'
                                : 'bg-ivory text-espresso border-linen-dark hover:border-gold/50'
                            }`}
                          >
                            {key === 'move'
                              ? 'Move-In / Out'
                              : key.charAt(0).toUpperCase() + key.slice(1)}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="est-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="est-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso placeholder:text-espresso-soft/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="est-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="est-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(404) 555-0192"
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso placeholder:text-espresso-soft/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="est-beds"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                      >
                        Bedrooms
                      </label>
                      <select
                        id="est-beds"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                      >
                        <option>1 Bedroom</option>
                        <option>2 Bedrooms</option>
                        <option>3 Bedrooms</option>
                        <option>4 Bedrooms</option>
                        <option>5+ Bedrooms</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="est-baths"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                      >
                        Bathrooms
                      </label>
                      <select
                        id="est-baths"
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                      >
                        <option>1 Bathroom</option>
                        <option>2 Bathrooms</option>
                        <option>2.5 Bathrooms</option>
                        <option>3+ Bathrooms</option>
                        <option>4+ Bathrooms</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="est-freq"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                      >
                        Frequency
                      </label>
                      <select
                        id="est-freq"
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                      >
                        <option>One-Time</option>
                        <option>Weekly</option>
                        <option>Bi-Weekly</option>
                        <option>Monthly</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="est-city"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                    >
                      City / Neighborhood (GA)
                    </label>
                    <input
                      id="est-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Marietta, Buckhead, Sandy Springs"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso placeholder:text-espresso-soft/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="est-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Inside oven, pet-friendly products, preferred day or last-minute timing..."
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-linen-dark text-sm text-espresso placeholder:text-espresso-soft/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-full bg-gold hover:bg-gold-dark text-white font-semibold text-sm sm:text-base tracking-wide shadow-gold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" />
                    Get My Free Estimate
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
