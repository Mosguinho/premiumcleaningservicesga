import React, { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { HorizontalLogo } from './BrandLogo'
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Standard', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Areas', href: '#areas' },
]

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-ivory/95 backdrop-blur-md border-b border-gold/20 shadow-sm'
          : 'bg-ivory/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] sm:h-20 flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Premium Cleaning Services Home"
            onClick={() => setMobileOpen(false)}
          >
            <HorizontalLogo tone="dark" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-espresso-muted hover:text-gold-dark transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-gold-dark transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center">
                <Phone className="w-3.5 h-3.5" />
              </span>
              {PHONE_DISPLAY}
            </a>
            <a
              href="#estimate"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gold hover:bg-gold-dark text-white text-sm font-semibold tracking-wide shadow-gold transition-all"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile Right Actions */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={PHONE_HREF}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className="w-10 h-10 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center active:scale-95 transition"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-full border border-gold/30 text-espresso flex items-center justify-center active:scale-95 transition"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-ivory border-t border-gold/15 px-5 pt-4 pb-6 shadow-soft">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-espresso border-b border-linen hover:text-gold-dark transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href="#estimate"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-full bg-gold text-white text-center text-sm font-semibold tracking-wide shadow-gold"
            >
              Request Free Estimate
            </a>
            <a
              href={PHONE_HREF}
              className="w-full py-3 rounded-full border border-gold/40 bg-white text-espresso text-center text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-gold-dark" />
              Call or Text {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
