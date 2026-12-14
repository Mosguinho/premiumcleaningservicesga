import React from 'react'
import { Instagram, MapPin, Star } from 'lucide-react'
import { CircularSeal } from './BrandLogo'
import { INSTAGRAM_URL, REVIEWS, SERVICE_AREAS } from '../data/content'

export const ReviewsSection: React.FC = () => {
  return (
    <>
      {/* Customer Reviews styled directly after their official Instagram review cards */}
      <section
        id="reviews"
        className="relative py-16 sm:py-24 bg-ivory overflow-hidden scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Official Brand Header Echo: — CUSTOMER REVIEWS — */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <span className="h-px w-10 sm:w-20 bg-gold/70" />
              <h2 className="font-brand text-xl sm:text-3xl tracking-[0.2em] uppercase text-espresso font-medium">
                Customer Reviews
              </h2>
              <span className="h-px w-10 sm:w-20 bg-gold/70" />
            </div>
            <p className="mt-3 text-sm sm:text-base text-espresso-muted">
              Real feedback from Atlanta &amp; Marietta homeowners who trust
              Kamila and her team.
            </p>
          </div>

          {/* Branded Review Cards Grid */}
          <div className="mt-12 sm:mt-16 grid md:grid-cols-2 gap-8 lg:gap-10">
            {REVIEWS.map((review, idx) => (
              <article
                key={review.initials}
                className="relative bg-linen/75 rounded-[2rem] p-6 sm:p-8 pt-14 sm:pt-16 border border-gold/25 overflow-hidden shadow-card flex flex-col"
              >
                {/* Thin decorative arcs echoing their official review post template */}
                <div className="brand-arc absolute -left-16 bottom-6 w-40 h-40 opacity-70" />
                <div className="brand-arc absolute -right-16 top-8 w-44 h-44 opacity-70" />

                {/* Inner Ivory Card */}
                <div className="relative flex-1 flex flex-col justify-between bg-ivory rounded-3xl px-6 pt-12 pb-7 sm:px-8 sm:pt-14 sm:pb-8 shadow-sm border border-white">
                  {/* Overlapping Official Inverted White-and-Gold Circular Seal */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full shadow-card bg-white p-0.5">
                    <CircularSeal
                      className="w-20 h-20"
                      variant="inverted"
                      idPrefix={`rev-seal-${idx}`}
                    />
                  </div>

                  <div className="text-center">
                    <p className="font-display text-2xl sm:text-[1.75rem] tracking-[0.14em] text-espresso font-medium">
                      {review.initials}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-gold-deep font-medium mt-0.5">
                      {review.tag}
                    </p>
                  </div>

                  <p className="mt-4 font-display text-lg sm:text-[1.22rem] text-espresso leading-relaxed text-center">
                    “{review.quote}”
                  </p>

                  {/* 5 Crisp Gold Stars */}
                  <div
                    className="mt-5 flex items-center justify-center gap-1.5"
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[#B89B3E] text-[#B89B3E]"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-gold-dark transition-colors"
            >
              <Instagram className="w-4 h-4 text-gold-dark" />
              See more transformations on @premiumcleaningservicesga
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas Strip */}
      <section
        id="areas"
        className="py-14 sm:py-16 bg-linen/80 border-y border-gold/20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-brand uppercase tracking-[0.22em] text-gold-deep font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                Where We Clean
              </div>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-espresso">
                Proudly Serving Atlanta &amp; Metro GA
              </h2>
              <p className="mt-2 text-sm text-espresso-muted">
                Serving Georgia homeowners since 2018. Not sure if you’re in our
                route? Give us a quick call or text.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-2xl lg:justify-end">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory border border-gold/30 text-sm font-medium text-espresso shadow-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {area}, GA
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
