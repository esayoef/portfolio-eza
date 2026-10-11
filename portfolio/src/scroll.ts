// Section anchors from the PRD, in page order. Labels are what the navbar shows.
export const SECTIONS = [
  { id: 'karya', label: 'Karya' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'perjalanan', label: 'Perjalanan' },
  { id: 'kerja-sama', label: 'Kerja Sama' },
  { id: 'kontak', label: 'Kontak' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id'] | 'top'

export function scrollToSection(id: SectionId) {
  const behavior: ScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior })
  } else {
    // Sections carry scroll-margin-top, so they land below the fixed navbar.
    document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
  }
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
}
