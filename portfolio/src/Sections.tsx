import { useEffect, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { scrollToSection, type SectionId } from './scroll'

export const CONTACT = {
  email: 'ezaefrizal10@gmail.com',
  // wa.me needs the international format: 0813… → 62813…
  whatsapp: 'https://wa.me/6281329049260',
  whatsappLabel: '0813 2904 9260',
  linkedin: 'https://www.linkedin.com/in/eza-efrizal',
}

const ICON = { size: 20, strokeWidth: 1.5 } as const

// Updated resume (Oct 2026): Lemieux 2019-2022, 93-day internship, RPL page and FTI FOOD added.
// Set to null to hide the download link.
export const CV_URL: string | null = '/cv-eza-efrizal-rachman.pdf'
export const CV_FILENAME = 'Eza Efrizal Rachman - Resume.pdf'
// Content from Eza's resume, in Indonesian.
const STATEMENT =
  'Saya front-end developer di Semarang yang membangun antarmuka web responsif dan interaktif, rapi di tampilan dan kokoh di logika.'

const STATS = [
  { value: '3,53', label: 'IPK Teknik Informatika UKSW' },
  { value: '93', label: 'Hari Kerja Praktek di DAR UKSW' },
  { value: '1', label: 'Artikel jurnal UI/UX terbit' },
  { value: '2', label: 'Sertifikasi Oracle SQL' },
]

// Satya Pet design artefacts, cropped from the team's Behance project.
const PROCESS = [
  {
    src: '/work/proses/wireframe-mid-fi.webp',
    w: 1115,
    h: 2360,
    alt: 'Wireframe mid-fidelity lima belas layar aplikasi Satya Pet',
    title: 'Wireframe mid-fidelity',
    body: 'Lima belas layar dari login sampai pembayaran, untuk menguji tata letak sebelum warna masuk.',
    cell: 'lg:col-span-5 lg:row-span-3',
    frame: 'h-[520px] bg-[#021428] lg:h-auto lg:min-h-[320px]',
    fit: 'object-contain object-top lg:absolute lg:inset-0', // shows all screens; the navy frame fills the rest
  },
  {
    src: '/work/proses/user-flow.webp',
    w: 930,
    h: 720,
    alt: 'User flow Satya Pet: daftar, profil, layanan, referensi, dan tenaga spesialis',
    title: 'User flow',
    body: 'Lima alur utama: daftar dan masuk, profil, pesan layanan, referensi edukasi, dan tenaga spesialis.',
    cell: 'lg:col-span-7',
    frame: 'aspect-[930/720] bg-[#041127]',
    fit: 'object-contain',
  },
  {
    src: '/work/proses/tipografi.webp',
    w: 925,
    h: 640,
    alt: 'Tipografi Satya Pet: Poppins dengan skala ukuran 12 sampai 40',
    title: 'Tipografi',
    body: 'Poppins dalam empat ketebalan, dengan skala 12 sampai 40 px.',
    cell: 'lg:col-span-7',
    frame: 'aspect-[925/640] bg-[#fafafa]',
    fit: 'object-contain',
  },
  {
    src: '/work/proses/logo.webp',
    w: 934,
    h: 255,
    alt: 'Logo Satya Pet: versi lengkap dengan tagline dan versi simbol',
    title: 'Logo',
    body: 'Wajah anjing yang sederhana, dalam versi lengkap dan versi simbol.',
    cell: 'lg:col-span-7',
    frame: 'aspect-[934/300] bg-[#fafafa] flex items-center',
    fit: 'object-contain',
  },
]

const SKILL_GROUPS = [
  { name: 'Front-end', items: ['HTML5', 'CSS3 (Flexbox, Grid)', 'JavaScript (ES6+)', 'DOM', 'Desain responsif', 'Grafik data interaktif'] },
  { name: 'UI/UX', items: ['Design Thinking', 'Wireframe & mockup', 'Evaluasi heuristik'] },
  { name: 'Back-end & data', items: ['SQL (Oracle)', 'Node.js', 'Python', 'WordPress', 'Elementor'] },
]

const JOURNEY = [
  {
    period: 'Agu 2025 - Agu 2026',
    role: 'Data Analyst',
    org: 'RS Pantiwilasa Dr. Cipto, hybrid',
    note: 'Mengolah data operasional rumah sakit menjadi laporan dan dashboard rutin untuk manajemen.',
  },
  {
    period: '2020 - Sep 2026',
    role: 'S.Kom Teknik Informatika',
    org: 'Universitas Kristen Satya Wacana',
    note: 'IPK 3,53. Skripsi tentang desain UI/UX aplikasi pet grooming dengan model Design Thinking.',
  },
  {
    period: 'Mei 2019 - 2022',
    role: 'Founder',
    org: 'Lemieux Store, Semarang',
    note: 'Mendirikan dan menjalankan toko independen sendiri selama tiga tahun.',
  },
  {
    period: 'Sep 2018 - Feb 2020',
    role: 'Video Editor',
    org: 'iNewsTV, Semarang',
    note: 'Mengedit video berita dengan tenggat ketat. Dari sini datang kepekaan pada tata letak visual dan ritme.',
  },
]

const go = (id: SectionId) => (e: MouseEvent) => {
  e.preventDefault()
  scrollToSection(id)
}

// Stagger delay for [data-reveal] elements.
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function Line({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return <span data-reveal="line" style={d(delay)} className={`block h-px bg-cream/15 ${className}`} aria-hidden="true" />
}

function Title({ children, intro }: { children: ReactNode; intro?: string }) {
  return (
    <header className="mb-12 flex flex-col gap-5 sm:mb-16">
      <h2 data-reveal="rise" className="text-[12vw] leading-[0.95] tracking-tight sm:text-[7vw] lg:text-[6vw]">
        <span>{children}</span>
      </h2>
      {intro && (
        <p data-reveal="up" style={d(150)} className="max-w-[60ch] text-base leading-relaxed text-cream/70 sm:text-lg">
          {intro}
        </p>
      )}
    </header>
  )
}

function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative mx-auto max-w-[1400px] scroll-mt-20 px-6 py-24 sm:scroll-mt-24 sm:px-10 sm:py-32 ${className}`}>
      <Line className="absolute inset-x-6 top-0 sm:inset-x-10" />
      {children}
    </section>
  )
}

/* ------------------------------ Karya: bento ------------------------------ */

/** Project status pill, e.g. "Status: Active", with a pulsing dot for live projects. */
function StatusBadge({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-cream/15 bg-ink/75 px-3 py-1.5 text-xs text-cream backdrop-blur-md ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]" />
      </span>
      Status: {label}
    </span>
  )
}

function WorkTile({
  className = '',
  delay = 0,
  image,
  title,
  kind,
  stack,
  summary,
  href,
  status,
}: {
  className?: string
  delay?: number
  image: ReactNode
  title: string
  kind: string
  stack: string
  summary: string
  /** Live URL; when set, the whole tile opens it in a new tab. */
  href?: string
  /** Shown as a pill over the image, e.g. "Active". */
  status?: string
}) {
  const Tag = href ? 'a' : 'article'
  return (
    <Tag
      {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
      data-reveal="up"
      style={d(delay)}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-panel transition-colors ${href ? 'hover:border-accent/60' : ''} ${className}`}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {image}
        {status && <StatusBadge label={status} className="absolute left-4 top-4 z-10" />}
      </div>
      <div className="flex items-start justify-between gap-6 p-6 sm:p-7">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-cream/55">
            {kind}, {stack}
          </p>
          <h3 className="text-2xl leading-tight tracking-tight sm:text-3xl">{title}</h3>
          <p className="max-w-[52ch] text-sm leading-relaxed text-cream/70 sm:text-base">{summary}</p>
        </div>
        <ArrowUpRight
          {...ICON}
          className="mt-1 shrink-0 text-cream/50 transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:text-accent"
          aria-hidden="true"
        />
      </div>
    </Tag>
  )
}

