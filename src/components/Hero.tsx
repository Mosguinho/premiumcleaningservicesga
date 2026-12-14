import React from 'react'
import { ArrowRight, CheckCircle2, MapPin, Phone, Sparkles, Star } from 'lucide-react'
import { CircularSeal } from './BrandLogo'
import { BubbleDivider } from './BubbleDivider'
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative pt-[72px] sm:pt-20 overflow-hidden bg-linen"
    >
      {/* Full-bleed Sunlit Luxury Home Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-home.jpg"
          alt="Sunlit spotless luxury residential interior in Atlanta, Georgia"
          className="w-full h-full object-cover object-center sm:object-right"
        />
        {/* Soft warm editorial gradient ensuring razor-sharp typography while keeping the sunlit home visible */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(253,249,246,0.92) 0%, rgba(253,249,246,0.88) 54%, rgba(253,249,246,0.72) 82%, rgba(253,249,246,0.35) 100%)',
          }}
        />
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(253,249,246,0.95) 0%, rgba(253,249,246,0.90) 42%, rgba(253,249,246,0.58) 64%, rgba(253,249,246,0.12) 100%)',
          }}
        />
      </div>

      {/* Subtle Decorative Brand Hairline Arc */}
      <div className="hidden lg:block brand-arc absolute -top-24 -left-24 w-[420px] h-[420px] opacity-60" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            {/* Location + Heritage Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-gold/35 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5 text-gold-dark shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                Atlanta & Metro GA · Serving Since 2018
              </span>
            </div>

            {/* Official Slogan Headline */}
            <h1 className="font-display text-[2.65rem] leading-[1.06] sm:text-6xl lg:text-[4.15rem] font-semibold text-espresso tracking-tight">
              The Place You Love,{' '}
              <span className="italic font-semibold text-gold-deep">
                Always Clean.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-espresso/90 leading-relaxed max-w-xl">
              Boutique residential cleaning across Atlanta &amp; Marietta. From
              recurring standard upkeep to intensive deep and move-in/move-out
              cleaning — cared for by our uniformed, detail-obsessed team.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#estimate"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gold hover:bg-gold-dark text-white font-semibold text-sm sm:text-base tracking-wide shadow-gold transition-all active:scale-[0.98]"
              >
                Get Your Free Estimate
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white hover:bg-ivory border border-gold/40 text-espresso font-semibold text-sm sm:text-base transition-all shadow-card active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-gold-dark" />
                {PHONE_DISPLAY}
              </a>
            </div>

            {/* Trust Micro-Badges */}
            <div className="mt-8 pt-6 border-t border-gold/30 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm font-medium text-espresso">
              <div className="inline-flex items-center gap-1.5">
                <div className="flex items-center text-gold-dark">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <span>5.0 Local Rating</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold-deep shrink-0" />
                <span>Uniformed Team</span>
              </div>
              <div className="inline-flex items-center gap-1.5 col-span-2 sm:col-span-1">
                <MapPin className="w-4 h-4 text-gold-deep shrink-0" />
                <span>Standard · Deep · Move-In/Out</span>
              </div>
            </div>
          </div>

          {/* Right Side Official Circular Seal Floating Accent (Desktop) */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end pb-4">
            <div className="relative bg-ivory/95 backdrop-blur-md border border-gold/30 rounded-3xl p-5 shadow-soft flex items-center gap-4 max-w-xs">
              <CircularSeal
                className="w-20 h-20 shrink-0 drop-shadow-sm"
                variant="gold"
                idPrefix="hero-seal"
              />
              <div>
                <p className="font-brand text-xs uppercase tracking-[0.18em] text-gold-deep font-semibold">
                  Est. 2018 · GA
                </p>
                <p className="mt-1 text-sm font-semibold text-espresso leading-snug">
                  “We take care of your house like ours.”
                </p>
                <p className="mt-1 text-xs font-medium text-espresso-muted">
                  — Kamila Borges, Founder
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Soap-Bubble Transition from Hero into the Page Body */}
      <BubbleDivider
        fill="#FDF9F6"
        secondaryFill="rgba(253, 249, 246, 0.58)"
        className="-mt-14 sm:-mt-20 lg:-mt-24 z-20"
      />
    </section>
  )
}
