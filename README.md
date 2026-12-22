# Portfolio — Muhamad Alfaannurrofiq Rahmawan (`axg08.github.io`)

Official formal-yet-creative (SFW) portfolio website of **Muhamad Alfaannurrofiq Rahmawan** — Visual Communication Design (DKV) Student at FSRD Universitas Sebelas Maret (UNS), Illustrator, Graphic Designer, Writer & Video Editor.

- **Live URL:** `https://axg08.github.io`
- **Features:** Modern organic-wave UI (`Light` default + `Dark` mode toggle), Bilingual (`ID / EN`), inline expandable portfolio collections, native full-PDF viewer + interactive page-flip reader, full-screen cinema focus film player, SEO JSON-LD structured data.

---

## Struktur Folder Aset (Rapi per Kategori)

```text
assets/
├── favicon.svg
├── img/
│   ├── og-cover.jpg                         # Kartu preview Open Graph (sosmed/WA)
│   ├── profile/
│   │   └── portrait-hero.webp               # Foto profil utama di Hero
│   ├── personal/                            # Foto Pribadi (bagian Tentang Saya)
│   │   ├── ichirorenji-stage.webp
│   │   ├── uns-campus.webp
│   │   ├── brutalist-01.webp
│   │   ├── brutalist-02.webp
│   │   └── bromo.webp
│   └── portfolio/                           # Seluruh gambar karya per kategori
│       ├── editorial/
│       │   ├── flyer-eren.webp
│       │   ├── majalah/                     # Halaman pratinjau Majalah Vox Veritas
│       │   └── katalog/                     # Halaman pratinjau Katalog Kostum
│       ├── poster/                          # Karya Poster Film & Editorial
│       ├── komik/
│       │   └── brokoli/                     # 20 halaman Komik Brokoli
│       └── ilustrasi/                       # Ilustrasi 2D & Pixel Art per sub-kategori
│           ├── full-art/
│           ├── full-body/
│           ├── half-body/
│           ├── chibi/
│           ├── sketch/
│           └── maskot-ichika/
└── pdf/                                     # File PDF utuh per kategori
    ├── editorial/
    │   ├── majalah-smando-2024.pdf
    │   └── katalog-kostum.pdf
    └── komik/
        └── komik-brokoli.pdf
```

---

## Cara Cepat Update Lokasi (1 Baris)

1. Buka file [`data/portfolio-data.js`](data/portfolio-data.js).
2. Ubah bagian **`config.currentLocation`** di baris paling atas:
   ```js
   currentLocation: {
     id: "Surakarta, Jawa Tengah",
     en: "Surakarta, Central Java, Indonesia",
   },
   ```
3. Simpan / *Commit changes* ke branch `main`.

---

## Menambah Karya Bulanan Baru

1. Masukkan gambar karya (`.webp` / `.jpg` / `.png`) ke subfolder kategori yang sesuai di `assets/img/portfolio/<kategori>/`.
2. Jika berupa publikasi/komik PDF, simpan PDF-nya ke `assets/pdf/<kategori>/`.
3. Tambahkan entri baru pada array `works` (atau `films` untuk video YouTube) di [`data/portfolio-data.js`](data/portfolio-data.js).
