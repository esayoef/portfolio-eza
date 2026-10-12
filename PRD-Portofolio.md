# PRD – Website Portofolio Eza Efrizal

Versi 0.2 (disetujui Bos 12 Okt 2026) · 12 Oktober 2026 · David (PM)
Perubahan dari v0.1: placeholder diganti konten asli, arah visual dan stack disesuaikan dengan situs yang sudah live, pertanyaan terbuka yang sudah terjawab ditandai.

## 1. Ringkasan produk
Website satu halaman berbahasa Indonesia untuk **Eza Efrizal, Front-End Developer di Semarang** (Teknik Informatika UKSW). Isinya karya pilihan, latar belakang, perjalanan karier, dan cara bekerja sama. Satu tindakan utama: **menghubungi Eza** (email, WhatsApp, LinkedIn) atau mengunduh CV.

- Live: https://ezaefrizal.vercel.app
- Arah desain: **editorial gelap**, hitam dan krem dengan satu aksen oranye, tipografi besar, gerak berbasis scroll.

## 2. Tujuan dan metrik
| Tujuan | Metrik | Target |
|---|---|---|
| Mendapat peran Front-End atau proyek freelance | Klik email/WhatsApp/LinkedIn + unduh CV | Diukur setelah analitik aktif |
| Menampilkan karya | Klik kartu proyek / "Coba akun demo" Taskify | ≥ 35% sesi |
| Kesan pertama cepat | LCP | ≤ 2,0 dtk (4G) |
| Kualitas teknis | Lighthouse (Perf/A11y/SEO/BP) | ≥ 95 / 100 / 100 / 100 |

## 3. Pengunjung
1. Perekrut dan HR: ringkasan peran, pengalaman, dan CV dalam < 1 menit.
2. Calon klien freelance: bukti karya dan cara menghubungi.
3. Rekan dan kolaborator: kualitas kerja dan proses.
4. Pengunjung dari ponsel (dominan).

## 4. Section dan status
| Section | Isi | Status |
|---|---|---|
| Hero | Nama berjalan (marquee) di belakang potret cutout, parallax, info peran dan kota | Live |
| Navbar | Desktop: kolom tautan + kontak, berubah jadi bar ringkas saat scroll. Mobile: drawer kanan | Live |
| Karya pilihan | 6 proyek bento: Satya Pet, Arsip DAR UKSW, Website Wijna, Info RPL UKSW, Taskify, FTI FOOD. Label "Status: Active" untuk proyek yang masih dipakai | Live |
| Studi kasus Taskify | User flow 6 langkah, keputusan UI/UX, teknologi, galeri layar | Live |
| Tentang | Pernyataan yang menyala per kata, statistik (IPK, KP, jurnal, sertifikasi), sertifikat Oracle, proses desain Satya Pet, keahlian | Live |
| Perjalanan | Linimasa 4 item, garis terisi saat dibaca | Live |
| Kerja sama | Full-time/kontrak, freelance website, UI/UX (tanpa harga) | Live |
| Kontak | Email besar + salin, WhatsApp, LinkedIn, formulir | Live, formulir masih membuka aplikasi email |
| Footer | Wordmark, ©, kembali ke atas | Live |
| Unduh CV | PDF | Live |

## 5. Prioritas berikutnya (MoSCoW)
| Fitur | Prioritas | Catatan |
|---|---|---|
| `<h1>`, skip link, Esc + focus trap di drawer | Must | Aksesibilitas dan SEO |
| Formulir terkirim sungguhan (Web3Forms/Formspree) + honeypot | Must | Davie |
| `robots.txt`, `sitemap.xml`, JSON-LD Person | Must | Nexon |
| Gambar PNG besar ke WebP/AVIF | Should | Performa |
| Font berlisensi jelas, self-host | Should | Ganti Helvetica Neue dari server pihak ketiga |
| Analitik tanpa cookie | Should | Andrew |
| Deploy otomatis dari GitHub | Should | Menunggu jawaban Bos |
| Toggle tema terang | Won't (v1) | Diganti keputusan: gelap saja |
| Dwibahasa ID/EN, blog | Could | Tahap 2 |

## 6. Kebutuhan non-fungsional
Tetap seperti v0.1 (performa, SEO, WCAG 2.1 AA, responsif mobile-first, privasi, keamanan), dengan catatan: tema hanya gelap, jadi kontras diukur terhadap `#0c0c0c` dan `#151515`.

## 7. Stack dan hosting (sesuai yang dipakai)
- React 19 + Vite + Tailwind CSS 4 + TypeScript, ikon lucide-react.
- Hosting Vercel (project `ezaefrizal`), domain `ezaefrizal.vercel.app` (keputusan Bos 12 Okt 2026: dipakai dulu).
- Kode di GitHub privat `esayoef/portfolio-eza`.
- Konten ditulis langsung di kode (`src/Sections.tsx`).

## 8. Pertanyaan terbuka
| # | Pertanyaan | Status |
|---|---|---|
| 1–4, 6, 8, 9 | Nama, profesi, sasaran, proyek, CV, kanal kontak, foto | Terjawab (ada di situs) |
| 7 | Tampilkan harga layanan? | Terjawab: tidak |
| 11 | Tema default | Terjawab: gelap saja |
| 13 | Domain | Terjawab: vercel.app dulu |
| 12 | Versi bahasa Inggris? | Terbuka |
| 14 | Testimoni? | Terbuka |
| – | Deploy otomatis dari GitHub? | Ditanyakan lagi 13 Okt |
