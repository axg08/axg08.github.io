# Portfolio — Muhamad Alfaannurrofiq Rahmawan (`axg08.github.io`)

Official formal-yet-creative (SFW) portfolio website of **Muhamad Alfaannurrofiq Rahmawan** — Visual Communication Design (DKV) Student at FSRD Universitas Sebelas Maret (UNS), Illustrator, Graphic Designer, Writer & Video Editor.

- **Live URL:** `https://axg08.github.io`
- **Features:** Bilingual (`ID / EN`), `Dark / Light` theme toggle, filterable visual archive, interactive multi-page publication & 20-page comic reader (*Majalah Vox Veritas*, *Katalog Kostum*, *Komik Brokoli*), embedded YouTube short film showcase, SEO JSON-LD structured data.

---

## Cara Cepat Update Lokasi (1 Baris)

Kapan pun kamu berpindah domisili (misalnya dari **Surakarta** ke **Bogor** atau kota lain), kamu bisa langsung mengubahnya bahkan dari browser HP lewat web GitHub:

1. Buka file [`data/portfolio-data.js`](data/portfolio-data.js) di repositori GitHub.
2. Klik ikon pensil (**Edit this file**).
3. Ubah bagian **`config.currentLocation`** di baris paling atas:
   ```js
   currentLocation: {
     id: "Surakarta, Jawa Tengah",
     en: "Surakarta, Central Java, Indonesia",
   },
   ```
4. Klik **Commit changes** — GitHub Pages akan otomatis memperbarui situs dalam ~1 menit.

---

## Menambah Karya atau Film Baru

- **Karya Visual / Desain / Komik / Fotografi:** Simpan gambar teroptimasi (`.webp` / `.jpg`) di `assets/img/works/`, lalu tambahkan objek baru di array `works` pada `data/portfolio-data.js`.
- **Film Pendek YouTube:** Tambahkan objek baru di array `films` pada `data/portfolio-data.js` cukup dengan `youtubeId` dan keterangan bilingualnya.
