# Design Spec – Portofolio Eza Efrizal

Versi 0.2 (disetujui Bos 12 Okt 2026) · 12 Oktober 2026 · Eva (UI/UX)
Perubahan dari v0.1: konsep "Meja Kerja Editorial" krem diganti dengan desain gelap yang sudah live. Sumber nilai: `portfolio/src/index.css` dan `Sections.tsx`.

## 1. Konsep visual: "Editorial Gelap"
Seperti sampul majalah malam: latar hitam pekat, teks krem, satu aksen oranye yang dipakai hemat. Tipografi sangat besar memberi karakter, foto dan layar proyek menjadi pusat perhatian, dan gerak mengikuti scroll supaya halaman terasa hidup tanpa ramai.

## 2. Token
### 2.1 Warna (satu tema, gelap)
| Token | Nilai | Fungsi |
|---|---|---|
| `ink` | `#0c0c0c` | Latar halaman |
| `panel` | `#151515` | Kartu proyek, kartu proses |
| `cream` | `#efeee9` | Teks utama, garis (dengan opasitas) |
| `cream/70` | krem 70% | Paragraf |
| `cream/55` | krem 55% | Meta, label |
| `cream/15` | krem 15% | Garis pemisah, border |
| `accent` | `#ff5b2e` | Hover, tautan aktif, tombol utama, nomor langkah |
| status | `#4ade80` | Titik "Status: Active" |
| error | `#ff8f86` | Pesan error formulir |

Catatan kontras: `cream/55` dan `cream/60` di atas `#0c0c0c` perlu dicek ulang (target ≥ 4,5:1 untuk teks kecil).

### 2.2 Tipografi
- Satu keluarga: **Helvetica Neue** (saat ini dari onlinewebfonts, lisensi perlu dipastikan; usulan pengganti self-host: Inter Tight atau Geist).
- Skala berbasis viewport untuk judul: nama hero 16vh (HP) sampai 26vh, judul section 12vw (HP) / 7vw / 6vw, wordmark footer 11–12,5vw.
- Isi 16–18 px, meta 14 px, label 12 px.

### 2.3 Bentuk
- Kartu konten: `rounded-2xl`. Tag dan status: pill penuh. Tombol dan elemen lain: persegi (tanpa radius).
- Border tipis `cream/10` di kartu, berubah `accent/60` saat hover kalau kartunya bisa diklik.

### 2.4 Gerak
| Gerak | Detail |
|---|---|
| Masuk hero | Fade, rise, garis tergambar dari kiri, bertahap 300–1550 ms |
| Nama berjalan | Marquee 30 dtk, berhenti bila reduced motion |
| Scroll hero | Nama naik, potret mengecil, hero meredup (CSS scroll-driven) |
| Reveal | `up` (naik 48 px), `fade`, `scale`, `rise` (teks muncul dari balik masker), `line` |
| Tentang | Pernyataan menyala per kata saat dibaca |
| Perjalanan | Garis linimasa terisi oranye saat dibaca |
| Hover kartu | Gambar zoom 1,03, panah berputar 45° |
| Reduced motion | Semua animasi non-esensial mati, konten langsung tampil |

## 3. Layout
- Lebar maks 1400 px, gutter 24 px (HP) / 40 px (desktop), jarak antar-section 96–128 px.
- Grid 12 kolom di desktop untuk Karya (7/5, 5/7, lalu pita penuh) dan studi kasus (5/7). HP: satu kolom sesuai urutan baca.

## 4. Komponen
| Komponen | Catatan |
|---|---|
| Navbar | Desktop: logo "Eza", tahun, kolom tautan section, kolom kontak; setelah 75% hero jadi bar satu baris dengan blur. HP: hamburger yang berubah jadi X, drawer kanan dengan tautan besar |
| Kartu proyek (WorkTile) | Gambar, meta "jenis, stack", judul, ringkasan, panah. Bisa jadi tautan. Opsi label status |
| Label status | Pill gelap blur, titik hijau berdenyut, teks "Status: Active" |
| Studi kasus | Header + tombol aksen, langkah bernomor, daftar keputusan, chip teknologi, galeri |
| Statistik | Angka besar di atas label, 2 kolom (HP) / 4 kolom |
| Linimasa | Garis kiri, titik, periode, peran, organisasi, catatan |
| Formulir | Garis bawah saja, label di atas, fokus berubah oranye, error di bawah input |
| Tombol utama | Persegi, latar `accent`, teks `ink`, panah bergeser saat hover |

## 5. Aksesibilitas (perlu dilengkapi)
- Tambah `<h1>` (nama di hero sekarang hanya teks dekoratif).
- Skip link, Esc dan focus trap di drawer HP.
- `role="alert"` hanya saat ada error.
- Cek kontras teks redup.

## 6. Yang tidak dipakai lagi dari v0.1
Tema terang krem, font Fraunces/Instrument Sans/JetBrains Mono, warna sage/butter/terakota, shadow cetak offset, navbar pil mengambang, stiker miring, bingkai foto arch, toggle tema.
