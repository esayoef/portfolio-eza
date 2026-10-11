import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { X } from 'lucide-react'
import Sections, { CONTACT, CV_FILENAME, CV_URL } from './Sections'
import { SECTIONS, scrollToSection, type SectionId } from './scroll'

const BG_URL = '/eza-bg.webp'
// Same photo with the background removed, so the name scrolls behind the person.
const FRONT_URL = '/eza-cutout.png'
// The photo is a close-up portrait. At every size the cutout shows whole and bottom-aligned over a
// blurred copy of the photo, so the scrolling name stays readable above the head.
const BG_FIT = 'h-full w-full object-cover scale-110 blur-2xl'
// The cutout is cropped at the cream rule (bottom-[5.5rem] on phones, sm:bottom-28 = 7rem), so it sits on the line.
const FRONT_FIT =
  'h-full w-full object-contain object-bottom [clip-path:inset(0_0_5.5rem_0)] sm:[clip-path:inset(0_0_7rem_0)]'

const SOCIAL: { label: string; href: string; download?: string }[] = [
  { label: 'WhatsApp', href: CONTACT.whatsapp },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
  { label: 'LinkedIn', href: CONTACT.linkedin },
  ...(CV_URL ? [{ label: 'Unduh CV', href: CV_URL, download: CV_FILENAME }] : []),
]
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Past most of the hero, the navbar turns into a solid, single-row bar.
  // A sentinel at 75vh inside the hero flips the state; scroll-linked motion itself lives in CSS.
  useEffect(() => {
    const sentinel = document.getElementById('hero-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  // Reveal [data-reveal] elements the first time they come into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Highlight the navbar item of the section in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    const hero = document.getElementById('top')
    if (hero) observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const go = (id: SectionId) => (e: MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // Release the drawer's scroll lock now; a locked body would cancel the smooth scroll.
    document.body.style.overflow = ''
    scrollToSection(id)
  }

  // Drawer items reveal with a stagger on open and leave together on close.
  const reveal = (ms: number): CSSProperties => ({
    transitionDelay: open ? `${ms}ms` : '0ms',
    transitionTimingFunction: EASE,
  })

  const navLink = (id: SectionId) =>
    `transition-opacity duration-300 hover:opacity-60 ${active === id ? 'underline decoration-accent underline-offset-4' : ''}`

  return (
    <>
      <section id="top" className="relative h-[100dvh] w-full overflow-hidden">
        <img src={BG_URL} alt="" className={`anim-fade-in absolute inset-0 ${BG_FIT}`} />
        {/* The photo's white walls would swallow cream text; dim only the background layer. */}
        <div className="anim-fade-in absolute inset-0 bg-black/45" />

        {/* Parallax wrappers sit outside the entrance animations, whose fill mode would override their transform. */}
        <div className="hero-name absolute inset-0 z-10">
          <div
            className="anim-fade-up absolute inset-x-0 top-[16vh] overflow-hidden sm:top-[14vh]"
            style={delay(500)}
          >
            <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
              {/* Two identical halves (two names each) so the -50% loop never shows a gap on wide screens. */}
              {[0, 1, 2, 3].map((i) => (
                <span key={i} aria-hidden={i > 0 ? 'true' : undefined}>
                  Eza Efrizal
                  {/* Equal margins on both sides so the dash sits centered between repeats. */}
                  <span className="mx-[0.4em]">&mdash;</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28"
          style={delay(1200)}
        />

        <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
          <div className="anim-fade-up" style={delay(1400)}>
            <p>Front-End Developer</p>
            <p>Semarang, Indonesia</p>
            <p>Teknik Informatika UKSW</p>
          </div>
          <div className="anim-fade-up text-right" style={delay(1550)}>
            <p>Terbuka untuk peran</p>
            <p>Front-End &amp; freelance</p>
          </div>
        </footer>

        <div className="parallax-portrait pointer-events-none absolute inset-0 z-20 origin-bottom">
          <img
            src={FRONT_URL}
            alt="Potret Eza Efrizal"
            className={`anim-rise-in absolute inset-0 ${FRONT_FIT}`}
            style={delay(300)}
          />
        </div>

        {/* Fades the hero into the sections' background as it scrolls away. */}
        <div className="hero-dim pointer-events-none absolute inset-0 z-[25] bg-ink opacity-0" aria-hidden="true" />
        <div id="hero-sentinel" className="pointer-events-none absolute left-0 top-[75vh] h-px w-px" aria-hidden="true" />
      </section>

      <header
        className={`fixed inset-x-0 top-0 z-30 flex items-start justify-between px-6 font-hn text-cream transition-[background-color,padding] duration-500 sm:px-10 ${
          scrolled ? 'bg-[#0c0c0c]/80 py-4 backdrop-blur-md sm:py-5' : 'pt-6 pb-4 sm:pt-8'
        }`}
        style={{ transitionTimingFunction: EASE }}
      >
        <a href="#top" onClick={go('top')} className="anim-fade-up flex h-10 items-center text-lg tracking-wide sm:h-auto" style={delay(800)}>
          Eza
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-start gap-16 sm:flex lg:gap-24">
          {!scrolled && (
            <span className="anim-fade-up text-sm" style={delay(900)}>
              2026
            </span>
          )}
          <ul className={`flex text-sm ${scrolled ? 'flex-row gap-8' : 'flex-col gap-0.5'}`}>
            {SECTIONS.map(({ id, label }, i) => (
              <li key={id} className="anim-fade-up" style={delay(1000 + i * 80)}>
                <a href={`#${id}`} onClick={go(id)} aria-current={active === id ? 'true' : undefined} className={navLink(id)}>
                  {label}
                </a>
              </li>
            ))}
            {/* In the compact bar the contact column is hidden, so the CV link rides along here. */}
            {scrolled && CV_URL && (
              <li>
                <a href={CV_URL} download={CV_FILENAME} className="text-accent transition-opacity duration-300 hover:opacity-70">
                  Unduh CV
                </a>
              </li>
            )}
          </ul>
          {!scrolled && (
            <ul className="flex flex-col gap-0.5 text-sm">
              {SOCIAL.map(({ label, href, download }, i) => (
                <li key={label} className="anim-fade-up" style={delay(1150 + i * 80)}>
                  <a href={href} download={download} className="transition-opacity duration-300 hover:opacity-60">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </header>

      <Sections />

      <div className={`fixed inset-0 z-40 sm:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          aria-hidden={!open}
          className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-[#141414] px-8 py-10 font-hn text-cream transition-transform duration-[600ms] ${open ? 'translate-x-0' : 'translate-x-full'}`}
          style={{ transitionTimingFunction: EASE }}
        >
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            // Centered under the morphing hamburger (also right-6 top-6, but 40px wide) so both read as one X.
            className={`absolute right-[31px] top-[31px] transition-all duration-500 ${open ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'}`}
            style={reveal(300)}
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          <p
            className={`mt-16 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={reveal(250)}
          >
            Navigasi
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {SECTIONS.map(({ id, label }, i) => (
              <li
                key={id}
                className={`text-4xl transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                style={reveal(300 + i * 80)}
              >
                <a href={`#${id}`} onClick={go(id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <p
            className={`mt-14 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={reveal(500)}
          >
            Hubungi Saya
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {SOCIAL.map(({ label, href, download }, i) => (
              <li
                key={label}
                className={`transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={reveal(550 + i * 60)}
              >
                <a href={href} download={download}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <button
        type="button"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="anim-fade-up fixed right-6 top-6 z-50 flex h-10 w-10 items-center justify-center sm:hidden"
        style={delay(900)}
      >
        <span className="relative block h-4 w-6">
          <span
            className={`absolute left-0 top-0 h-0.5 w-6 bg-cream transition-transform duration-500 ${open ? 'translate-y-[7px] rotate-45' : ''}`}
            style={{ transitionTimingFunction: EASE }}
          />
          <span
            className={`absolute left-0 top-[7px] h-0.5 w-6 bg-cream transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}
          />
          <span
            className={`absolute bottom-0 left-0 h-0.5 w-6 bg-cream transition-transform duration-500 ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
            style={{ transitionTimingFunction: EASE }}
          />
        </span>
      </button>
    </>
  )
}
