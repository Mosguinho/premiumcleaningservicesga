import React from 'react'
import { Instagram, MapPin, Phone } from 'lucide-react'
import { HorizontalLogo } from './BrandLogo'
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data/content'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-espresso text-ivory pb-24 md:pb-12 pt-14 border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <HorizontalLogo tone="light" />
            <p className="mt-4 font-display italic text-xl text-gold-light">
              “The place you love, always clean!”
            </p>
            <p className="mt-2.5 text-sm text-white/70 max-w-sm leading-relaxed">
              Premium residential cleaning serving Atlanta, Marietta, and Metro
              Georgia since 2018. Standard, Deep, and Move-In/Move-Out care.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-brand text-xs uppercase tracking-[0.22em] text-gold-light font-semibold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#services" className="hover:text-gold-light transition">
                  Cleaning Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold-light transition">
                  Our Story &amp; Standard
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-gold-light transition">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#areas" className="hover:text-gold-light transition">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#estimate" className="hover:text-gold-light transition">
                  Free Estimate
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-brand text-xs uppercase tracking-[0.22em] text-gold-light font-semibold">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 hover:text-gold-light transition font-medium"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                Atlanta &amp; Metro Area, Georgia
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-gold-light transition"
                >
                  <Instagram className="w-4 h-4 text-gold" />
                  @premiumcleaningservicesga
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/70 hover:text-gold-light transition underline underline-offset-4"
                >
                  Facebook · Premium Cleaning Services
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} Premium Cleaning Services · Atlanta, GA.
            All rights reserved.
          </p>
          <p>Serving Georgia Since 2018</p>
        </div>
      </div>

      {/* Dedicated Mobile Sticky Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-gold/25 px-4 py-3 shadow-[0_-8px_24px_rgba(42,37,32,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={PHONE_HREF}
            className="py-3 px-3 rounded-full border border-gold/45 bg-white text-espresso text-xs font-semibold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <Phone className="w-3.5 h-3.5 text-gold-dark" />
            Call Now
          </a>
          <a
            href="#estimate"
            className="py-3 px-3 rounded-full bg-gold text-white text-xs font-semibold text-center shadow-gold active:scale-95 transition"
          >
            Free Estimate
          </a>
        </div>
      </div>
    </footer>
  )
}
