# Personal Digital CV — Azzahra Eka Oktaviana

Website **Personal Digital CV** interaktif dengan konsep visual **Network Operations Center (NOC)** beraksen *pink neon* dan animasi topologi jaringan. Dirancang khusus untuk menampilkan portofolio akademik, praktik kerja industri, organisasi, proyek rekayasa telekomunikasi/IoT, serta kesiapan karier sebagai **Telecom Engineer** dan **Health, Safety, and Environment (HSE)** di industri energi (Pertamina / ExxonMobil).

## Fitur Utama
- **Day & Night NOC Mode:** Tombol pengubah tema terang (Day Mode) dan gelap (Night Mode) yang tersimpan otomatis di `localStorage`.
- **Interactive Network Canvas:** Animasi *node* dan garis koneksi jaringan dinamis pada bagian Hero.
- **Typing Effect Terminal:** Animasi ketik peran profesional secara bergantian.
- **Sticky Navigation & Mobile Drawer:** Navigasi responsif dengan indikator bagian aktif (*scrollspy*) dan menu hamburger untuk perangkat seluler.
- **Scroll Reveal & Animated Skill Bars:** Animasi kemunculan elemen serta batang progres kompetensi saat halaman digulir.
- **Filter Kategori Proyek:** Penyaringan proyek berdasarkan kategori (*Semua*, *Telecom & Network*, *IoT & Embedded*, *Web & System*).
- **Direct Mailto Integration:** Formulir kontak yang langsung menyusun subjek dan isi pesan ke aplikasi email pengguna (`mailto:raraazahra.102@gmail.com`).
- **Aksesibilitas & SEO Dasar:** Dilengkapi *skip-to-content link*, navigasi keyboard yang jelas, atribut `aria-*`, teks alternatif gambar, serta tag meta SEO & Open Graph.

## Teknologi yang Digunakan
- **HTML5** (Semantik & SEO-friendly)
- **CSS3** (Custom Properties / CSS Variables, Flexbox, CSS Grid, Media Queries)
- **JavaScript (ES6+ Murni / Vanilla JS)** (Canvas API, Intersection Observer API, DOM Manipulation)
- **CDN Gratis:**
  - [Google Fonts](https://fonts.google.com/) (`Plus Jakarta Sans` & `JetBrains Mono`)
  - [Font Awesome 6 Free](https://fontawesome.com/) (Ikon antarmuka)

## Struktur Folder
```text
digital-cv-azzahra/
├── index.html          # Struktur utama halaman Digital CV
├── style.css           # Gaya visual Day/Night NOC Mode, layout responsif, dan animasi
├── script.js           # Logika interaktif (canvas node, typing, filter proyek, mailto, theme toggle)
├── README.md           # Dokumentasi proyek
└── assets/
    └── foto.jpg        # Foto profil Azzahra Eka Oktaviana