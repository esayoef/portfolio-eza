# STATUS – Website Portofolio Eza Efrizal

Terakhir diperbarui: 13 Oktober 2026 · oleh tim (David, Eva, Nexon, Davie, Jarvis, Andrew)
Sumber penilaian: isi folder `portfolio-eza`, waktu modifikasi file, dan situs live. Kode tersimpan di git (repo privat esayoef/portfolio-eza).

## Ringkasan proyek
Website portofolio satu halaman untuk Eza Efrizal (Front-End Developer, Semarang), berbahasa Indonesia, tujuannya mendapat peran front-end dan klien freelance.

- Kode: `portfolio/` (React 19 + Vite 8 + Tailwind 4 + TypeScript, ikon lucide-react).
- Live: https://ezaefrizal.vercel.app (Vercel, project `ezaefrizal`). Build live sama dengan `portfolio/dist` lokal (bundle `index-BaBr6qaQ.js`, dicek 11 Okt 2026).
- Dokumen: `PRD-Portofolio.md` dan `Design-Spec.md` v0.2 (12 Okt 2026), sudah sesuai situs gelap. Mockup krem lama dihapus atas permintaan Bos (masih ada di riwayat git).
- Kode terakhir diubah 8 Okt 2026 21:02, build terakhir 21:11.

## Progres saat ini
**Tahap: MVP sudah live, belum dipoles.** Semua section utama sudah jadi dengan konten asli. Yang tersisa: formulir sungguhan, SEO/aksesibilitas, dan QA. Arah desain (gelap), git, domain (vercel.app), dan deploy otomatis dari GitHub sudah beres.

| Section | Status |
|---|---|
| Hero (foto cutout, nama berjalan, parallax) | Selesai |
| Navbar desktop + drawer mobile | Selesai |
| Karya pilihan (6 proyek, bento) | Selesai. 12 Okt 2026: TradeX diganti Taskify + studi kasus (user flow, keputusan UI/UX, teknologi, galeri layar) dan label "Status: Active" |
| Tentang + statistik + sertifikat Oracle + proses desain Satya Pet + keahlian | Selesai |
| Perjalanan (linimasa 4 item) | Selesai |
| Kerja sama (3 kartu, tanpa harga) | Selesai |
| Kontak (email besar, WA, LinkedIn, form) | Jalan, form masih `mailto:` |
| Footer | Selesai |
| Unduh CV (PDF) | Selesai |
| Toggle tema gelap/terang (Must di PRD) | Belum ada, situs gelap saja |

## Risiko utama
1. **Deploy otomatis baru disambungkan (13 Okt 2026).** Vercel `ezaefrizal` kini terhubung ke repo GitHub esayoef/portfolio-eza (branch `main`, root directory `portfolio`, preset Vite). Perlu dibuktikan dengan push pertama.
2. **Dokumen sudah sesuai hasil (12 Okt 2026).** Bos memutuskan desain gelap yang live jadi acuan; PRD dan Design-Spec diperbarui ke v0.2.
3. **Font dari `db.onlinewebfonts.com`.** Lisensi "Helvetica Neue ME" belum jelas dan bergantung pada server pihak ketiga.
4. **Tidak ada `<h1>`** di halaman. Nama di hero hanya `span`; buruk untuk SEO dan pembaca layar.

---

## David – Product Manager
**Sudah ada**
- PRD v0.1 (tujuan, metrik, user story, MoSCoW, milestone 4 minggu, 15 pertanyaan terbuka).
- Konten nyata dari CV sudah masuk ke situs, jadi sebagian besar pertanyaan terbuka praktis sudah terjawab.

**Belum**
- PRD belum diperbarui: masih placeholder, stack dan arah visual berbeda dari yang dibangun.
- Keputusan tertulis soal toggle tema (Must) yang tidak dibuat.
- Belum ada pengukuran metrik (tidak ada analitik).

**Langkah berikutnya**
1. Selesai 12 Okt 2026: dokumen ikut hasil (gelap, React), PRD v0.2 sudah ditulis.
2. Perbarui PRD ke v0.2 sesuai keputusan itu, tandai pertanyaan terbuka yang sudah terjawab.
3. Tetapkan target rilis "v1 final" (domain, form, QA).

## Eva – UI/UX Designer
**Sudah ada**
- Design-Spec v0.1 lengkap (token, tipografi, grid, komponen & state, a11y) dan `mockup.html` bertema "Meja Kerja Editorial" krem.
- Arah visual yang akhirnya dibangun: hitam/krem, aksen oranye `#ff5b2e`, Helvetica Neue, motion scroll-driven. Ini tidak ada di Design-Spec.

