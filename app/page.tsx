'use client'

import { useState, useEffect } from 'react'

const services = [
  {
    num: '01',
    name: 'Botox & Dysport',
    desc: 'Soften dynamic lines and prevent new ones — with results that look entirely natural.',
  },
  {
    num: '02',
    name: 'Dermal Fillers',
    desc: 'Restore volume, define contours, and refine your natural facial architecture.',
  },
  {
    num: '03',
    name: 'Sculptra & Radiesse',
    desc: "Stimulate your body's own collagen for gradual, long-lasting rejuvenation.",
  },
  {
    num: '04',
    name: 'Belkyra',
    desc: 'Permanently dissolve unwanted chin fullness with a clinically proven injectable.',
  },
  {
    num: '05',
    name: 'PRP Therapy',
    desc: "Harness your body's own growth factors to renew and revitalise skin from within.",
  },
  {
    num: '06',
    name: 'CO₂ Laser',
    desc: 'Advanced fractional resurfacing for texture, tone, and deep skin renewal.',
  },
]

const credentials = [
  'Registered Nurse (RN)',
  'Galderma Clinical Trainer, BC',
  '15+ Years in Aesthetic Medicine',
  'Based in Vancouver, BC',
]

const stats = [
  { val: '15+', label: 'Years Experience' },
  { val: 'RN', label: 'Registered Nurse' },
  { val: 'Galderma', label: 'Clinical Trainer, BC' },
  { val: '6', label: 'Signature Treatments' },
]

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-cream font-sans text-charcoal">

      {/* ── Navigation ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-cream/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between">
          <span className="font-display text-lg tracking-[0.2em] uppercase select-none">
            Sarah Vallée
          </span>

          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Results'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-[11px] tracking-[0.15em] uppercase text-muted hover:text-charcoal transition-colors"
              >
                {l}
              </a>
            ))}
            <a
              href="#book"
              className="text-[11px] tracking-[0.15em] uppercase bg-charcoal text-cream px-6 py-3 hover:bg-gold transition-colors duration-300"
            >
              Book Now
            </a>
          </nav>

          <button
            className="md:hidden p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M5 5l12 12M5 17L17 5" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-cream border-t border-border px-6 py-8 flex flex-col gap-5">
            {['Services', 'About', 'Results'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-wider uppercase text-charcoal"
              >
                {l}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-wider uppercase bg-charcoal text-cream px-6 py-4 text-center mt-2"
            >
              Book a Consultation
            </a>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-blush/20" />
        <div className="absolute right-0 top-0 w-[60%] h-full pointer-events-none">
          <div
            className="absolute right-[-5%] top-[5%] w-[560px] h-[560px] rounded-full"
            style={{ background: 'radial-gradient(circle, #EAD9CF 0%, transparent 65%)' }}
          />
          <div
            className="absolute right-[18%] bottom-[12%] w-[260px] h-[260px] rounded-full"
            style={{ background: 'radial-gradient(circle, #D4B89640 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
          <div className="max-w-2xl">
            <p
              className="text-[11px] tracking-[0.25em] uppercase text-gold mb-10 animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              Medical Aesthetics · Vancouver, BC
            </p>
            <h1
              className="font-display leading-[0.88] text-charcoal animate-fade-up"
              style={{
                fontSize: 'clamp(52px, 8vw, 108px)',
                animationDelay: '0.25s',
              }}
            >
              The Art<br />
              of <em>Natural</em><br />
              Beauty.
            </h1>
            <div
              className="w-12 h-px bg-gold my-8 animate-fade-up"
              style={{ animationDelay: '0.4s' }}
            />
            <p
              className="text-base text-muted font-light leading-relaxed max-w-md animate-fade-up"
              style={{ animationDelay: '0.5s' }}
            >
              RN Sarah Vallée brings 15 years of clinical precision and artistic mastery to
              Vancouver's most discerning clients.
            </p>
            <div
              className="flex flex-wrap gap-4 mt-10 animate-fade-up"
              style={{ animationDelay: '0.65s' }}
            >
              <a
                href="#book"
                className="text-[11px] tracking-[0.2em] uppercase bg-charcoal text-cream px-8 py-4 hover:bg-gold transition-colors duration-300"
              >
                Book a Consultation
              </a>
              <a
                href="#services"
                className="text-[11px] tracking-[0.2em] uppercase border border-border text-charcoal px-8 py-4 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>

        <p
          className="absolute right-6 bottom-12 hidden xl:block text-[10px] tracking-[0.3em] text-muted uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Vancouver · British Columbia
        </p>
      </section>

      {/* ── Stats bar ── */}
      <div className="border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {stats.map((s, i) => (
              <div key={i} className="py-8 px-6 text-center">
                <p className="font-display text-3xl lg:text-4xl text-charcoal">{s.val}</p>
                <p className="text-[10px] tracking-[0.15em] uppercase text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Services ── */}
      <section id="services" className="py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold mb-4">What We Offer</p>
            <h2 className="font-display text-5xl lg:text-7xl text-charcoal leading-tight">
              Signature<br />Treatments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s) => (
              <div
                key={s.num}
                className="bg-cream group hover:bg-blush/20 transition-colors duration-300 p-8 lg:p-10 cursor-pointer"
              >
                <p className="font-display text-6xl text-border group-hover:text-gold/30 transition-colors duration-300 mb-6 select-none">
                  {s.num}
                </p>
                <h3 className="font-display text-2xl lg:text-3xl text-charcoal mb-3">{s.name}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                <div className="mt-6 h-px bg-border w-8 group-hover:w-16 group-hover:bg-gold transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy quote ── */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <p className="font-display text-3xl md:text-5xl lg:text-6xl text-cream leading-[1.3] italic">
            "My philosophy is simple — enhance what is naturally beautiful."
          </p>
          <p className="mt-8 text-[11px] tracking-[0.25em] uppercase text-gold">
            — Sarah Vallée, RN
          </p>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Image placeholder */}
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-b from-blush to-cream relative overflow-hidden">
                <div className="absolute inset-0 flex items-end p-8">
                  <div className="bg-cream/90 backdrop-blur-sm p-6 w-full">
                    <p className="font-display text-2xl text-charcoal">Sarah Vallée</p>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-gold mt-1">
                      RN · Galderma Clinical Trainer
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -z-10 inset-0 translate-x-3 translate-y-3 border border-gold/25" />
            </div>

            {/* Text */}
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold mb-6">Meet Sarah</p>
              <h2 className="font-display text-4xl lg:text-5xl text-charcoal leading-tight mb-8">
                Precision. Artistry.<br />Natural Results.
              </h2>
              <p className="text-base text-muted font-light leading-relaxed mb-5">
                With over 15 years in aesthetic medicine and a background as a Registered Nurse,
                Sarah Vallée is one of Vancouver's most trusted injectors — combining clinical rigour
                with an artist's refined eye.
              </p>
              <p className="text-base text-muted font-light leading-relaxed mb-10">
                As a Galderma clinical trainer for British Columbia, she stays at the forefront of
                the industry, bringing the very latest techniques to every consultation and treatment.
              </p>

              <div className="space-y-3 mb-10">
                {credentials.map((c) => (
                  <div key={c} className="flex items-center gap-3">
                    <span className="w-5 h-px bg-gold flex-shrink-0" />
                    <span className="text-sm text-charcoal">{c}</span>
                  </div>
                ))}
              </div>

              <a
                href="#book"
                className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-gold border-b border-gold pb-1 hover:gap-5 transition-all duration-300"
              >
                Book a Consultation
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="results" className="py-24 lg:py-32 bg-blush/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-14">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold mb-4">Gallery</p>
            <h2 className="font-display text-5xl lg:text-7xl text-charcoal leading-tight">
              Natural Results,<br />Real Confidence.
            </h2>
            <p className="mt-4 text-xs text-muted">Individual results may vary.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            <div className="aspect-[3/4] bg-gradient-to-br from-blush to-rose/40" />
            <div className="aspect-square bg-gradient-to-b from-gold/20 to-blush/50 self-end" />
            <div className="aspect-[3/4] bg-gradient-to-tr from-blush/60 to-gold/20" />
            <div className="aspect-square bg-gradient-to-bl from-rose/25 to-blush" />
            <div className="col-span-2 md:col-span-1 aspect-square bg-gradient-to-br from-blush to-gold/20" />
            <div className="hidden md:block aspect-[3/4] bg-gradient-to-b from-gold/15 to-blush/70" />
            <div className="hidden md:block aspect-square bg-gradient-to-tr from-blush/60 to-rose/25" />
            <div className="hidden md:block aspect-[3/4] bg-gradient-to-bl from-rose/30 to-blush/40" />
          </div>

          <div className="mt-10 text-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center text-[11px] tracking-[0.2em] uppercase border border-charcoal text-charcoal px-10 py-4 hover:bg-charcoal hover:text-cream transition-colors duration-300"
            >
              View Full Gallery
            </a>
          </div>
        </div>
      </section>

      {/* ── Booking CTA ── */}
      <section id="book" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-charcoal p-10 md:p-16 lg:p-20 relative overflow-hidden">
            <div
              className="absolute -right-10 -top-10 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(234,217,207,0.07) 0%, transparent 70%)' }}
            />
            <div className="relative max-w-xl">
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold mb-6">
                Ready to Begin?
              </p>
              <h2 className="font-display text-4xl lg:text-6xl text-cream leading-tight mb-6">
                Begin Your<br />Transformation
              </h2>
              <p className="text-sm text-cream/60 font-light leading-relaxed mb-10">
                Book a private consultation with Sarah. Together, you'll explore your goals and
                design a personalised treatment plan built entirely around your natural beauty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:info@sarahvallee.com"
                  className="text-[11px] tracking-[0.2em] uppercase bg-gold text-cream px-8 py-4 hover:bg-gold-light transition-colors duration-300 text-center"
                >
                  Book a Consultation
                </a>
                <a
                  href="tel:+16045628595"
                  className="text-[11px] tracking-[0.2em] uppercase border border-cream/25 text-cream px-8 py-4 hover:border-gold hover:text-gold transition-colors duration-300 text-center"
                >
                  (604) 562-8595
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <p className="font-display text-xl tracking-[0.15em] uppercase mb-3">Sarah Vallée</p>
              <p className="text-sm text-muted font-light leading-relaxed">
                Medical Aesthetics & Injectables<br />
                Vancouver, British Columbia
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal mb-4">Navigation</p>
              <div className="space-y-2">
                {['Services', 'About', 'Results', 'Book'].map((l) => (
                  <a
                    key={l}
                    href={`#${l.toLowerCase()}`}
                    className="block text-sm text-muted hover:text-charcoal transition-colors"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal mb-4">Contact</p>
              <div className="space-y-1.5 text-sm text-muted font-light">
                <p>1625 Hornby St #102</p>
                <p>Vancouver, BC V6Z 2M2</p>
                <a
                  href="tel:+16045628595"
                  className="block mt-2 hover:text-charcoal transition-colors"
                >
                  (604) 562-8595
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between gap-2">
            <p className="text-[11px] text-muted">
              © 2025 Sarah Vallée Injectables. All rights reserved.
            </p>
            <p className="text-[11px] text-muted">
              Site by <span className="text-gold">Nick Turner Digital</span>
            </p>
          </div>
        </div>
      </footer>

    </div>
  )
}
