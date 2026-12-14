import React from 'react'
import { Award, CalendarCheck, HeartHandshake, ShieldCheck } from 'lucide-react'
import { CircularSeal } from './BrandLogo'

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Uniformed, Standardized Team',
    text: 'Every cleaner arrives on time, professionally dressed, and trained to deliver consistent quality.',
  },
  {
    icon: Award,
    title: 'Attention to Every Detail',
    text: 'From gleaming faucets and oven glass to crisp baseboards and spotless tile grout.',
  },
  {
    icon: HeartHandshake,
    title: 'Fair & Transparent Pricing',
    text: 'Honest, no-surprise free estimates with clear scope before we ever begin.',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Scheduling',
    text: 'Recurring maintenance or last-minute residential bookings across Metro Atlanta.',
  },
]

const STEPS = [
  {
    num: '01',
    title: 'Request Your Free Estimate',
    desc: 'Call, text (404) 481-0538, or send your home details below in under 60 seconds.',
  },
  {
    num: '02',
    title: 'Receive a Fair Custom Quote',
    desc: 'Kamila reviews your needs and confirms a transparent price and convenient time.',
  },
  {
    num: '03',
    title: 'Come Home to Spotless',
    desc: 'Relax while our uniformed team restores calm and sparkle to every room.',
  },
]

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 bg-linen overflow-hidden scroll-mt-20"
    >
      {/* Subtle Decorative Hairline Arcs (inspired by IG brand templates) */}
      <div className="brand-arc absolute -top-28 right-[-120px] w-[360px] h-[360px]" />
      <div className="brand-arc absolute -bottom-32 left-[-140px] w-[380px] h-[380px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Craft Image + Official Gold Seal */}
          <div className="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none w-full">
            <div className="relative rounded-[2rem] overflow-hidden shadow-soft border-4 border-ivory bg-ivory">
              <img
                src="/images/about-craft.jpg"
                alt="Freshly folded ivory towels, botanical cleaning spray, and taupe linen apron"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>

            {/* Official Circular Gold Emblem Badge */}
            <div className="absolute -bottom-5 -right-3 sm:-bottom-6 sm:-right-6 bg-ivory p-2 rounded-full shadow-soft">
              <CircularSeal
                className="w-24 h-24 sm:w-28 sm:h-28"
                variant="gold"
                idPrefix="about-seal"
              />
            </div>
          </div>

          {/* Right Brand Story & Standard */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold-dark/60" />
              <span className="font-brand text-xs tracking-[0.24em] uppercase text-gold-deep font-semibold">
                Our Story &amp; Standard
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-espresso leading-tight">
              “We Take Care of Your House Like Ours.”
            </h2>

            <p className="mt-4 text-sm sm:text-base text-espresso-muted leading-relaxed">
              Founded in 2018 by <strong className="text-espresso font-semibold">Kamila Borges</strong>{' '}
              (originally known as <em>Kamila’s Cleaning</em>),{' '}
              <strong className="text-espresso font-semibold">Premium Cleaning Services</strong>{' '}
              was built on a simple promise: treat every home with pride, warmth,
              and uncompromising attention to detail.
            </p>

            <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
              Today, our proud, standardized team serves homeowners across
              Atlanta, Marietta, and surrounding communities — turning hectic
              weeks and tough move-outs into peaceful, sparkling spaces.
            </p>

            {/* 4 Pillars Grid */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="bg-ivory/95 rounded-2xl p-5 border border-gold/20 shadow-card"
                  >
                    <div className="w-9 h-9 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-espresso-muted leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Simple 3-Step Booking Bar */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-gold/25">
          <div className="text-center mb-8 sm:mb-10">
            <span className="font-brand text-xs tracking-[0.24em] uppercase text-gold-deep font-semibold">
              How It Works
            </span>
            <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-semibold text-espresso">
              Spotless in Three Simple Steps
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-ivory rounded-2xl p-6 border border-gold/20 shadow-card flex flex-col"
              >
                <span className="font-brand text-2xl font-medium text-gold tracking-widest">
                  {step.num}
                </span>
                <h4 className="mt-2 font-display text-2xl font-semibold text-espresso">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
