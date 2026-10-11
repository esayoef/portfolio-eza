# PRD – Website Portofolio Pribadi

Versi 0.1 · Disusun oleh Eva (UI/UX) berdasarkan brief David (PM) · Status: draf untuk review klien

> Semua nama, profesi, dan proyek memakai placeholder: **[Nama Kamu]**, **[Profesi]**, **[Proyek 1..N]**. Lihat bagian "Pertanyaan Terbuka".

## 1. Ringkasan Produk
Website satu halaman (single page) berbahasa Indonesia yang memperkenalkan **[Nama Kamu]**, **[Profesi]**, menampilkan karya pilihan, dan mengarahkan pengunjung ke satu tindakan: **menghubungi klien**. Arah desain: *editorial hangat* (kertas krem, tipografi serif besar, grid bento), sengaja berbeda dari referensi.

## 2. Riset Referensi (agyanatma.com) – ringkasan
Tanpa menyalin teks atau aset, temuan utamanya:
- Struktur: header tetap dengan 5 anchor bernomor (Pengalaman, Produk, Layanan, Tentang, Kontak) + CTA kontak; hero berisi pernyataan singkat dengan dua CTA.
- Urutan section: Pengalaman (linimasa karier) → Produk/proyek mandiri dengan indikator status → Layanan bertingkat dengan harga → Tentang (filosofi kerja) → Kontak (WhatsApp, email, LinkedIn + formulir).
- Gaya visual: minimalis, latar gelap/netral, banyak ruang kosong, penanda berbentuk belah ketupat dan panah (→ ↗), tipografi hierarkis.
- Nuansa: profesional namun personal; menyasar klien sekaligus rekan kerja.
- Kekuatan: alur jelas dan CTA konsisten. Kelemahan yang bisa dihindari: visual cenderung seragam antar-section, minim bukti visual proyek (gambar), dan hirarki nuansa merek lemah.

## 3. Perbedaan Desain yang Disengaja
| Aspek | Situs teman (temuan) | Desain kita |
|---|---|---|
| Nuansa | Gelap, netral, teknis | Terang-hangat (kertas krem) sebagai default, gelap sebagai pilihan |
| Warna | Monokrom/netral | Krem + tinta + aksen terakota, pendamping hijau sage dan kuning mentega |
| Tipografi | Sans hierarkis | Serif ekspresif (Fraunces) untuk judul + Instrument Sans untuk isi + JetBrains Mono untuk label |
| Layout | Daftar vertikal linear | Grid bento asimetris, hero terbagi dua kolom, kartu proyek bergambar |
| Navigasi | Header tetap, anchor bernomor | Pil mengambang di tengah atas (desktop), menu sheet di mobile; tanpa penomoran |
| Penanda | ◆ dan panah | Bentuk organik (blob/bintang-8), garis bergelombang, stiker miring kecil |
| Proyek | Daftar teks + status | Kartu visual besar dengan tag peran, tahun, hasil terukur |
| Layanan | Harga bertingkat | Kartu "Cara kerja sama" (tanpa harga publik; harga opsional, lihat pertanyaan terbuka) |
| Gerak | Halus | Reveal on scroll ringan, hover kartu miring tipis, hormati `prefers-reduced-motion` |

## 4. Tujuan & Metrik Keberhasilan
| Tujuan | Metrik | Target (3 bulan) |
|---|---|---|
| Menghasilkan kontak | Klik tombol kontak + kiriman formulir | ≥ 15 kontak/bulan |
| Menampilkan karya | Klik kartu proyek / studi kasus | ≥ 35% sesi |
| Kesan pertama cepat | LCP | ≤ 2,0 dtk (4G) |
| Keterlibatan | Rata-rata scroll depth | ≥ 60% |
| Kualitas teknis | Lighthouse (Perf/A11y/SEO/BP) | ≥ 95 / 100 / 100 / 100 |

## 5. Target Pengunjung
1. **Recruiter / HR** – butuh ringkasan pengalaman dan CV dalam < 1 menit.
2. **Calon klien (UMKM, startup)** – butuh bukti hasil, jenis layanan, cara menghubungi.
3. **Rekan sejawat / kolaborator** – ingin melihat kualitas kerja dan sudut pandang.
4. **Pengunjung dari media sosial (mobile)** – dominan membuka lewat ponsel, perhatian singkat.

## 6. User Stories
- Sebagai recruiter, saya ingin melihat profesi dan pengalaman inti di layar pertama agar cepat menilai kecocokan.
- Sebagai recruiter, saya ingin mengunduh CV (PDF) satu klik.
- Sebagai calon klien, saya ingin melihat 3–6 proyek terbaik beserta hasilnya agar yakin pada kualitasnya.
- Sebagai calon klien, saya ingin tahu layanan dan alur kerja sama agar tahu apa yang bisa dipesan.
- Sebagai calon klien, saya ingin menghubungi lewat WhatsApp atau formulir tanpa banyak isian.
- Sebagai pengunjung mobile, saya ingin halaman cepat dimuat dan mudah dibaca dengan satu tangan.
- Sebagai pengguna dengan preferensi tampilan, saya ingin berpindah tema gelap/terang dan pilihan saya diingat.
- Sebagai pengguna pembaca layar/keyboard, saya ingin bisa menavigasi seluruh halaman tanpa mouse.
- Sebagai pemilik situs, saya ingin mengganti konten proyek tanpa mengubah desain.