**Belum**
- Design-Spec untuk tema gelap yang dipakai sekarang (token, tipografi, state komponen).
- File Figma (direncanakan di spec, tidak ditemukan di folder).
- Pengganti font berlisensi jelas bila Helvetica Neue dilepas.

**Langkah berikutnya**
1. Setelah keputusan David, tulis Design-Spec v0.2 yang sesuai situs live.
2. Usulkan font pengganti (mis. Inter Tight / Geist, self-host) atau pastikan lisensinya.
3. Review cepat hierarki heading dan kontras teks `cream/50–60` di atas `#0c0c0c`.

## Nexon – Front End Developer
**Sudah ada**
- `src/App.tsx` (hero, navbar, drawer mobile), `src/Sections.tsx` (semua section), `src/scroll.ts`, `src/index.css`.
- Reveal on scroll, parallax berbasis CSS scroll-driven animation, `prefers-reduced-motion` dihormati.
- Gambar `loading="lazy"`, sebagian sudah WebP. Meta OG/Twitter, canonical, `lang="id"`.

**Belum**
- Tidak ada `<h1>` (lihat risiko 4).
- Tidak ada skip link; drawer mobile belum menjebak fokus dan belum bisa ditutup dengan Esc.
- Toggle tema belum ada.
- Validasi pesan form (spec: wajib, min. 20 karakter) belum ada; `role="alert"` menempel permanen di teks bantuan email.
- Gambar besar masih PNG (`eza-cutout.png` 327 KB, `satya-sketch.png` 293 KB, `wijna-wireframe.png` 296 KB, `satya-pet.png` 243 KB).
- Nama paket di `package.json` masih `marcus-bennet` (sisa template).
- Belum ada `robots.txt`, `sitemap.xml`, JSON-LD `Person` (live: 404).

**Langkah berikutnya**
1. Tambah `<h1>` tersembunyi/visual di hero, skip link, Esc + focus trap di drawer.
2. Konversi PNG besar ke WebP/AVIF.
3. Tambah `robots.txt`, `sitemap.xml`, JSON-LD; rapikan nama paket.

## Davie – Back End Developer
**Sudah ada**
- Tidak ada backend; situs statis. Form kontak membuka aplikasi email pengunjung (`mailto:`).

**Belum**
- Pengiriman form sungguhan (PRD: Formspree/Web3Forms/serverless), honeypot, rate-limit.

**Langkah berikutnya**
1. Pasang Web3Forms atau Formspree (gratis, tanpa server), dengan honeypot.
2. Sambungkan state sukses/gagal sesuai UX copy di Design-Spec.

## Jarvis – Tester / QA
**Sudah ada**
- Belum ada pengujian tercatat: tidak ada test, laporan Lighthouse, atau hasil axe di folder.
- Dicek 11 Okt 2026: situs live 200 OK dan sama dengan build lokal; `robots.txt` dan `sitemap.xml` 404.

**Belum**
- Test plan, uji responsif (375/768/1024/1280/1536), uji keyboard & pembaca layar, Lighthouse.

**Langkah berikutnya**
1. Jalankan Lighthouse + axe di halaman live, catat skor dibanding target PRD (95/100/100/100).
2. Uji manual di ponsel nyata dan keyboard-only; laporkan bug ke Nexon.

## Andrew – Deployment / DevOps
**Sudah ada**
- Deploy ke Vercel via CLI (`.vercel/project.json`, project `ezaefrizal`), live di `ezaefrizal.vercel.app`.
- `.gitignore` sudah mengecualikan `.vercel` dan `.env*` (berisi token OIDC Vercel).
- 11 Okt 2026: `git init` di root `portfolio-eza` (branch `main`), commit pertama. `.gitignore` ditambah `node_modules`, `dist`, `*.tsbuildinfo`.
- 11 Okt 2026: dipublikasikan Bos lewat GitHub Desktop ke https://github.com/esayoef/portfolio-eza (`origin/main`), repo **private** (dicek di GitHub Desktop), laptop dan GitHub sinkron. Push berikutnya lewat GitHub Desktop (git CLI di laptop belum punya kredensial).

**Belum**
- Bukti deploy otomatis dari push pertama ke `main`.
- Domain kustom (`.com`/`.id`), header keamanan, analitik tanpa cookie (Plausible/Umami).

**Langkah berikutnya**
1. Sudah: Vercel tersambung ke GitHub 13 Okt 2026 (root `portfolio`). Setiap Push origin ke `main` otomatis live. Deploy manual CLI kini dijalankan dari folder root `portfolio-eza`, bukan dari `portfolio/`.
2. Domain: pakai `ezaefrizal.vercel.app` dulu (keputusan Bos 12 Okt 2026).
3. Aktifkan analitik ringan.
