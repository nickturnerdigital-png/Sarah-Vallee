import { useEffect, useState } from 'react'

const navItems: ReadonlyArray<readonly [string, string]> = [
  ['About', '#about'],
  ['Treatments', '#treatments'],
  ['Approach', '#approach'],
  ['Focus', '#focus'],
  ['Visit', '#visit'],
]

const treatments = [
  {
    n: '01',
    name: 'Botox & Dysport',
    desc: 'Smooth fine lines and soften expression with precise neuromodulator placement that keeps you looking rested — never frozen.',
  },
  {
    n: '02',
    name: 'Dermal Filler',
    desc: 'Restore volume and definition to lips, cheeks and contours with artful, balanced placement.',
  },
  {
    n: '03',
    name: 'Sculptra & Radiesse',
    desc: 'Collagen-stimulating treatments that gradually rebuild firmness and structure for a naturally youthful foundation.',
  },
  {
    n: '04',
    name: 'Belkyra',
    desc: 'Permanently dissolve stubborn fat beneath the chin to refine and define the jawline.',
  },
  {
    n: '05',
    name: 'PRP Therapy',
    desc: 'Platelet-rich plasma that rejuvenates the skin from within and restores a healthy, luminous glow.',
  },
  {
    n: '06',
    name: 'CO₂ Laser Resurfacing',
    desc: 'Advanced fractional resurfacing that smooths texture, tone and the visible signs of ageing.',
  },
]

const pillars = [
  {
    n: 'I',
    title: 'Listen first',
    desc: 'Every plan begins with your goals and an honest conversation — never a hard sell.',
  },
  {
    n: 'II',
    title: 'Refined, never overdone',
    desc: 'The aim is always a refreshed version of you: balanced, natural, and quietly undetectable.',
  },
  {
    n: 'III',
    title: 'Clinically led',
    desc: 'Grounded in the latest evidence and the highest standards of safety and care.',
  },
]

const focusAreas = [
  { area: 'Forehead & Brow', hint: 'Softened lines and a lifted, open brow.' },
  { area: 'Under-Eye', hint: 'Brightened, smoothed and well-rested.' },
  { area: 'Lips', hint: 'Subtle volume and definition, kept in balance.' },
  { area: 'Cheeks & Contour', hint: 'Restored structure and a gentle lift.' },
  { area: 'Jawline & Chin', hint: 'Sculpted definition and a clean profile.' },
  { area: 'Skin Quality', hint: 'Smoother texture, even tone, a healthy glow.' },
]

const testimonials = [
  {
    quote:
      'Sarah’s professionalism and care set her apart. She considers your goals so carefully, and I always leave looking refreshed — never overdone.',
    name: 'Jessica M.',
  },
  {
    quote:
      'She truly delivered on the natural-looking promise. My lips looked fuller and softer, never artificial.',
    name: 'Megan R.',
  },
  {
    quote:
      'Every visit, I know I’m in genuinely good hands. The most thoughtful injector I’ve found in the city.',
    name: 'Catherine L.',
  },
]