## 7. Fitur & Section (MoSCoW)
| Section / Fitur | Prioritas | Catatan |
|---|---|---|
| Navigasi pil + CTA "Hubungi" | Must | Anchor halus, skip link |
| Hero (nama, profesi, kalimat nilai, 2 CTA, foto) | Must | Foto potret atau ilustrasi placeholder |
| Karya Pilihan (3–6 kartu bento) | Must | Gambar, peran, tahun, hasil |
| Tentang (cerita singkat + fakta cepat) | Must | |
| Keahlian & perangkat | Must | Chip dikelompokkan |
| Kontak (WhatsApp, email, formulir) | Must | Formulir dengan validasi |
| Footer + tautan sosial | Must | |
| Toggle tema gelap/terang | Must | Ingat pilihan, ikuti OS |
| Perjalanan / Pengalaman (linimasa) | Should | |
| Cara Kerja Sama / Layanan | Should | |
| Unduh CV | Should | PDF |
| Halaman studi kasus per proyek | Should | Tahap 2 jika waktu terbatas |
| Testimoni | Could | Bila klien punya |
| Blog / catatan | Could | Tahap 2 |
| Dwibahasa ID/EN | Could | |
| Animasi kursor kustom, 3D | Won't | Tidak sebanding dengan performa |
| Sistem login / CMS kustom | Won't | Cukup file konten/MDX |

## 8. Kebutuhan Non-Fungsional
- **Performa:** LCP ≤ 2,0 dtk, CLS < 0,05, INP < 200 ms; gambar AVIF/WebP + `srcset`, lazy-load di bawah lipatan; font di-subset dan `display=swap`; total JS < 100 KB gzip.
- **SEO:** HTML semantik, satu `<h1>`, meta title/description, Open Graph + Twitter card, JSON-LD `Person`, `sitemap.xml`, `robots.txt`, URL kanonik, `lang="id"`.
- **Aksesibilitas (WCAG 2.1 AA):** kontras teks ≥ 4,5:1 (terverifikasi di Design-Spec), fokus terlihat, tap target ≥ 44×44 px, skip link, urutan fokus logis, label formulir dan pesan error terbaca pembaca layar, `prefers-reduced-motion` dihormati, teks alternatif gambar.
- **Responsif:** mobile-first; diuji di 375, 768, 1024, 1280, 1536 px; gutter 16 px di mobile.
- **Privasi:** analitik tanpa cookie (mis. Plausible/Umami); tidak ada pelacak pihak ketiga.
- **Keamanan:** formulir dengan honeypot + rate-limit, HTTPS, header keamanan dasar.
- **Peramban:** 2 versi terakhir Chrome, Safari, Firefox, Edge.

## 9. Rekomendasi Tech Stack & Hosting
- **Framework:** Astro (statis, JS minimal, mudah SEO) + CSS native/Tailwind memakai token dari Design-Spec. Alternatif: Next.js bila nanti butuh blog dinamis.
- **Konten:** file Markdown/MDX atau JSON di repo.
- **Formulir:** Formspree / Web3Forms / serverless function (Davie bila perlu backend).
- **Hosting:** Cloudflare Pages atau Vercel (CDN global, HTTPS otomatis, deploy dari Git). Domain `.com`/`.id`.
- **Analitik:** Plausible atau Umami.
- **Kualitas:** Lighthouse CI, axe-core, Playwright untuk uji dasar.

## 10. Milestone (estimasi 4 minggu)
| Minggu | Deliverable | PIC |
|---|---|---|
| 0 | Kickoff, jawaban pertanyaan terbuka, pengumpulan konten | David |
| 1 | PRD final, Design-Spec, mockup HTML disetujui; file Figma | Eva |
| 2 | Implementasi beranda + komponen, konten placeholder | Nexon |
| 3 | Konten asli, formulir, SEO, aksesibilitas, review desain | Nexon, Eva, Davie |
| 4 | UAT klien, perbaikan, peluncuran, analitik aktif | David |

## 11. Pertanyaan Terbuka untuk Klien
1. Nama lengkap dan nama panggilan yang ingin ditampilkan?
2. Profesi/posisi utama dan tagline satu kalimat?
3. Sasaran utama: mencari pekerjaan, klien freelance, atau keduanya?
4. Daftar 3–6 proyek terbaik: nama, peran, tahun, hasil/angka, tautan, dan gambar/tangkapan layar?
5. Perlu studi kasus mendalam per proyek atau cukup kartu ringkas?
6. Apakah ada pengalaman kerja/pendidikan yang ingin ditampilkan? Sertakan CV (PDF)?
7. Layanan apa yang ditawarkan? Tampilkan harga atau tidak?
8. Saluran kontak yang dipakai (WhatsApp, email, LinkedIn, GitHub/Behance/Dribbble, Instagram)?
9. Foto potret profesional tersedia? Jika tidak, pakai ilustrasi?
10. Preferensi warna/merek yang sudah ada (logo, warna favorit, hal yang tidak disukai)?
11. Tema default: terang (usulan) atau gelap?
12. Perlu bahasa Inggris juga?
13. Sudah punya domain? Preferensi hosting dan anggaran tahunan?
14. Ada testimoni atau logo klien yang boleh ditampilkan?
15. Batas waktu peluncuran yang diharapkan?