const imgZoom = 'h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]'

function Karya() {
  return (
    <Section id="karya">
      <Title intro="Enam proyek yang menunjukkan cara saya bekerja: dari riset dan wireframe sampai halaman yang dipakai orang.">
        Karya pilihan
      </Title>

      {/* Six projects, six cells: a tall 7/5 opening (one feature + two stacked tiles),
          a mirrored 5/7 row, then a full-width band. Mobile: single column in reading order. */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        <WorkTile
          className="lg:col-span-7 lg:row-span-2"
          title="Aplikasi Pet Grooming Satya Pet"
          kind="Riset terpublikasi"
          stack="Design Thinking"
          summary="Dari riset pengguna dan sketsa sampai mockup hi-fi, lalu dievaluasi dengan 10 heuristik Nielsen dan terbit sebagai artikel jurnal."
          image={
            <div className="flex h-full min-h-[280px] items-center bg-[#041127] sm:min-h-[360px]">
              <img
                src="/work/satya-pet.png"
                alt="Tiga layar aplikasi Satya Pet: splash, login, dan register"
                loading="lazy"
                className={`${imgZoom} object-contain`}
              />
            </div>
          }
        />
        <WorkTile
          className="lg:col-span-5"
          delay={120}
          title="Fitur Arsip Dokumen DAR UKSW"
          kind="Kerja Praktek"
          stack="Website penerimaan"
          summary="Arsip dokumen per tahun dengan pratinjau dan unduhan untuk Direktorat Pembelajaran UKSW."
          image={
            <div className="aspect-[16/9] bg-[#f3f4f6]">
              <img
                src="/work/dar-arsip.jpg"
                alt="Halaman Arsip Dokumen dengan tombol filter tahun dan daftar file"
                loading="lazy"
                className={`${imgZoom} object-cover object-top`}
              />
            </div>
          }
        />
        <WorkTile
          className="lg:col-span-5"
          delay={200}
          title="Website Wijna"
          kind="Proyek klien"
          stack="WordPress, Elementor"
          summary="Wireframe, palet brand dari logo, dan build Elementor untuk LSM perdamaian Wahana Wijnamurti Indonesia."
          image={
            <div className="aspect-[16/9] bg-[#f3f2ee]">
              <img
                src="/work/wijna-wireframe.png"
                alt="Wireframe beranda Wahana Wijnamurti Indonesia"
                loading="lazy"
                className={`${imgZoom} object-cover object-top`}
              />
            </div>
          }
        />

        <WorkTile
          className="lg:col-span-5"
          title="Halaman Info RPL UKSW"
          kind="Kerja Praktek"
          stack="Situs resmi UKSW"
          summary="Halaman Program Rekognisi Pembelajaran Lampau dengan tab Informasi, Alur, Jadwal, Penyelenggara, Kriteria, Persyaratan, dan Unduhan. Masih aktif dipakai."
          href="https://www.uksw.edu/info-rpl/"
          status="Active"
          image={
            // On desktop the Taskify tile sets the row height, so this image fills it instead of leaving a gap.
            <div className="aspect-[16/9] bg-[#f3f4f6] lg:absolute lg:inset-0 lg:aspect-auto">
              <img
                src="/work/uksw-rpl.jpg"
                alt="Halaman Program Rekognisi Pembelajaran Lampau di situs UKSW"
                loading="lazy"
                className={`${imgZoom} object-cover object-left-top`}
              />
            </div>
          }
        />

        <WorkTile
          className="lg:col-span-7"
          delay={120}
          title="Taskify, papan tugas berbasis Board dan List"
          kind="Proyek fullstack"
          stack="React, Express, PostgreSQL"
          summary="Board, List, dan Card yang bisa digeser, Checklist, tenggat, dan pengingat lewat lonceng dan email. Bisa dicoba langsung dengan akun demo."
          href={TASKIFY_URL}
          status="Active"
          image={
            <div className="aspect-[16/10] bg-[#0b1220]">
              <img
                src="/work/taskify/board-dark.webp"
                alt="Board Taskify mode gelap dengan List To Do, Doing, Review, dan Done"
                width={1440}
                height={900}
                loading="lazy"
                className={`${imgZoom} object-cover object-top`}
              />
            </div>
          }
        />

        {/* FTI FOOD: full-width band, copy on the left and three prototype screens on the right. */}
        <article
          data-reveal="up"
          className="group grid items-center gap-8 overflow-hidden rounded-2xl border border-cream/10 bg-panel p-7 sm:p-10 lg:col-span-12 lg:grid-cols-[1fr_1.5fr] lg:gap-12"
        >
          <div className="flex flex-col gap-4">
            <p className="text-sm text-cream/55">Tugas kuliah IMK, Figma</p>
            <h3 className="text-3xl leading-tight tracking-tight sm:text-5xl">FTI FOOD, aplikasi pesan antar makanan</h3>
            <p className="max-w-[52ch] leading-relaxed text-cream/70">
              Rancangan aplikasi serupa GoFood: login, beranda dengan pelacakan pesanan di peta, lalu alur pesanan dan
              pembayaran. Semua layar dibuat dalam mode terang dan gelap.
            </p>
          </div>
          {/* Phone cutouts on transparent PNGs, so only the devices show on the panel. */}
          <div className="grid grid-cols-3 items-end gap-3 sm:gap-6">
            {[
              { src: '/work/fti-home-light.png', alt: 'Beranda FTI FOOD mode terang' },
              { src: '/work/fti-home-dark.png', alt: 'Beranda FTI FOOD mode gelap' },
              { src: '/work/fti-order-dark.png', alt: 'Halaman pesanan dan pembayaran FTI FOOD' },
            ].map((s) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                loading="lazy"
                width={339}
                height={694}
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:-translate-y-1"
              />
            ))}
          </div>
        </article>
      </div>

      <TaskifyCase />
    </Section>
  )
}