function Sparkle() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5c1.6 5.6 4.4 8.4 10 10-5.6 1.6-8.4 4.4-10 10-1.6-5.6-4.4-8.4-10-10 5.6-1.6 8.4-4.4 10-10z" />
    </svg>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header
        className={`nav${scrolled ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}
      >
        <div className="wrap nav__inner">
          <a href="#top" className="brand" onClick={close}>
            <span className="brand__name">Sarah Vallee</span>
            <span className="brand__sub">Injectables</span>
          </a>
          <nav className="nav__links">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={close}>
                {label}
              </a>
            ))}
            <a href="#visit" className="btn btn--solid nav__cta" onClick={close}>
              Book a Consultation
            </a>
          </nav>
          <button
            className="nav__toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__bg" aria-hidden="true">
            <span className="hero__glow" />
            <svg className="hero__ring" viewBox="0 0 600 600">
              <circle cx="300" cy="300" r="240" />
              <circle cx="300" cy="300" r="178" />
            </svg>
          </div>
          <div className="wrap hero__inner">
            <span className="eyebrow eyebrow--light">
              <Sparkle /> Vancouver · Medical Aesthetics
            </span>
            <h1>
              Injectable artistry that <em>still looks like you.</em>
            </h1>
            <p className="hero__sub">
              Sarah Vallee is a Registered Nurse injector and Galderma clinical
              trainer with fifteen years devoted to Botox, dermal filler and
              advanced aesthetics — in the heart of downtown Vancouver.
            </p>
            <div className="hero__actions">
              <a href="#visit" className="btn btn--solid">
                Book a Consultation
              </a>
              <a href="#treatments" className="btn btn--ghost">
                Explore Treatments
              </a>
            </div>
            <div className="hero__tags">
              <span>Botox</span>
              <span>Dysport</span>
              <span>Dermal Filler</span>
              <span>Sculptra</span>
              <span>PRP</span>
              <span>CO₂ Laser</span>
            </div>
          </div>
        </section>

        <section className="trust">
          <div className="wrap trust__grid">
            <div className="trust__item reveal">
              <strong>15+ Years</strong>
              <span>in medical aesthetics</span>
            </div>
            <div className="trust__item reveal">
              <strong>Galderma</strong>
              <span>Clinical Trainer for B.C.</span>
            </div>
            <div className="trust__item reveal">
              <strong>Registered</strong>
              <span>Nurse Injector</span>
            </div>
          </div>
        </section>

        <section id="about" className="section section--ivory">
          <div className="wrap about">
            <div className="about__visual reveal">
              <div className="portrait">
                <span className="portrait__label">RN Injector</span>
                <span className="monogram">SV</span>
                <span className="portrait__name">Sarah Vallee</span>
              </div>
              <div className="portrait__frame" aria-hidden="true" />
              <div className="badge">
                <strong>15</strong>
                <span>years of artistry</span>
              </div>
            </div>
            <div className="about__text reveal">
              <span className="eyebrow">
                <Sparkle /> Meet Sarah
              </span>
              <h2>A practitioner’s eye, an artist’s hand.</h2>
              <p>
                For fifteen years, Sarah Vallee has devoted her practice to a
                single belief — that the finest aesthetic work is the kind no
                one can quite name. As a Registered Nurse injector and Galderma
                clinical trainer for British Columbia, she pairs clinical
                precision with genuine artistry.
              </p>
              <p>
                Sarah approaches every face holistically. She listens first,
                studies your features and natural expression, then tailors a
                plan that refreshes and balances — never alters. The result is
                quietly confident: you, on your very best day.
              </p>
              <ul className="creds">
                <li>Registered Nurse Injector</li>
                <li>Galderma Clinical Trainer — B.C.</li>
                <li>15 Years in Medical Aesthetics</li>
                <li>Holistic Face-Balancing Approach</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="treatments" className="section">
          <div className="wrap">
            <div className="shead reveal">
              <span className="eyebrow">
                <Sparkle /> Treatments
              </span>
              <h2>Signature treatments</h2>
              <p>
                Each treatment is customised in person. Below is a sense of the
                artistry offered in clinic.
              </p>
            </div>
            <div className="services">
              {treatments.map((t, i) => (
                <article
                  key={t.name}
                  className="service reveal"
                  style={{ transitionDelay: `${(i % 3) * 90}ms` }}
                >
                  <span className="service__num">{t.n}</span>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section section--dark">
          <div className="hero__bg" aria-hidden="true">
            <span className="hero__glow hero__glow--soft" />
          </div>
          <div className="wrap">
            <div className="shead shead--light reveal">
              <span className="eyebrow eyebrow--light">
                <Sparkle /> The Approach
              </span>
              <h2>Considered, clinical, and quietly confident.</h2>
            </div>
            <div className="pillars">
              {pillars.map((p, i) => (
                <div
                  key={p.title}
                  className="pillar reveal"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="pillar__num">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="focus" className="section section--ivory">
          <div className="wrap">
            <div className="shead reveal">
              <span className="eyebrow">
                <Sparkle /> Areas of Focus
              </span>
              <h2>Treating the face as a whole</h2>
              <p>
                Subtle, considered enhancement across the areas that shape a
                refreshed, balanced look.
              </p>
            </div>
            <div className="focusgrid">
              {focusAreas.map((f, i) => (
                <article
                  key={f.area}
                  className="focuscard reveal"
                  style={{ transitionDelay: `${(i % 3) * 90}ms` }}
                >
                  <Sparkle />
                  <h3>{f.area}</h3>
                  <p>{f.hint}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--blush">
          <div className="wrap">
            <div className="shead reveal">
              <span className="eyebrow">
                <Sparkle /> Kind Words
              </span>
              <h2>Trusted across Vancouver</h2>
            </div>
            <div className="tcards">
              {testimonials.map((t, i) => (
                <figure
                  key={t.name}
                  className="tcard reveal"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="tcard__quotemark">“</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>{t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="section">
          <div className="wrap visit">
            <div className="visit__intro reveal">
              <span className="eyebrow">
                <Sparkle /> Visit
              </span>
              <h2>Book your consultation</h2>
              <p>
                Consultations are by appointment at Mini Medi Spa in downtown
                Vancouver. Every visit begins with a conversation about your
                goals — and a plan made just for you.
              </p>
            </div>
            <div className="visit__card reveal">
              <div className="visit__detail">
                <span>Clinic</span>
                <strong>Mini Medi Spa</strong>
                <p>
                  Unit 102 – 1625 Hornby St
                  <br />
                  Vancouver, BC V6Z 2M2
                </p>
              </div>
              <div className="visit__detail">
                <span>Hours</span>
                <strong>By appointment</strong>
                <p>Monday – Saturday</p>
              </div>
              <a
                href="https://www.sarahvallee.com/book"
                target="_blank"
                rel="noreferrer"
                className="btn btn--solid visit__cta"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__top">
          <div className="footer__brand">
            <span className="brand__name">Sarah Vallee</span>
            <span className="brand__sub">Injectables</span>
            <p>Natural, considered medical aesthetics in downtown Vancouver.</p>
          </div>
          <div className="footer__col">
            <h4>Explore</h4>
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer__col">
            <h4>Visit</h4>
            <p>
              Mini Medi Spa
              <br />
              Unit 102 – 1625 Hornby St
              <br />
              Vancouver, BC
            </p>
          </div>
          <div className="footer__col">
            <h4>Connect</h4>
            <a
              href="https://www.instagram.com/sarahvalleeinjectables/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.sarahvallee.com/book"
              target="_blank"
              rel="noreferrer"
            >
              Book Online
            </a>
          </div>
        </div>
        <div className="wrap footer__bottom">
          <span>© 2026 Sarah Vallee Injectables</span>
          <span>Vancouver, British Columbia</span>
        </div>
      </footer>

      {open && <div className="nav__scrim" onClick={close} />}
    </>
  )
}
