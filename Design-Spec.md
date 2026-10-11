# Design Spec – Portofolio Pribadi

Versi 0.1 · Eva (UI/UX) → Nexon (front end) · Preview visual: `mockup.html`

## 1. Konsep Visual: "Meja Kerja Editorial"
Masalah pengguna: recruiter dan klien menilai dalam hitungan detik, dan portofolio gelap-minimalis terasa seragam. Solusinya: tampilan seperti halaman majalah di atas meja kerja, yaitu hangat, berkarakter, dan mudah dipindai.

**Moodboard dalam kata-kata**
- Kertas krem bertekstur halus, tinta hitam kecokelatan, satu aksen terakota yang berani.
- Judul serif besar dengan kontras tebal-tipis, diselingi satu kata bergaya miring.
- Kartu bento dengan sudut membulat besar dan warna latar berbeda (krem, sage, butter, terakota).
- Label kecil bergaya mesin ketik (monospace) seperti catatan di tepi halaman.
- Stiker miring kecil (mis. "Tersedia untuk proyek"), garis bergelombang sebagai pemisah.
- Foto/ilustrasi dalam bingkai berbentuk lengkung (arch) untuk karakter unik.
- Suasana: ramah, percaya diri, hangat; bukan korporat, bukan neon-tech.

**Alasan berbeda dari referensi:** terang-hangat vs gelap-netral; serif ekspresif vs sans polos; bento asimetris vs daftar vertikal; kartu proyek bergambar vs daftar teks; tanpa penomoran section dan tanpa ◆.

## 2. Design Tokens

### 2.1 Warna
| Token | Terang | Gelap | Fungsi |
|---|---|---|---|
| `--bg` | `#F6F1E7` | `#16140F` | Latar halaman |
| `--surface` | `#FFFDF8` | `#1F1C15` | Kartu, input |
| `--surface-2` | `#EDE5D4` | `#2A261D` | Kartu sekunder, chip |
| `--ink` | `#1B1A17` | `#F3EDDF` | Teks utama |
| `--muted` | `#5E584C` | `#B5AD9C` | Teks sekunder |
| `--line` | `#D9CFBB` | `#3A3528` | Garis, border |
| `--accent` | `#C2371A` | `#FF8A63` | Aksen, tautan, CTA |
| `--on-accent` | `#FFFFFF` | `#16140F` | Teks di atas aksen |
| `--sage` | `#DCE5D0` | `#2E3A2B` | Kartu bento hijau |
| `--butter` | `#F4E1A0` | `#4A4020` | Kartu bento kuning |
| `--focus` | `#1F4FD8` | `#8FB0FF` | Cincin fokus |
| `--error` | `#B3261E` | `#FF8F86` | Pesan error |
| `--success` | `#2F6B3A` | `#8FD39B` | Pesan sukses |

**Kontras (dihitung perkiraan WCAG):**
- `ink` di `bg` terang ≈ 15:1; `muted` di `bg` terang ≈ 6,2:1; `accent` di `bg` terang ≈ 4,8:1; `on-accent` di `accent` terang ≈ 5,4:1.
- Gelap: `ink` di `bg` ≈ 15:1; `muted` ≈ 8:1; `accent` ≈ 7,8:1; `on-accent` di `accent` ≈ 7,8:1.
- `ink` di atas `sage` dan `butter` (kedua mode) ≥ 7:1.
- Verifikasi ulang dengan alat kontras sebelum rilis.

### 2.2 Tipografi (Google Fonts)
| Peran | Font | Bobot |
|---|---|---|
| Display / judul | **Fraunces** (opsi `SOFT` 50, `opsz` otomatis) | 600, miring 500 |
| Isi / UI | **Instrument Sans** | 400, 500, 600 |
| Label / kode | **JetBrains Mono** | 500 |

Skala (mobile → desktop, `clamp`):
| Token | Ukuran | Line-height | Pemakaian |
|---|---|---|---|
| `--fs-display` | 44 → 96 px | 1,02 | H1 hero |
| `--fs-h2` | 32 → 56 px | 1,08 | Judul section |
| `--fs-h3` | 22 → 28 px | 1,2 | Judul kartu |
| `--fs-lg` | 18 → 20 px | 1,55 | Paragraf pembuka |
| `--fs-base` | 16 px | 1,65 | Isi |
| `--fs-sm` | 14 px | 1,5 | Meta |
| `--fs-xs` | 12 px (mono, huruf kapital, spasi 0,08em) | 1,4 | Label |