/* ------------------------- Taskify: case study ------------------------- */

const TASKIFY_URL = 'https://ezaefrizal-taskify.vercel.app'

// The path a visitor takes on the live app, from the landing page to a reminder.
const TASKIFY_FLOW = [
  { title: 'Landing', body: 'Satu tombol utama, "Coba Akun Demo", supaya pengunjung bisa mencoba tanpa mendaftar.' },
  { title: 'Masuk atau daftar', body: 'Form muncul di atas landing yang di-blur, jadi pengguna tidak merasa pindah halaman.' },
  { title: 'Daftar board', body: 'Semua board milik pengguna. Board baru langsung berisi List To Do, Doing, Review, dan Done.' },
  { title: 'Isi board', body: 'Card digeser antar List dengan drag and drop. Urutan dan posisinya tersimpan.' },
  { title: 'Detail card', body: 'Deskripsi, prioritas, tenggat, Checklist, dan lampiran dalam satu modal. Pindah List juga bisa dari sini.' },
  { title: 'Pengingat', body: 'Pilih tanggal dan jam, lalu pengingat datang lewat lonceng di aplikasi, email, atau keduanya.' },
]

const TASKIFY_UX = [
  {
    title: 'Coba dalam satu menit',
    body: 'Akun demo, data contoh yang direset tiap hari, dan alur yang pendek membuat Taskify bisa langsung dicoba tanpa mendaftar.',
  },
  {
    title: 'Status terbaca dari kartu',
    body: 'Prioritas, progres Checklist (mis. 1/3), dan tanda tenggat (Besok, Hari ini, Lewat dalam merah) tampil di card, jadi tidak perlu membuka satu per satu.',
  },
  {
    title: 'Liquid Glass, terang dan gelap',
    body: 'Panel kaca dengan blur, tombol yang berpendar saat disorot, dan toggle tema. Setelah masuk, latar berganti ke pola konstelasi supaya terasa beda dari landing.',
  },
  {
    title: 'Ramah layar sentuh',
    body: 'Drag and drop di HP kurang nyaman, jadi card juga bisa dipindah List lewat pilihan di modal.',
  },
]

