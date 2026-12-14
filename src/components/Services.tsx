import React from 'react'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { EXTRA_SERVICES, SERVICES, type ServiceItem } from '../data/content'

interface ServicesProps {
  onSelectService: (serviceId: ServiceItem['id']) => void
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="relative py-16 sm:py-24 bg-ivory scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 sm:w-12 bg-gold/60" />
            <span className="font-brand text-xs tracking-[0.26em] uppercase text-gold-dark font-semibold">
              Our Cleaning Services
            </span>
            <span className="h-px w-8 sm:w-12 bg-gold/60" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-espresso">
            Tailored Care for Every Home
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-espresso-muted leading-relaxed">
            Whether you need reliable weekly upkeep or a detailed top-to-bottom
            reset, every visit follows our meticulous room-by-room standard.
          </p>
        </div>

        {/* 3 Core Service Cards */}
        <div className="mt-12 sm:mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-3xl border border-linen-dark/70 overflow-hidden shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-linen">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/95 backdrop-blur-sm border border-gold/25 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                  {service.badge}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-espresso">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-espresso-muted leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-linen space-y-2.5 flex-1">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-espresso"
                    >
                      <span className="w-5 h-5 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#estimate"
                  onClick={() => onSelectService(service.id)}
                  className="mt-6 w-full py-3.5 px-5 rounded-full border border-gold/45 bg-ivory hover:bg-gold hover:text-white hover:border-gold text-espresso font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Request Estimate
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Extra & Specialty Add-Ons Bar */}
        <div className="mt-10 sm:mt-12 rounded-3xl bg-linen/70 border border-gold/20 px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-espresso">
                Need Extra Detailing or Commercial Care?
              </h3>
              <p className="text-xs sm:text-sm text-espresso-muted">
                Customize any appointment with specialty add-ons at fair,
                upfront rates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXTRA_SERVICES.map((extra) => (
              <span
                key={extra}
                className="px-3.5 py-1.5 rounded-full bg-white/90 border border-gold/25 text-xs font-medium text-espresso"
              >
                {extra}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