### 2.3 Spacing (basis 4 px)
`--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 128.
Jarak vertikal antar-section: 64 px (mobile), 96 px (tablet), 128 px (desktop).

### 2.4 Radius
`--r-sm` 8 · `--r-md` 16 · `--r-lg` 28 · `--r-pill` 999 · `--r-arch` `999px 999px 28px 28px` (bingkai foto).

### 2.5 Shadow
Gaya "cetak offset" (bukan blur lembut) agar khas.
- `--sh-1`: `0 1px 0 var(--line)`
- `--sh-2`: `4px 4px 0 var(--ink)` (kartu hover, tombol utama)
- `--sh-3`: `0 18px 40px -20px rgba(27,26,23,.35)` (menu mengambang)
Mode gelap: `--sh-2` memakai `var(--accent)` dengan opasitas 0,9.

### 2.6 Motion
`--ease` `cubic-bezier(.2,.7,.2,1)` · `--dur-1` 150 ms · `--dur-2` 300 ms · `--dur-3` 600 ms.

## 3. Grid & Breakpoint
| Nama | Lebar | Kolom | Gutter | Margin | Maks konten |
|---|---|---|---|---|---|
| xs (mobile) | 375–639 | 4 | 16 | 16 | fluid |
| sm | 640–767 | 4 | 20 | 24 | fluid |
| md (tablet) | 768–1023 | 8 | 24 | 32 | fluid |
| lg | 1024–1279 | 12 | 24 | 40 | 1024 |
| xl | 1280+ | 12 | 32 | 48 | 1200 |
Mobile-first; frame desain mobile 375, tablet 768, desktop 1440.

## 4. Komponen & State
| Komponen | Varian | Default | Hover | Focus | Disabled | Error | Loading |
|---|---|---|---|---|---|---|---|
| Button utama | pill, latar `accent` | teks `on-accent`, tinggi 48 | geser (-2,-2) + `sh-2` | cincin 3 px `focus` offset 2 | opasitas .5, tanpa shadow | – | spinner 16 px, teks "Mengirim…" |
| Button sekunder | outline `ink` 1.5 px | transparan | latar `surface-2` | sama | .5 | – | spinner |
| Link teks | garis bawah 2 px `accent` | `ink` | garis bawah menebal, panah bergeser 4 px | cincin fokus | – | – | – |
| Navbar pil | mengambang, `surface` + border | tinggi 56, tap 44 | item: latar `surface-2` | cincin fokus | – | – | – |
| Menu mobile (sheet) | layar penuh | tombol hamburger 44×44 | – | fokus terjebak di dalam sheet, Esc menutup | – | – | – |
| Toggle tema | tombol ikon, `aria-pressed` | ikon matahari/bulan | latar `surface-2` | cincin | – | – | – |
| Kartu proyek | gambar + meta + hasil | border `line`, `r-lg` | naik 4 px, `sh-2`, gambar zoom 1.03 | cincin pada seluruh kartu | – | – | skeleton `surface-2` berdenyut |
| Kartu bento info | warna `sage`/`butter`/`surface` | – | – | – | – | – | – |
| Chip keahlian | pill mono | latar `surface-2` | latar `accent` + `on-accent` (bila interaktif) | cincin | – | – | – |
| Stiker status | miring -6° | latar `butter` | goyang 4° | – | – | – | – |
| Linimasa item | titik + garis | – | – | – | – | – | – |
| Input / Textarea | label di atas, tinggi 48 | border `line` | border `ink` | border `focus` 2 px + cincin | latar `surface-2` | border + teks `error`, ikon, pesan | – |
| Form pesan | alert inline | – | – | – | – | `role="alert"` | sukses: `role="status"` |
| Footer | 3 kolom → 1 | – | – | – | – | – | – |
| Skip link | tersembunyi hingga fokus | – | – | tampil kiri atas | – | – | – |

**UX copy kunci**
- CTA utama: "Ayo ngobrol proyekmu" · sekunder: "Lihat karya".
- Navigasi: Karya, Tentang, Perjalanan, Kerja Sama, Kontak.
- Label form: "Nama", "Email", "Ceritakan proyekmu". Placeholder bukan pengganti label.
- Error: "Email belum valid. Contoh: nama@domain.com" · "Pesan wajib diisi, minimal 20 karakter."
- Sukses: "Terima kasih! Pesanmu sudah terkirim. Saya balas dalam 1–2 hari kerja."
- Gagal kirim: "Pesan belum terkirim. Coba lagi atau hubungi lewat WhatsApp."
- Empty state karya: "Karya baru sedang disiapkan. Sementara itu, lihat profil saya di [Platform]."

## 5. Struktur Halaman per Section
Urutan: Navbar → Hero → Karya Pilihan → Tentang → Keahlian → Perjalanan → Kerja Sama → Kontak → Footer.

### 5.1 Navbar
- Desktop: pil mengambang di tengah atas (lebar maks 720), logo monogram "[NK]" kiri, 5 tautan, toggle tema, tombol "Hubungi".
- Mobile: bilah atas 56 px: monogram, toggle tema, hamburger. Sheet layar penuh dengan tautan besar (serif 32 px).

### 5.2 Hero
- Desktop (12 kolom): kolom 1–7 teks; kolom 8–12 foto bingkai arch + stiker "Tersedia untuk proyek baru".
  - Label mono: "[Profesi] · [Kota]".
  - H1: "Halo, saya *[Nama Kamu]*. Saya membuat [hal yang dikerjakan] yang terasa manusiawi." (kata kunci miring + garis bawah bergelombang aksen).
  - Paragraf 1–2 kalimat, dua CTA, baris angka kecil (tahun pengalaman, proyek selesai).
- Mobile: urutan teks dulu, lalu foto (tinggi 320), CTA ditumpuk lebar penuh.

### 5.3 Karya Pilihan (bento)
- Desktop: grid 12 kolom: kartu besar [Proyek 1] (7 kolom × 2 baris), [Proyek 2] (5 kolom), [Proyek 3] (5 kolom), lalu baris [Proyek 4] (4), [Proyek 5] (4), kartu CTA "Lihat semua" (4, latar aksen).
- Tiap kartu: gambar 16:10, judul serif, tag peran, tahun, satu angka hasil.
- Mobile: satu kolom, gambar 4:3.

### 5.4 Tentang
- Desktop: 2 kolom; kiri paragraf cerita (maks 60 karakter/baris ≈ 600 px); kanan 3 kartu bento fakta cepat (lokasi, fokus, sedang dipelajari) + kutipan prinsip kerja.
- Mobile: tumpuk; kartu fakta bergulir 2 kolom.

### 5.5 Keahlian
- Tiga grup chip (Inti, Alat, Soft skill) dalam kartu `surface`. Mobile: grup ditumpuk.

### 5.6 Perjalanan
- Linimasa vertikal dengan garis di kiri; item: periode (mono), peran, organisasi, 1 kalimat dampak. Desktop: periode di kolom kiri 3, isi kolom kanan 9.

### 5.7 Kerja Sama
- Tiga kartu: "Proyek penuh", "Konsultasi", "Kolaborasi jangka panjang"; masing-masing deskripsi, hasil yang didapat, durasi umum. Harga tidak ditampilkan (menunggu keputusan klien).

### 5.8 Kontak
- Blok besar latar `ink` (terang) / `surface-2` (gelap), `r-lg`. Kiri: judul "Punya ide? Mari kita bahas." + tautan WhatsApp, email, LinkedIn. Kanan: formulir (Nama, Email, Pesan, tombol kirim). Mobile: tumpuk.

### 5.9 Footer
- Monogram, © tahun, tautan sosial, "Kembali ke atas". Catatan "Dibuat dengan [alat]" opsional.

## 6. Micro-interaction & Animasi
- Reveal on scroll: fade + naik 16 px, 600 ms, bertahap 80 ms antar-elemen (IntersectionObserver).
- Hover kartu: naik 4 px + `sh-2` + gambar zoom 1.03 (300 ms).
- Garis bawah bergelombang pada kata kunci hero tergambar saat dimuat (stroke-dashoffset, 900 ms).
- Stiker hero bergoyang pelan 6° (loop 6 detik).
- Pergantian tema: transisi warna 300 ms, ikon berputar 180°.
- Tombol: geser (-2,-2) ke posisi shadow saat hover, kembali saat ditekan.
- **Reduced motion:** matikan semua animasi non-esensial, tampilkan konten langsung.

## 7. Catatan Aksesibilitas
- `lang="id"`, landmark `header/nav/main/section/footer`, satu `h1`, hierarki heading berurutan.
- Skip link "Lewati ke konten utama" sebagai elemen fokus pertama.
- Urutan fokus mengikuti urutan visual; cincin fokus 3 px kontras ≥ 3:1 terhadap latar.
- Tap target ≥ 44×44 px; jarak antar-target ≥ 8 px.
- Tema: default mengikuti `prefers-color-scheme`, toggle manual disimpan; `aria-pressed` pada toggle.
- Gambar: `alt` deskriptif; dekorasi `alt=""`/`aria-hidden`.
- Formulir: `label` terhubung, `aria-describedby` untuk error, `role="alert"`, tidak mengandalkan warna saja (ikon + teks).
- Jangan menyampaikan informasi hanya lewat warna; tautan selalu bergaris bawah.
- Mode zoom 200% dan teks 16 px tanpa kehilangan konten; tidak ada scroll horizontal pada 375 px.

## 8. Struktur File/Frame Figma yang Disarankan
1. **Cover** – judul proyek, versi, status, tanggal, legenda warna status frame.
2. **Design System**
   - Colors (terang & gelap sebagai Variables mode), Typography (text styles), Spacing/Radius/Shadow (variables & effect styles), Grid.
   - Components (auto layout + variants): Button, Link, Navbar, Menu Sheet, Theme Toggle, Card Proyek, Card Bento, Chip, Sticker, Timeline Item, Input, Form Message, Footer. Setiap komponen punya variant property `State`: default/hover/focus/disabled/error/loading.
3. **Desktop (1440)** – Beranda terang, Beranda gelap, per section sebagai frame terpisah.
4. **Tablet (768)** – opsional, section kunci.
5. **Mobile (375)** – Beranda terang, gelap, menu sheet terbuka, formulir (error & sukses).
6. **Prototype Flow** – alur: Beranda → klik "Lihat karya" (scroll ke Karya) → klik kartu (halaman studi kasus, tahap 2) → klik "Hubungi" (scroll ke Kontak) → kirim formulir (sukses/error); toggle tema; buka/tutup menu mobile.
Penamaan layer: `Section/Hero`, `Comp/Button/Primary`. Cara impor cepat: buka `mockup.html` di peramban lalu gunakan plugin HTML-to-Figma, lalu rapikan menjadi komponen.