const TASKIFY_SHOTS = [
  { src: '/work/taskify/landing.webp', w: 1440, h: 900, alt: 'Landing Taskify mode terang dengan tombol Coba Akun Demo', caption: 'Landing, mode terang' },
  { src: '/work/taskify/modal.webp', w: 1440, h: 900, alt: 'Modal card Taskify dengan tenggat, pengingat, dan Checklist', caption: 'Modal card: tenggat, pengingat, Checklist' },
  { src: '/work/taskify/login-dark.webp', w: 1440, h: 900, alt: 'Halaman masuk Taskify mode gelap di atas landing yang di-blur', caption: 'Masuk, di atas landing yang di-blur' },
  { src: '/work/taskify/bell-dark.webp', w: 1440, h: 900, alt: 'Panel lonceng notifikasi Taskify berisi daftar pengingat', caption: 'Lonceng pengingat' },
]

const TASKIFY_STACK = ['React', 'Vite', 'Tailwind CSS', 'dnd-kit', 'Express', 'Vercel Functions', 'PostgreSQL (Supabase)', 'JWT cookie', 'pg_cron', 'Resend']

function TaskifyCase() {
  return (
    <div id="taskify" className="mt-20 scroll-mt-24 border-t border-cream/15 pt-10">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-3">
          <div data-reveal="up" className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-cream/55">Studi kasus</p>
            <StatusBadge label="Active" />
          </div>
          <h3 data-reveal="rise" className="text-3xl tracking-tight sm:text-5xl">
            <span>Taskify, dari PRD sampai live</span>
          </h3>
          <p data-reveal="up" style={d(120)} className="max-w-[62ch] leading-relaxed text-cream/70">
            Aplikasi untuk mengatur pekerjaan lewat Board, List, dan Card, dibangun sebagai proyek fullstack: antarmuka React, REST API,
            database, autentikasi, dan pengingat otomatis. Prosesnya dimulai dari PRD, user flow di FigJam, dan prototype
            Figma terang dan gelap sebelum masuk ke kode.
          </p>
        </div>
        <a
          href={TASKIFY_URL}
          target="_blank"
          rel="noreferrer"
          data-reveal="fade"
          className="group inline-flex shrink-0 items-center gap-3 self-start bg-accent px-6 py-3.5 text-ink transition-transform active:scale-[0.98] lg:self-auto"
        >
          Coba akun demo
          <ArrowUpRight {...ICON} size={18} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>

      {/* User flow: numbered steps, two columns on desktop. */}
      <h4 data-reveal="up" className="mb-6 text-xl tracking-tight sm:text-2xl">
        User flow
      </h4>
      <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {TASKIFY_FLOW.map((s, i) => (
          <li key={s.title} data-reveal="up" style={d(i * 80)} className="flex gap-4 border-t border-cream/15 pt-5">
            <span className="text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <p className="text-lg tracking-tight">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-cream/65">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <h4 data-reveal="up" className="text-xl tracking-tight sm:text-2xl">
            Keputusan UI/UX
          </h4>
          {TASKIFY_UX.map((u, i) => (
            <div key={u.title} data-reveal="up" style={d(i * 90)}>
              <p className="text-lg tracking-tight">{u.title}</p>
              <p className="mt-1 leading-relaxed text-cream/65">{u.body}</p>
            </div>
          ))}
          <div data-reveal="up">
            <p className="mb-3 text-lg tracking-tight">Teknologi</p>
            <ul className="flex flex-wrap gap-2">
              {TASKIFY_STACK.map((t) => (
                <li key={t} className="rounded-full border border-cream/20 px-3.5 py-1.5 text-sm text-cream/85">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Screens: four desktop shots plus the phone view. Every tile opens the full-size image. */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
          {TASKIFY_SHOTS.map((s, i) => (
            <a
              key={s.src}
              href={s.src}
              target="_blank"
              rel="noreferrer"
              data-reveal="up"
              style={d(i * 100)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-panel transition-colors hover:border-accent/60"
            >
              <div className="overflow-hidden">
                <img
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="p-4 text-sm text-cream/65">{s.caption}</p>
            </a>
          ))}
          <a
            href="/work/taskify/mobile.webp"
            target="_blank"
            rel="noreferrer"
            data-reveal="up"
            className="group col-span-2 flex items-center gap-6 overflow-hidden rounded-2xl border border-cream/10 bg-panel p-5 transition-colors hover:border-accent/60 sm:p-6"
          >
            <img
              src="/work/taskify/mobile.webp"
              alt="Landing Taskify di layar HP, mode gelap"
              width={390}
              height={844}
              loading="lazy"
              className="w-24 shrink-0 rounded-xl transition-transform duration-700 ease-out group-hover:-translate-y-1 sm:w-32"
            />
            <div>
              <p className="text-lg tracking-tight">Responsif sampai layar HP</p>
              <p className="mt-1 text-sm leading-relaxed text-cream/65">
                Di HP navbar menyusut jadi logo dan satu tombol, judul turun ke bawah, dan tombol "Coba Akun Demo" tetap
                terlihat tanpa menggulir.
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

/* --------------------------- Tentang: split + stats --------------------------- */

function Tentang() {
  const words = STATEMENT.split(' ')
  return (
    <Section id="tentang">
      <Title>Tentang</Title>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Process image: the hand-drawn wireframes behind the Satya Pet app. */}
        {/* Sticky on desktop so the left column never sits empty while the text column scrolls. */}
        <figure data-reveal="scale" className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-[#041127]">
            <img
              src="/work/satya-sketch.png"
              alt="Sketsa wireframe tangan untuk delapan layar aplikasi Satya Pet"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-cream/55">Sketsa awal layar Satya Pet, sebelum masuk ke mockup.</figcaption>
        </figure>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <p
            className="read text-3xl leading-[1.15] tracking-tight sm:text-[2.6rem]"
            style={{ '--n': words.length } as CSSProperties}
          >
            {words.map((w, i) => (
              <span key={i} className="word" style={{ '--i': i } as CSSProperties}>
                {w}{' '}
              </span>
            ))}
          </p>
          <div className="flex max-w-[62ch] flex-col gap-4 leading-relaxed text-cream/75 sm:text-lg">
            <p data-reveal="up">
              Bekal UI/UX saya datang dari riset Design Thinking. Pekerjaan sebagai data analyst di rumah sakit melatih saya
              mengubah data mentah menjadi visual yang mudah dipahami.
            </p>
            <p data-reveal="up" style={d(120)}>
              Saat ini saya mencari peran Front-End Developer, tempat UI yang bersih dan logika yang solid sama-sama penting.
              Saya juga tersertifikasi Oracle Database SQL Certified Associate.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-cream/15 pt-8 sm:grid-cols-4">
            {STATS.map((s, i) => (
              // dt must come first in the markup; flex-col-reverse shows the number on top, and
              // justify-end (the top, in a reversed column) keeps every number on the same line
              // whether its label takes one line or two.
              <div key={s.label} data-reveal="up" style={d(i * 90)} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm leading-snug text-cream/60">{s.label}</dt>
                <dd className="text-4xl tracking-tight text-cream sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>

          {/* Certificate: thumbnail and details side by side; both open the original PDF. */}
          <a
            href="/sertifikat/oracle-academy-sql.pdf"
            target="_blank"
            rel="noreferrer"
            data-reveal="up"
            className="group grid items-center gap-6 border-t border-cream/15 pt-8 sm:grid-cols-[1.1fr_1fr]"
          >
            <div className="overflow-hidden rounded-2xl border border-cream/10 bg-white">
              <img
                src="/sertifikat/oracle-academy-sql.webp"
                alt="Sertifikat Oracle Academy Database Design and Programming with SQL atas nama Eza Efrizal Rachman"
                width={1600}
                height={1236}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm text-cream/55">Sertifikat, Oracle Academy</p>
              <h3 className="text-2xl leading-tight tracking-tight">Database Design and Programming with SQL</h3>
              <p className="text-cream/70">Award of Completion, 12 Desember 2025</p>
              <span className="mt-2 inline-flex items-center gap-2 self-start border-b border-cream pb-1 transition-colors group-hover:border-accent group-hover:text-accent">
                Lihat sertifikat
                <ArrowUpRight {...ICON} size={18} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </a>

          {CV_URL && (
            <a
              href={CV_URL}
              download={CV_FILENAME}
              data-reveal="fade"
              className="group inline-flex items-center gap-2 self-start border-b border-cream pb-1 transition-colors hover:border-accent hover:text-accent"
            >
              Unduh CV (PDF)
              <Download {...ICON} size={18} className="transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Design process for Satya Pet (group project, published on Behance): the steps after the sketch.
          Four artefacts, four cells: the tall wireframe on the left, user flow, typography and logo stacked on the right.
          Every tile opens the full-size image. */}
      <div className="mt-20 border-t border-cream/15 pt-10">
        <div className="mb-8 flex flex-col gap-3">
          <h3 data-reveal="rise" className="text-3xl tracking-tight sm:text-4xl">
            <span>Proses desain Satya Pet</span>
          </h3>
          <p data-reveal="up" className="max-w-[62ch] leading-relaxed text-cream/70">
            Setelah sketsa, alurnya dipetakan lewat user flow, diuji dalam wireframe mid-fidelity, lalu dikunci lewat
            tipografi dan logo. Dikerjakan bersama tim kelompok 5.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {PROCESS.map((s, i) => (
            <a
              key={s.src}
              href={s.src}
              target="_blank"
              rel="noreferrer"
              data-reveal="up"
              style={d(i * 100)}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-panel transition-colors hover:border-accent/60 ${s.cell}`}
            >
              <div className={`relative min-h-0 flex-1 overflow-hidden ${s.frame}`}>
                <img
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${s.fit}`}
                />
              </div>
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                <div>
                  <h4 className="text-xl tracking-tight">{s.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-cream/65">{s.body}</p>
                </div>
                <ArrowUpRight
                  {...ICON}
                  size={18}
                  className="mt-1 shrink-0 text-cream/50 transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Skills as a grouped 2fr/1fr/1fr band of tags, not a long list. */}
      <div className="mt-20 grid gap-10 border-t border-cream/15 pt-10 md:grid-cols-[2fr_1fr_1fr]">
        {SKILL_GROUPS.map((g, i) => (
          <div key={g.name} data-reveal="up" style={d(i * 120)}>
            <h3 className="mb-4 text-lg">{g.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-cream/20 px-3.5 py-1.5 text-sm text-cream/85">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ----------------------- Perjalanan: sticky split timeline ----------------------- */

function Perjalanan() {
  return (
    <Section id="perjalanan">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Title intro="Dari ruang redaksi, toko sendiri, sampai data rumah sakit. Semuanya membentuk cara saya membangun antarmuka.">
              Perjalanan
            </Title>
          </div>
        </div>

        <div className="journey relative pl-8 sm:pl-12 lg:col-span-7">
          <span className="absolute bottom-0 left-0 top-0 w-px bg-cream/15" aria-hidden="true" />
          <span className="journey-fill absolute left-0 top-0 h-full w-px origin-top bg-accent" aria-hidden="true" />
          <ol className="flex flex-col gap-14 sm:gap-20">
            {JOURNEY.map((j, i) => (
              <li key={j.role} data-reveal="up" style={d(i * 80)} className="relative">
                <span
                  className="absolute -left-8 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-cream/60 bg-ink sm:-left-12"
                  aria-hidden="true"
                />
                <p className="text-sm text-cream/55">{j.period}</p>
                <h3 className="mt-2 text-3xl leading-tight tracking-tight sm:text-4xl">{j.role}</h3>
                <p className="mt-1 text-cream/80">{j.org}</p>
                <p className="mt-4 max-w-[52ch] leading-relaxed text-cream/65">{j.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

/* ----------------------- Kerja sama: featured + stacked ----------------------- */

function KerjaSama() {
  return (
    <Section id="kerja-sama">
      <Title>Kerja sama</Title>
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.35fr_1fr]">
        <article
          data-reveal="up"
          className="flex min-h-[420px] flex-col justify-between gap-10 rounded-2xl bg-cream p-8 text-ink sm:p-12"
        >
          <div className="flex flex-col gap-5">
            <p className="text-sm text-ink/60">Full-time atau kontrak</p>
            <h3 className="text-4xl leading-[1.02] tracking-tight sm:text-6xl">Front-End Developer di tim Anda</h3>
            <p className="max-w-[48ch] leading-relaxed text-ink/75 sm:text-lg">
              Membangun antarmuka yang responsif dan interaktif dengan HTML, CSS, dan JavaScript, dengan bekal UI/UX dan data.
            </p>
          </div>
          <a
            href="#kontak"
            onClick={go('kontak')}
            className="group inline-flex items-center gap-3 self-start bg-ink px-6 py-3.5 text-cream transition-transform active:scale-[0.98]"
          >
            Hubungi saya
            <ArrowRight {...ICON} size={18} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </article>

        <div className="grid gap-4 sm:gap-5">
          {[
            {
              tag: 'Freelance',
              title: 'Website & landing page',
              body: 'Dari wireframe sampai situs jadi, dengan HTML/CSS/JavaScript atau WordPress dan Elementor.',
            },
            {
              tag: 'Desain',
              title: 'UI/UX & prototipe',
              body: 'Riset pengguna, wireframe, mockup hi-fi, dan evaluasi usability dengan Design Thinking.',
            },
          ].map((o, i) => (
            <article
              key={o.title}
              data-reveal="up"
              style={d(120 + i * 120)}
              className="flex flex-col gap-3 rounded-2xl border border-cream/10 bg-panel p-8"
            >
              <p className="text-sm text-cream/55">{o.tag}</p>
              <h3 className="text-2xl tracking-tight sm:text-3xl">{o.title}</h3>
              <p className="max-w-[46ch] leading-relaxed text-cream/70">{o.body}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ------------------------ Kontak: big email + channels + form ------------------------ */

function Kontak() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Email belum valid. Contoh: nama@domain.com')
      return
    }
    setEmailError('')
    // No backend yet (PRD suggests Formspree/Web3Forms); hand the message to the visitor's mail app.
    const subject = encodeURIComponent(`Pesan dari ${form.get('nama')}`)
    const body = encodeURIComponent(`${form.get('pesan')}\n\n${form.get('nama')}, ${email}`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field =
    'w-full border-b border-cream/30 bg-transparent py-3 text-lg text-cream outline-none transition-colors focus-visible:border-accent'

  return (
    <Section id="kontak">
      <Title intro="Ceritakan singkat kebutuhanmu. Saya biasanya membalas dalam 1-2 hari kerja.">Mari bekerja sama</Title>

      {/* The email is the main action, so it gets display size. */}
      <div data-reveal="up" className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-cream/15 py-8">
        <a
          href={`mailto:${CONTACT.email}`}
          className="break-all text-[7vw] leading-none tracking-tight transition-colors hover:text-accent sm:text-[5vw] lg:text-[4.2vw]"
        >
          {CONTACT.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 border border-cream/25 px-4 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent active:scale-[0.98]"
        >
          {copied ? <Check {...ICON} size={16} aria-hidden="true" /> : <Copy {...ICON} size={16} aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Tersalin' : 'Salin email'}</span>
        </button>
      </div>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <ul className="flex flex-col">
          {[
            { label: 'WhatsApp', value: CONTACT.whatsappLabel, href: CONTACT.whatsapp },
            { label: 'LinkedIn', value: 'in/eza-efrizal', href: CONTACT.linkedin },
          ].map((c, i) => (
            <li key={c.label} data-reveal="up" style={d(i * 100)}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 border-b border-cream/15 py-6"
              >
                <span>
                  <span className="block text-sm text-cream/55">{c.label}</span>
                  <span className="mt-1 block text-2xl tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {c.value}
                  </span>
                </span>
                <ArrowUpRight
                  {...ICON}
                  size={24}
                  className="shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <form onSubmit={submit} noValidate className="flex flex-col gap-8" data-reveal="up" style={d(150)}>
          <div className="flex flex-col gap-2">
            <label htmlFor="f-nama" className="text-sm text-cream/70">
              Nama
            </label>
            <input id="f-nama" name="nama" required autoComplete="name" className={field} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="f-email" className="text-sm text-cream/70">
              Email
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-invalid={emailError ? true : undefined}
              aria-describedby="f-email-help"
              className={`${field} ${emailError ? 'border-[#ff8f86]' : ''}`}
            />
            <p id="f-email-help" role="alert" className={`text-sm ${emailError ? 'text-[#ff8f86]' : 'text-cream/50'}`}>
              {emailError || 'Saya balas ke alamat ini.'}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="f-pesan" className="text-sm text-cream/70">
              Ceritakan kebutuhanmu
            </label>
            <textarea id="f-pesan" name="pesan" rows={4} className={`${field} resize-none`} />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center gap-3 self-start bg-accent px-6 py-3.5 text-ink transition-transform active:scale-[0.98]"
          >
            Kirim pesan
            <ArrowRight {...ICON} size={18} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
          </button>
          {sent && <p className="text-sm text-cream/60">Aplikasi email kamu terbuka dengan pesan yang sudah terisi.</p>}
        </form>
      </div>
    </Section>
  )
}

export default function Sections() {
  return (
    <main className="relative bg-ink font-hn text-cream">
      <Karya />
      <Tentang />
      <Perjalanan />
      <KerjaSama />
      <Kontak />

      {/* Closing wordmark rises out of a mask, echoing the hero marquee. */}
      <footer className="relative mx-auto max-w-[1400px] overflow-hidden px-6 pb-10 pt-16 sm:px-10">
        <Line className="absolute inset-x-6 top-0 sm:inset-x-10" />
        <p data-reveal="rise" className="whitespace-nowrap text-[12.5vw] leading-[0.95] tracking-tight lg:text-[11vw]" aria-hidden="true">
          <span>Eza Efrizal</span>
        </p>
        <div className="mt-10 flex flex-col gap-4 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Eza Efrizal</p>
          <a href="#top" onClick={go('top')} className="self-start transition-colors hover:text-accent sm:self-auto">
            Kembali ke atas
          </a>
        </div>
      </footer>
    </main>
  )
}
