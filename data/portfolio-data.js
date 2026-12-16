/**
 * ============================================================================
 * PORTFOLIO DATA & QUICK CONFIG — MUHAMAD ALFAANNURROFIQ RAHMAWAN
 * ============================================================================
 * Panduan cepat update lokasi / status:
 * Cukup ubah nilai `currentLocation` di bawah ini (bisa langsung diedit di
 * GitHub web editor -> simpan/commit -> situs otomatis terbarui!).
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. QUICK UPDATE CONFIG (EDIT LOKASI & STATUS DI SINI)
  // --------------------------------------------------------------------------
  config: {
    currentLocation: {
      id: "Surakarta, Jawa Tengah",
      en: "Surakarta, Central Java, Indonesia",
    },
    originLocation: {
      id: "Bogor, Jawa Barat",
      en: "Bogor, West Java, Indonesia",
    },
    availabilityStatus: {
      id: "Terbuka untuk Kolaborasi & Proyek Kreatif",
      en: "Open for Creative Projects & Collaborations",
    },
    currentRoleBadge: {
      id: "Ketua Umum ICHIRORENJI UNS 2026",
      en: "Chairperson · ICHIRORENJI UNS 2026",
    },
    emailPrimary: "malfaar22@gmail.com",
    emailAcademic: "malfaar08@student.uns.ac.id",
    lastUpdated: "2026",
  },

  // --------------------------------------------------------------------------
  // 2. IDENTITAS & COPYWRITING BILINGUAL (ID / EN)
  // --------------------------------------------------------------------------
  ui: {
    id: {
      nav: {
        works: "Karya",
        films: "Film",
        about: "Tentang",
        experience: "Rekam Jejak",
        contact: "Kontak",
      },
      hero: {
        eyebrow: "S1 Desain Komunikasi Visual · FSRD UNS '25",
        roleLine: "Ilustrator, Desainer Grafis, Penulis & Video Editor",
        summary:
          "Mahasiswa Desain Komunikasi Visual Universitas Sebelas Maret (UNS) yang memadukan kekuatan bercerita dengan eksekusi visual ekspresif—mulai dari tata letak editorial, poster, ilustrasi 2D, pixel art, komik, hingga film pendek.",
        quoteLabel: "Persona & Filosofi",
        quote: "“Orang random yang numpang lewat.”",
        quoteSub:
          "Di balik keseriusan memimpin organisasi dan menyusun editorial, kreativitas DKV lahir dari keberanian berekspresi secara autentik.",
        ctaWorks: "Jelajahi Karya Pilihan",
        ctaContact: "Hubungi Saya",
        locationPrefix: "Berdomisili saat ini di",
        scrollHint: "Gulir untuk melihat karya",
      },
      stats: [
        { value: "04", label: "Bidang Keahlian Utama" },
        { value: "13", label: "Sub-Kompetensi Kreatif" },
        { value: "6+", label: "Pengalaman Organisasi" },
        { value: "DKV '25", label: "FSRD Universitas Sebelas Maret" },
      ],
      works: {
        sectionTag: "01 / Karya Pilihan",
        heading: "Eksplorasi Visual & Editorial",
        subheading:
          "Kurasi publikasi cetak, poster, ilustrasi 2D, pixel art, komik orisinal, dan fotografi yang dikerjakan secara mandiri maupun kolaboratif.",
        filters: [
          { id: "all", label: "Semua" },
          { id: "editorial", label: "Editorial & Desain" },
          { id: "poster", label: "Poster" },
          { id: "illustration", label: "Ilustrasi & Pixel Art" },
          { id: "comic", label: "Komik" },
          { id: "photography", label: "Fotografi" },
        ],
        viewWork: "Lihat Detail",
        readPublication: "Buka Halaman",
        readComic: "Baca Komik (20 Hal.)",
        pagesLabel: "Halaman",
      },
      films: {
        sectionTag: "02 / Audio-Visual & Film Pendek",
        heading: "Cerita dalam Gerak",
        subheading:
          "Karya film pendek dan dokumenter pendek mulai dari masa SMA hingga proyek kuliah DKV UNS.",
        playBtn: "Putar Video",
        watchYoutube: "Buka di YouTube",
        durationLabel: "Durasi",
      },
      about: {
        sectionTag: "03 / Tentang & DNA Kreatif",
        heading: "Bercerita Lewat Gambar, Tata Letak, & Gerak",
        bioParagraph1:
          "Lahir di Bogor pada 6 Juli 2007 dan kini menempuh pendidikan S1 Desain Komunikasi Visual di Fakultas Seni Rupa dan Desain (FSRD) Universitas Sebelas Maret, Surakarta.",
        bioParagraph2:
          "Saya aktif mengembangkan karya lintas medium—dari ilustrasi karakter, kartun, dan pixel art hingga desain grafis editorial, penulisan naskah, dan penyuntingan video. Berbekal rekam jejak kepemimpinan sejak SMP, Kepala Editor majalah sekolah Vox Veritas di SMA Indocement, hingga kini mengemban amanah sebagai Ketua Umum ICHIRORENJI UNS 2026.",
        hobbiesTitle: "Tiga Pilar Minat",
        hobbies: [
          {
            title: "Menggambar",
            desc: "Eksplorasi ilustrasi karakter, kartun, komik, hingga pixel art.",
          },
          {
            title: "Menulis",
            desc: "Merangkai ide cerita, narasi editorial, dan copywriting komunikatif.",
          },
          {
            title: "Mendesain",
            desc: "Mengolah pesan visual lewat publikasi editorial, katalog, poster, & grafis.",
          },
        ],
        skillsHeading: "4 Bidang Keahlian Utama",
        skillsSub: "13 sub-kompetensi visual, naratif, dan produksi audio-visual.",
        campusCaption1: "Panggung First Meeting · Ketua Umum ICHIRORENJI UNS",
        campusCaption2: "Universitas Sebelas Maret (UNS), Surakarta",
      },
      experience: {
        sectionTag: "04 / Pendidikan & Kepemimpinan",
        heading: "Rekam Jejak Akademik & Organisasi",
        eduTitle: "Riwayat Pendidikan",
        eduRange: "2013 – Kini",
        eduNoteTitle: "Profil Akademik Singkat",
        eduNotes: [
          { k: "Program Studi", v: "S1 Desain Komunikasi Visual" },
          { k: "Fakultas", v: "Seni Rupa dan Desain (FSRD UNS)" },
          { k: "Angkatan", v: "2025 — Aktif" },
          { k: "Fokus Karya", v: "Editorial, Ilustrasi 2D, Pixel Art & Video" },
        ],
        orgTitle: "Kepemimpinan & Editorial",
        orgRange: "6 Rekam Jejak",
      },
      contact: {
        sectionTag: "05 / Kontak & Tautan",
        heading: "Mari Berkolaborasi",
        subheading:
          "Terbuka untuk diskusi proyek desain grafis, ilustrasi SFW, editorial, produksi video, kolaborasi kampus, maupun peluang magang kreatif.",
        primaryEmailLabel: "Email Utama",
        academicEmailLabel: "Email Akademik UNS",
        academicMeta: "S1 Desain Komunikasi Visual · FSRD UNS",
        locationLabel: "Lokasi Saat Ini",
        originLabel: "Asal Daerah",
        copyBtn: "Salin Email",
        copiedBtn: "Tersalin!",
        sendEmailBtn: "Kirim Email",
        socialsTitle: "Ekosistem & Kanal Publik",
        footerNote:
          "Dirancang dan dikurasi untuk portofolio profesional & kreatif (SFW).",
      },
      modal: {
        role: "Peran",
        year: "Tahun",
        medium: "Kategori / Medium",
        credit: "Kredit",
        close: "Tutup",
        prevPage: "Halaman Sebelumnya",
        nextPage: "Halaman Berikutnya",
        pageOf: "dari",
        prevItem: "Karya Sebelumnya",
        nextItem: "Karya Berikutnya",
      },
    },

    en: {
      nav: {
        works: "Works",
        films: "Films",
        about: "About",
        experience: "Experience",
        contact: "Contact",
      },
      hero: {
        eyebrow: "B.Des. Visual Communication Design · FSRD UNS '25",
        roleLine: "Illustrator, Graphic Designer, Writer & Video Editor",
        summary:
          "Visual Communication Design undergraduate at Universitas Sebelas Maret (UNS) blending narrative craft with expressive visual execution—spanning editorial publications, posters, 2D illustration, pixel art, comics, and short films.",
        quoteLabel: "Creative Ethos",
        quote: "“Just a random passerby leaving a mark.”",
        quoteSub:
          "Behind leading student organizations and editorial boards, great visual design is born from authentic creative expression.",
        ctaWorks: "Explore Selected Works",
        ctaContact: "Get in Touch",
        locationPrefix: "Currently based in",
        scrollHint: "Scroll to explore works",
      },
      stats: [
        { value: "04", label: "Core Creative Disciplines" },
        { value: "13", label: "Creative Sub-Competencies" },
        { value: "6+", label: "Leadership Track Records" },
        { value: "DKV '25", label: "FSRD Universitas Sebelas Maret" },
      ],
      works: {
        sectionTag: "01 / Selected Works",
        heading: "Visual & Editorial Archive",
        subheading:
          "A curated collection of print publications, posters, 2D illustrations, pixel art, original comics, and photography crafted solo and collaboratively.",
        filters: [
          { id: "all", label: "All Works" },
          { id: "editorial", label: "Editorial & Design" },
          { id: "poster", label: "Posters" },
          { id: "illustration", label: "2D Art & Pixel Art" },
          { id: "comic", label: "Comic" },
          { id: "photography", label: "Photography" },
        ],
        viewWork: "Inspect Work",
        readPublication: "Flip Pages",
        readComic: "Read Comic (20p)",
        pagesLabel: "Pages",
      },
      films: {
        sectionTag: "02 / Audio-Visual & Short Films",
        heading: "Stories in Motion",
        subheading:
          "Narrative short films and documentary storytelling produced from high school through Visual Communication Design studies at UNS.",
        playBtn: "Play Film",
        watchYoutube: "Watch on YouTube",
        durationLabel: "Runtime",
      },
      about: {
        sectionTag: "03 / About & Creative DNA",
        heading: "Storytelling Through Art, Layout, & Motion",
        bioParagraph1:
          "Born in Bogor on July 6, 2007, and currently pursuing a Visual Communication Design degree at the Faculty of Art and Design (FSRD), Universitas Sebelas Maret, Surakarta.",
        bioParagraph2:
          "My practice bridges illustration, cartooning, pixel art, editorial graphic design, copywriting, and video editing. Backed by years of student leadership—from Head Editor of Vox Veritas school magazine at SMA Indocement to currently serving as Chairperson of ICHIRORENJI UNS 2026.",
        hobbiesTitle: "Three Creative Pillars",
        hobbies: [
          {
            title: "Drawing",
            desc: "Exploring character illustration, cartoon styles, comics, and pixel art.",
          },
          {
            title: "Writing",
            desc: "Crafting story concepts, editorial narratives, and clear copywriting.",
          },
          {
            title: "Designing",
            desc: "Shaping visual communication across magazines, catalogs, posters, and graphics.",
          },
        ],
        skillsHeading: "4 Core Creative Disciplines",
        skillsSub: "13 specialized competencies spanning visual art, editorial, and video production.",
        campusCaption1: "First Meeting Stage · Chairperson of ICHIRORENJI UNS",
        campusCaption2: "Universitas Sebelas Maret (UNS), Surakarta",
      },
      experience: {
        sectionTag: "04 / Education & Leadership",
        heading: "Academic & Organizational Track Record",
        eduTitle: "Education",
        eduRange: "2013 – Present",
        eduNoteTitle: "Academic Snapshot",
        eduNotes: [
          { k: "Major", v: "B.Des. Visual Communication Design" },
          { k: "Faculty", v: "Faculty of Art and Design (FSRD UNS)" },
          { k: "Cohort", v: "2025 — Active" },
          { k: "Focus Areas", v: "Editorial, 2D Illustration, Pixel Art & Video" },
        ],
        orgTitle: "Leadership & Editorial",
        orgRange: "6 Track Records",
      },
      contact: {
        sectionTag: "05 / Contact & Ecosystem",
        heading: "Let's Build Something Visual",
        subheading:
          "Open for graphic design projects, SFW 2D illustrations, editorial layouts, video editing, creative collaborations, and internship opportunities.",
        primaryEmailLabel: "Primary Email",
        academicEmailLabel: "University Email",
        academicMeta: "B.Des. Visual Communication Design · FSRD UNS",
        locationLabel: "Current Location",
        originLabel: "Hometown",
        copyBtn: "Copy Email",
        copiedBtn: "Copied!",
        sendEmailBtn: "Send Email",
        socialsTitle: "Public Channels & Profiles",
        footerNote:
          "Designed and curated as a formal-yet-creative SFW portfolio.",
      },
      modal: {
        role: "Role",
        year: "Year",
        medium: "Category / Medium",
        credit: "Credits",
        close: "Close",
        prevPage: "Previous Page",
        nextPage: "Next Page",
        pageOf: "of",
        prevItem: "Previous Work",
        nextItem: "Next Work",
      },
    },
  },

  // --------------------------------------------------------------------------
  // 3. 4 CORE SKILLS MATRIX
  // --------------------------------------------------------------------------
  skills: [
    {
      id: "art",
      accent: "red",
      icon: "brush",
      title: { id: "Gambar", en: "Visual Art & Character" },
      subtitle: { id: "Visual Art & Character", en: "Illustration & Sprite Craft" },
      tags: {
        id: ["Ilustrasi", "Kartun", "Pixel Art"],
        en: ["2D Illustration", "Cartoon", "Pixel Art"],
      },
    },
    {
      id: "design",
      accent: "blue",
      icon: "grid",
      title: { id: "Desain", en: "Visual Communication" },
      subtitle: { id: "Visual Communication", en: "Editorial, Print & Graphic" },
      tags: {
        id: ["Desain Grafis", "Poster", "Video Thumbnail"],
        en: ["Graphic Design", "Poster Design", "Video Thumbnail"],
      },
    },
    {
      id: "writing",
      accent: "amber",
      icon: "pen",
      title: { id: "Menulis", en: "Editorial & Narrative" },
      subtitle: { id: "Editorial & Narrative", en: "Story & Copy Direction" },
      tags: {
        id: ["Copywriting", "Services", "Storytelling"],
        en: ["Copywriting", "Editorial Services", "Storytelling"],
      },
    },
    {
      id: "video",
      accent: "teal",
      icon: "film",
      title: { id: "Video Editor", en: "Audio-Visual Production" },
      subtitle: { id: "Audio-Visual Production", en: "Editing & Storytelling" },
      tags: {
        id: ["Clip", "Short Film", "Dokumenter", "Content Creation"],
        en: ["Clip Editing", "Short Film", "Documentary", "Content Creation"],
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 4. SELECTED WORKS (CURATED 100% SFW)
  // --------------------------------------------------------------------------
  works: [
    {
      id: "majalah-vox-veritas",
      category: "editorial",
      featured: true,
      aspect: "portrait",
      year: "2024",
      cover: "assets/img/pdf/majalah/p01.webp",
      pages: [
        { src: "assets/img/pdf/majalah/p01.webp", caption: { id: "Sampul Depan — The Creation (Vox Veritas)", en: "Front Cover — The Creation (Vox Veritas)" } },
        { src: "assets/img/pdf/majalah/p02.webp", caption: { id: "Susunan Redaksi Siswa & Salam Redaksi", en: "Editorial Masthead & Welcome Note" } },
        { src: "assets/img/pdf/majalah/p04.webp", caption: { id: "Daftar Isi — Tata Letak Editorial", en: "Table of Contents — Editorial Layout" } },
        { src: "assets/img/pdf/majalah/p14.webp", caption: { id: "Dokumentasi Kegiatan Sekolah", en: "School Activities Photo Spread" } },
        { src: "assets/img/pdf/majalah/p28.webp", caption: { id: "Kolase Peringatan Hari Besar Islam", en: "Editorial Event Collage" } },
        { src: "assets/img/pdf/majalah/p41.webp", caption: { id: "Rubrik Cerpen — Penyihir Cilik", en: "Fiction Feature — Penyihir Cilik" } },
        { src: "assets/img/pdf/majalah/p52.webp", caption: { id: "Fitur Visual — School Days In Style", en: "Visual Feature — School Days In Style" } },
        { src: "assets/img/pdf/majalah/p53.webp", caption: { id: "Profil Tim Redaksi Vox Veritas", en: "Vox Veritas Editorial Team Profile" } },
        { src: "assets/img/pdf/majalah/p54.webp", caption: { id: "Filosofi Logo & Sampul Belakang", en: "Logo Philosophy & Back Cover" } },
      ],
      totalPagesNote: "54",
      title: {
        id: "Majalah SMANDO 2024 — Vox Veritas",
        en: "SMANDO Magazine 2024 — Vox Veritas",
      },
      role: {
        id: "Kepala Editor, Editor & Desainer Tata Letak",
        en: "Head Editor, Editor & Layout Designer",
      },
      medium: {
        id: "Publikasi Editorial (54 Halaman · Pilihan 9 Halaman)",
        en: "Editorial Publication (54 Pages · 9 Highlighted Spreads)",
      },
      description: {
        id: "Publikasi majalah resmi SMA Indocement bertajuk 'The Creation'. Memimpin tim redaksi Vox Veritas dalam proses kurasi naskah, penyuntingan editorial, perancangan identitas visual, hingga tata letak 54 halaman penuh.",
        en: "Official 54-page school magazine of SMA Indocement titled 'The Creation'. Led the Vox Veritas editorial board across manuscript curation, editing, visual direction, and full publication layout.",
      },
    },
    {
      id: "katalog-kostum",
      category: "editorial",
      featured: true,
      aspect: "portrait",
      year: "2026",
      cover: "assets/img/pdf/katalog/p01.webp",
      pages: [
        { src: "assets/img/pdf/katalog/p01.webp", caption: { id: "Sampul Katalog — Summer Sale", en: "Catalog Cover — Summer Sale" } },
        { src: "assets/img/pdf/katalog/p02.webp", caption: { id: "Pengantar & Klasifikasi Tier Kostum", en: "Brand Overview & Tier System" } },
        { src: "assets/img/pdf/katalog/p03.webp", caption: { id: "Halaman Produk — Columbina (SR)", en: "Product Page — Columbina (SR)" } },
        { src: "assets/img/pdf/katalog/p05.webp", caption: { id: "Halaman Produk — Yor Forger (SR)", en: "Product Page — Yor Forger (SR)" } },
        { src: "assets/img/pdf/katalog/p09.webp", caption: { id: "Halaman Produk — Lucyna Kushinada", en: "Product Page — Lucyna Kushinada" } },
        { src: "assets/img/pdf/katalog/p11.webp", caption: { id: "Halaman Produk — Wise & Belle (SSR)", en: "Product Page — Wise & Belle (SSR)" } },
        { src: "assets/img/pdf/katalog/p13.webp", caption: { id: "Tata Letak Grid Multi-Produk", en: "Multi-Product Grid Layout" } },
        { src: "assets/img/pdf/katalog/p16.webp", caption: { id: "Sampul Belakang — New Arrival", en: "Back Cover — New Arrival" } },
      ],
      totalPagesNote: "16",
      title: {
        id: "Katalog Kostum — DokiDoki Summer Sale",
        en: "Costume Catalog — DokiDoki Summer Sale",
      },
      role: {
        id: "Desainer Tunggal (Konsep, Tata Letak & Visual)",
        en: "Solo Graphic Designer (Concept, Layout & Visuals)",
      },
      medium: {
        id: "Desain Katalog Editorial (16 Halaman · Pilihan 8 Halaman)",
        en: "Editorial Product Catalog (16 Pages · 8 Highlighted Pages)",
      },
      description: {
        id: "Proyek katalog produk kostum 16 halaman yang dikerjakan penuh secara mandiri—mencakup hirarki tipografi harga, sistem klasifikasi tier (SSR/SR/R/N), konsistensi warna per tema karakter, dan tata letak siap cetak.",
        en: "A 16-page costume product catalog produced entirely solo—featuring structured price typography, SSR/SR/R/N tier hierarchy, character-matched color systems, and print-ready grid layouts.",
      },
    },
    {
      id: "poster-malioboro",
      category: "poster",
      featured: true,
      aspect: "portrait",
      year: "2025",
      cover: "assets/img/works/poster-malioboro.webp",
      title: {
        id: "Poster Editorial — Malioboro Yogyakarta",
        en: "Editorial Poster — Malioboro Yogyakarta",
      },
      role: {
        id: "Desainer Grafis & Fotomanipulasi",
        en: "Graphic Designer & Photo Compositor",
      },
      medium: {
        id: "Poster Editorial · Fotografi & Tipografi",
        en: "Editorial Poster · Photography & Typography",
      },
      description: {
        id: "Eksplorasi poster editorial yang memadukan potret busana adat Jawa di Jalan Malioboro dengan tekstur manuskrip aksara Jawa, teknik sapuan kuas masking, dan tipografi serif klasik yang tegas.",
        en: "An editorial poster study combining Javanese traditional attire portraits on Malioboro Street with layered Javanese script textures, expressive brush-stroke masking, and tall editorial serif typography.",
      },
    },
    {
      id: "komik-brokoli",
      category: "comic",
      featured: true,
      aspect: "portrait",
      year: "2025",
      cover: "assets/img/pdf/brokoli/p01.webp",
      pages: Array.from({ length: 20 }, (_, i) => {
        const num = String(i + 1).padStart(2, "0");
        return {
          src: `assets/img/pdf/brokoli/p${num}.webp`,
          caption: {
            id: i === 0 ? "Sampul Komik — Brokoli" : `Halaman ${i + 1} dari 20`,
            en: i === 0 ? "Comic Cover — Brokoli" : `Page ${i + 1} of 20`,
          },
        };
      }),
      isComic: true,
      totalPagesNote: "20",
      title: {
        id: "Komik Orisinal — Brokoli (20 Halaman)",
        en: "Original Short Comic — Brokoli (20 Pages)",
      },
      role: {
        id: "Ilustrator & Penulis Naskah (Solo Production)",
        en: "Comic Artist & Story Writer (Solo Production)",
      },
      credit: {
        id: "Ide Cerita oleh Theresia · Gambar & Naskah oleh Muhamad Alfaannurrofiq R.",
        en: "Story Concept by Theresia · Art & Script by Muhamad Alfaannurrofiq R.",
      },
      medium: {
        id: "Komik Digital Berwarna · 20 Halaman Lengkap",
        en: "Full-Color Digital Comic · Complete 20 Pages",
      },
      description: {
        id: "Komik pendek slice-of-life penuh warna sepanjang 20 halaman yang dikerjakan penuh secara mandiri berdasarkan konsep cerita dari Theresia—berkisah tentang rasa syukur dan persahabatan anak sekolah lewat semangkuk brokoli.",
        en: "A complete 20-page full-color slice-of-life comic illustrated and scripted solo from a story concept by Theresia—telling a heartwarming school story about gratitude, empathy, and broccoli soup.",
      },
    },
    {
      id: "poster-geats",
      category: "poster",
      featured: true,
      aspect: "portrait",
      year: "2026",
      cover: "assets/img/works/poster-geats.webp",
      title: {
        id: "Poster Film — Kamen Rider Geats",
        en: "Key Visual Poster — Kamen Rider Geats",
      },
      role: {
        id: "Digital Imaging & Compositing",
        en: "Digital Imaging & Key Visual Compositing",
      },
      medium: {
        id: "Poster Sinematik · Photo Compositing",
        en: "Cinematic Key Visual · Photo Compositing",
      },
      description: {
        id: "Latihan komposisi poster sinematik dengan hierarki visual piramida, pencahayaan rim-light kontras, blending atmosfer kabut, dan integrasi lanskap kota malam.",
        en: "A theatrical key-visual compositing study utilizing pyramid focal hierarchy, rim-light color grading, atmospheric fog blending, and urban skyline integration.",
      },
    },
    {
      id: "art-migu-magic",
      category: "illustration",
      featured: true,
      aspect: "square",
      year: "2026",
      cover: "assets/img/works/art-migu-magic.webp",
      title: {
        id: "Astral Spell — Ilustrasi 2D",
        en: "Astral Spell — 2D Illustration",
      },
      role: {
        id: "Ilustrator 2D",
        en: "2D Illustrator",
      },
      medium: {
        id: "Digital Painting · Pencahayaan & Efek Partikel",
        en: "Digital Painting · Lighting & Particle Effects",
      },
      description: {
        id: "Eksplorasi ilustrasi karakter dengan efek cahaya magis dinamis, sapuan warna dingin-hangat, dan komposisi melingkar yang mengarahkan fokus mata ke pusat aksi.",
        en: "Character illustration exploring dynamic glowing magic trails, cool-to-warm bounce lighting, and circular motion lines drawing focus to the centerpiece.",
      },
    },
    {
      id: "art-sakura-tree",
      category: "illustration",
      featured: true,
      aspect: "landscape",
      year: "2026",
      cover: "assets/img/works/art-sakura-tree.webp",
      title: {
        id: "Di Bawah Pohon Sakura — Lanskap Ilustrasi",
        en: "Beneath the Blossom Tree — Environment Art",
      },
      role: {
        id: "Ilustrator Lingkungan",
        en: "Environment Illustrator",
      },
      medium: {
        id: "Digital Painting · Studi Atmosfer & Skala",
        en: "Digital Painting · Atmosphere & Scale Study",
      },
      description: {
        id: "Ilustrasi lingkungan bergaya painterly yang menonjolkan kedalaman kabut, kontras skala antara pohon raksasa dengan dua figur kecil, serta suasana tenang dan kontemplatif.",
        en: "A painterly landscape piece highlighting atmospheric fog depth, dramatic scale contrast between an ancient blossom tree and two resting figures, and tranquil storytelling.",
      },
    },
    {
      id: "art-pixel-farmer",
      category: "illustration",
      featured: true,
      aspect: "square",
      year: "2025",
      cover: "assets/img/works/art-pixel-farmer.webp",
      title: {
        id: "Petani Nusantara — Pixel Art",
        en: "Indonesian Farmer — Original Pixel Art",
      },
      role: {
        id: "Pixel Artist",
        en: "Pixel Artist",
      },
      medium: {
        id: "Pixel Art · Desain Karakter & Potret",
        en: "Pixel Art · Character & Portrait Study",
      },
      description: {
        id: "Karya pixel art orisinal bertema petani lokal bercaping dengan palet warna bumi, menggabungkan sprite penuh tubuh dan close-up ekspresi dalam satu komposisi.",
        en: "Original pixel art celebrating Indonesian rural imagery with a warm earthy palette, pairing a full-body sprite study with an expressive character close-up.",
      },
    },
    {
      id: "art-action-duel",
      category: "illustration",
      aspect: "landscape",
      year: "2026",
      cover: "assets/img/works/art-action-duel.webp",
      title: {
        id: "Clash of Blades — Adegan Aksi",
        en: "Clash of Blades — Dynamic Action Scene",
      },
      role: {
        id: "Ilustrator 2D",
        en: "2D Illustrator",
      },
      medium: {
        id: "Ilustrasi Aksi · Perspektif & Motion Blur",
        en: "Action Illustration · Perspective & Motion Blur",
      },
      description: {
        id: "Studi komposisi pertarungan berperspektif dinamis dari sudut bahu karakter, memanfaatkan garis gerak dan cahaya keemasan untuk membangun ketegangan adegan.",
        en: "Dynamic over-the-shoulder battle perspective utilizing speed blur, directional lighting, and dramatic depth-of-field cues.",
      },
    },
    {
      id: "art-space-universe",
      category: "illustration",
      aspect: "portrait",
      year: "2026",
      cover: "assets/img/works/art-space-universe.webp",
      title: {
        id: "Space Universe — Ilustrasi Editorial Kartun",
        en: "Space Universe — Editorial Cartoon Illustration",
      },
      role: {
        id: "Ilustrator Kartun",
        en: "Cartoon & Editorial Illustrator",
      },
      medium: {
        id: "Ilustrasi Buku / Kartun · Palet Cerah",
        en: "Book & Editorial Cartoon · Vibrant Palette",
      },
      description: {
        id: "Ilustrasi bergaya kartun ekspresif bertema imajinasi membaca dan penjelajahan antariksa—dirancang ramah untuk media literasi dan sampul buku anak/remaja.",
        en: "An expressive cartoon illustration capturing reading imagination and space exploration—crafted with playful shapes suited for educational and book cover media.",
      },
    },
    {
      id: "art-gaim-rider",
      category: "illustration",
      aspect: "portrait",
      year: "2026",
      cover: "assets/img/works/art-gaim-rider.webp",
      title: {
        id: "Studi Karakter — Kamen Rider Gaim",
        en: "Character Painting Study — Kamen Rider Gaim",
      },
      role: {
        id: "Ilustrator 2D",
        en: "2D Illustrator",
      },
      medium: {
        id: "Painterly Character Study",
        en: "Painterly Character Study",
      },
      description: {
        id: "Studi pewarnaan bergaya kuas ekspresif untuk armor logam dan aksen oranye-biru dengan latar gelap minimalis.",
        en: "Expressive brushwork study exploring metallic armor reflections and bold orange-cobalt contrast against a restrained charcoal backdrop.",
      },
    },
    {
      id: "photo-brutalist-02",
      category: "photography",
      featured: true,
      aspect: "landscape",
      year: "2025",
      cover: "assets/img/photos/brutalist-02.webp",
      title: {
        id: "Tetaplah Bernapas — Arsitektur Beton II",
        en: "Keep Breathing — Brutalist Concrete II",
      },
      role: {
        id: "Fotografi & Color Grading",
        en: "Photography & Color Grading",
      },
      medium: {
        id: "Fotografi Arsitektur & Moody Grading",
        en: "Architectural Photography & Moody Grading",
      },
      description: {
        id: "Eksplorasi garis repetitif beton brutalis yang dipadukan dengan siluet manusia dan tonal gelap-kehijauan bernuansa sinematik.",
        en: "Exploring repetitive brutalist concrete geometry paired with a human silhouette and moody desaturated cinematic grading.",
      },
    },
    {
      id: "photo-brutalist-01",
      category: "photography",
      aspect: "square",
      year: "2026",
      cover: "assets/img/photos/brutalist-01.webp",
      title: {
        id: "Siluet & Beton — Arsitektur Beton I",
        en: "Silhouette & Concrete — Brutalist Study I",
      },
      role: {
        id: "Fotografi & Color Grading",
        en: "Photography & Color Grading",
      },
      medium: {
        id: "Fotografi Potret Siluet · 1:1",
        en: "Silhouette Portrait Photography · 1:1",
      },
      description: {
        id: "Potret profil siluet di depan fasad beton bertekstur dengan komposisi negatif ruang yang tenang dan kontemplatif.",
        en: "A quiet profile silhouette framed against weathered concrete architecture, balancing negative space and warm-olive shadow tones.",
      },
    },
    {
      id: "photo-bromo",
      category: "photography",
      aspect: "portrait",
      year: "2024",
      cover: "assets/img/photos/bromo.webp",
      title: {
        id: "Kaldera Gunung Bromo",
        en: "Mount Bromo Caldera",
      },
      role: {
        id: "Dokumentasi Perjalanan & Visual",
        en: "Travel Visual & Color Editing",
      },
      medium: {
        id: "Fotografi Lanskap & Potret",
        en: "Landscape & Environmental Portrait",
      },
      description: {
        id: "Dokumentasi perjalanan dengan kontras warna langit biru cerah dan tekstur pasir vulkanik di kawasan Gunung Bromo.",
        en: "Environmental travel portrait contrasting crisp mountain skies with volcanic ridge textures across the Mount Bromo caldera.",
      },
    },
    {
      id: "art-streamer-room",
      category: "illustration",
      aspect: "landscape",
      year: "2026",
      cover: "assets/img/works/art-streamer-room.webp",
      title: {
        id: "Creator Desk Scene — Ilustrasi 16:9",
        en: "Creator Desk Scene — 16:9 Scene Illustration",
      },
      role: {
        id: "Ilustrator 2D",
        en: "2D Illustrator",
      },
      medium: {
        id: "Ilustrasi Scene 16:9 · Pencahayaan Interior",
        en: "16:9 Scene Illustration · Interior Lighting",
      },
      description: {
        id: "Ilustrasi adegan meja kreator digital dalam rasio layar lebar dengan pencahayaan pastel hangat dan detail ruang kerja.",
        en: "Widescreen digital creator scene illustration balancing warm ambient interior light, character pose, and clean desk composition.",
      },
    },
    {
      id: "art-rain-reflection",
      category: "illustration",
      aspect: "portrait",
      year: "2026",
      cover: "assets/img/works/art-rain-reflection.webp",
      title: {
        id: "After the Rain — Eksperimen Komposisi",
        en: "After the Rain — Compositional Study",
      },
      role: {
        id: "Ilustrator 2D",
        en: "2D Illustrator",
      },
      medium: {
        id: "Ilustrasi Atmosfer · Perspektif Terbalik",
        en: "Atmospheric Illustration · Inverted Framing",
      },
      description: {
        id: "Eksperimen framing terbalik dengan tekstur hujan tipis dan palet biru malam untuk menghadirkan nuansa melankolis.",
        en: "An inverted-gravity compositional experiment pairing fine rain textures and nocturnal blues for a quiet melancholic mood.",
      },
    },
    {
      id: "art-chibi-character",
      category: "illustration",
      aspect: "portrait",
      year: "2025",
      cover: "assets/img/works/art-chibi-character.webp",
      title: {
        id: "Desain Karakter Chibi — Full Body",
        en: "Chibi Character Design — Full Body",
      },
      role: {
        id: "Desainer Karakter",
        en: "Character Designer",
      },
      medium: {
        id: "Desain Chibi · Maskot & Aset Digital",
        en: "Chibi Character Sheet · Mascot & Asset",
      },
      description: {
        id: "Desain karakter bergaya chibi proporsional dengan siluet jelas dan palet warna serasi untuk kebutuhan maskot atau konten digital.",
        en: "Proportional full-body chibi character design featuring clear silhouette readability and cohesive pastel-accented color blocking.",
      },
    },
    {
      id: "design-flyer-eren",
      category: "editorial",
      aspect: "portrait",
      year: "2025",
      cover: "assets/img/works/design-flyer-eren.webp",
      title: {
        id: "Flyer Promosi Kostum — Tugas DKV",
        en: "Costume Promo Flyer — DKV Coursework",
      },
      role: {
        id: "Desainer Grafis (Tugas Kuliah DKV UNS)",
        en: "Graphic Designer (UNS DKV Coursework)",
      },
      medium: {
        id: "Flyer Promosi · Latihan Hirarki Informasi",
        en: "Promotional Flyer · Visual Hierarchy Exercise",
      },
      description: {
        id: "Latihan perancangan flyer promosi produk pada mata kuliah DKV UNS—melatih penempatan tipografi display, pemisahan paket harga, dan penonjolan detail produk.",
        en: "Promotional flyer exercise for UNS Visual Communication Design coursework—practicing display typography layering, pricing blocks, and product detail callouts.",
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 5. SHORT FILMS (YOUTUBE SHOWCASE)
  // --------------------------------------------------------------------------
  films: [
    {
      id: "suara",
      youtubeId: "IvEmMdJk1ls",
      url: "https://www.youtube.com/watch?v=IvEmMdJk1ls",
      year: "2026",
      duration: "31:23",
      category: { id: "Film Pendek DKV UNS", en: "UNS DKV Short Film" },
      title: { id: "Suara", en: "Suara (Voice)" },
      subtitle: {
        id: "Film Pendek PKN — Kelas C DKV FSRD UNS",
        en: "Civic Studies Short Film — Class C DKV FSRD UNS",
      },
      description: {
        id: "Produksi film pendek kolaboratif mahasiswa DKV FSRD UNS angkatan 2025 berdurasi 31 menit yang mengangkat isu sosial dan keberanian bersuara.",
        en: "A 31-minute collaborative narrative short film by DKV FSRD UNS 2025 students exploring civic awareness and the courage to speak up.",
      },
    },
    {
      id: "william",
      youtubeId: "teumceslAew",
      url: "https://www.youtube.com/watch?v=teumceslAew",
      year: "2025",
      duration: "12:22",
      category: { id: "Dokumenter / Biografi Pendek", en: "Short Biographical Film" },
      title: { id: "William", en: "William" },
      subtitle: {
        id: "Kisah Pendiri Tokopedia — Produksi Ekonomi SMA",
        en: "The Story of Tokopedia's Founder — School Production",
      },
      description: {
        id: "Film pendek biografis tentang perjalanan kewirausahaan William Tanuwijaya dalam membangun Tokopedia dari nol melalui ketekunan dan visi digital.",
        en: "A short biographical drama retelling William Tanuwijaya's entrepreneurial journey building Tokopedia from humble beginnings through perseverance.",
      },
    },
    {
      id: "stop-bullying",
      youtubeId: "veSrEGhI9G0",
      url: "https://www.youtube.com/watch?v=veSrEGhI9G0",
      year: "2022",
      duration: "11:20",
      category: { id: "Film Pendek Drama", en: "Drama Short Film" },
      title: { id: "Stop Bullying", en: "Stop Bullying" },
      subtitle: {
        id: "Film Pendek Kampanye Anti-Perundungan",
        en: "Anti-Bullying Awareness Short Film",
      },
      description: {
        id: "Film pendek naratif produksi kelompok sekolah yang menyampaikan pesan empati dan pencegahan perundungan di lingkungan pelajar.",
        en: "A student-produced narrative short film advocating empathy, peer solidarity, and anti-bullying awareness in school environments.",
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 6. EDUCATION TIMELINE (2013 – PRESENT)
  // --------------------------------------------------------------------------
  education: [
    {
      period: { id: "2025 – Sekarang", en: "2025 – Present" },
      institution: "Universitas Sebelas Maret (UNS)",
      detail: {
        id: "Fakultas Seni Rupa dan Desain (FSRD) — S1 Desain Komunikasi Visual",
        en: "Faculty of Art and Design (FSRD) — B.Des. Visual Communication Design",
      },
      location: "Surakarta",
      current: true,
    },
    {
      period: { id: "2022 – 2025", en: "2022 – 2025" },
      institution: "SMA Indocement",
      detail: {
        id: "Aktif di OSIS (2 Periode), Kepala Editor Majalah Vox Veritas, dan Forum OSIS Jawa Barat (FOJB)",
        en: "Active in Student Council (OSIS), Head Editor of Vox Veritas Magazine, and West Java Student Council Forum (FOJB)",
      },
      location: "Citeureup, Bogor",
      current: false,
    },
    {
      period: { id: "2019 – 2022", en: "2019 – 2022" },
      institution: "SMP Plus Mabdaul Huda",
      detail: {
        id: "Aktif sebagai Sekretaris organisasi pelajar Rijalul-Ghad Ummahatul-Ghad",
        en: "Served as Secretary of student organization Rijalul-Ghad Ummahatul-Ghad",
      },
      location: "Bogor",
      current: false,
    },
    {
      period: { id: "2013 – 2019", en: "2013 – 2019" },
      institution: "MI Miftahusshibyan",
      detail: {
        id: "Pendidikan Dasar",
        en: "Elementary Education",
      },
      location: "Bogor",
      current: false,
    },
  ],

  // --------------------------------------------------------------------------
  // 7. LEADERSHIP & ORGANIZATIONAL TRACK RECORD (6 ROLES)
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "2026",
      badge: { id: "Aktif", en: "Active" },
      accent: "red",
      role: {
        id: "Ketua Umum ICHIRORENJI",
        en: "Chairperson — ICHIRORENJI UNS",
      },
      org: {
        id: "Organisasi / Japanese Study Club UNS (@ichirorenji.uns)",
        en: "Japanese Study Club, Universitas Sebelas Maret (@ichirorenji.uns)",
      },
      desc: {
        id: "Memimpin arah visi organisasi, koordinasi seluruh divisi, serta menggerakkan program kreatif dan kolaborasi anggota pada periode 2026.",
        en: "Leading organizational vision, coordinating cross-divisional teams, and driving creative programs and member collaborations for the 2026 term.",
      },
    },
    {
      period: "2023–2024",
      badge: { id: "OSIS", en: "OSIS" },
      accent: "amber",
      role: {
        id: "Seksi Bidang 5 (Sekbid 5) OSIS",
        en: "Division 5 Officer (Student Democracy & Character) — OSIS",
      },
      org: { id: "SMA Indocement", en: "SMA Indocement" },
      desc: {
        id: "Berperan aktif dalam perencanaan dan pelaksanaan program kerja kesiswaan serta pembinaan karakter dan demokrasi pelajar.",
        en: "Planned and executed student council programs focused on character building, leadership development, and student democracy.",
      },
    },
    {
      period: "2022–2024",
      badge: { id: "2 Periode", en: "2 Terms" },
      accent: "blue",
      role: {
        id: "Seksi Bidang 2 (Sekbid 2) OSIS",
        en: "Division 2 Officer (Ethics & Campus Events) — OSIS",
      },
      org: { id: "SMA Indocement", en: "SMA Indocement" },
      desc: {
        id: "Menjalankan tugas kepengurusan lintas dua periode dalam pengorganisasian kegiatan sekolah, pembinaan budi pekerti, dan kerja tim.",
        en: "Served across two consecutive terms organizing school-wide initiatives, student ethics programs, and collaborative committee operations.",
      },
    },
    {
      period: "2023",
      badge: { id: "Editorial", en: "Editorial" },
      accent: "amber",
      role: {
        id: "Kepala Editor Tim Redaksi Majalah (Vox Veritas)",
        en: "Head Editor — Vox Veritas Editorial Board",
      },
      org: { id: "SMA Indocement", en: "SMA Indocement" },
      desc: {
        id: "Memimpin proses kurasi naskah, penyuntingan editorial, sekaligus berperan sebagai desainer tata letak publikasi majalah sekolah Vox Veritas.",
        en: "Led manuscript curation, editorial direction, and hands-on layout design for the official Vox Veritas school magazine.",
      },
    },
    {
      period: "2023",
      badge: { id: "Provinsi", en: "Provincial" },
      accent: "red",
      role: {
        id: "Staff Learning Center",
        en: "Learning Center Staff",
      },
      org: {
        id: "Forum OSIS Jawa Barat (FOJB)",
        en: "West Java Student Council Forum (FOJB)",
      },
      desc: {
        id: "Berkontribusi dalam pengembangan materi pembelajaran, kolaborasi antar-pelajar tingkat Provinsi Jawa Barat, dan peningkatan kapasitas pengurus OSIS.",
        en: "Contributed to educational curriculum materials, inter-school collaboration across West Java Province, and leadership capacity building.",
      },
    },
    {
      period: "2020",
      badge: { id: "Sekretaris", en: "Secretary" },
      accent: "blue",
      role: {
        id: "Sekretaris Rijalul-Ghad Ummahatul-Ghad",
        en: "Secretary — Rijalul-Ghad Ummahatul-Ghad",
      },
      org: {
        id: "SMP Plus Mabdaul Huda",
        en: "SMP Plus Mabdaul Huda",
      },
      desc: {
        id: "Mengelola administrasi, dokumentasi agenda kegiatan, serta persuratan organisasi pelajar sejak jenjang SMP.",
        en: "Managed organizational records, event documentation, and official student correspondence since junior high school.",
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 8. SOCIAL CHANNELS (ALL SFW PUBLIC PROFILES)
  // --------------------------------------------------------------------------
  socials: [
    {
      name: "LinkedIn",
      handle: "Muhamad Alfaannurrofiq Rahmawan",
      tag: { id: "Profesional & Karier", en: "Career & Academic" },
      url: "https://id.linkedin.com/in/muhamad-alfaannurrofiq-rahmawan-96172a3b4",
      icon: "linkedin",
    },
    {
      name: "Instagram",
      handle: "@alpaaw_08",
      tag: { id: "Utama & Portofolio", en: "Main & Portfolio" },
      url: "https://www.instagram.com/alpaaw_08/",
      icon: "instagram",
    },
    {
      name: "Instagram (Art)",
      handle: "@presiden.wibu_",
      tag: { id: "Ilustrasi 2D & Kreatif", en: "2D Art & Creative" },
      url: "https://www.instagram.com/presiden.wibu_/",
      icon: "palette",
    },
    {
      name: "GitHub",
      handle: "@axg08",
      tag: { id: "Web & Repositori", en: "Web & Repositories" },
      url: "https://github.com/axg08",
      icon: "github",
    },
    {
      name: "YouTube",
      handle: "Alfa X Genmask",
      tag: { id: "Film, Video & Arsip Sprite", en: "Films, Video & Archive" },
      url: "https://www.youtube.com/@alfaxgenmask5981",
      icon: "youtube",
    },
    {
      name: "Facebook",
      handle: "Alpaaw Ragi Instan",
      tag: { id: "Halaman Seni & Komunitas", en: "Art & Community Page" },
      url: "https://www.facebook.com/axg.080808",
      icon: "facebook",
    },
    {
      name: "Commis.id",
      handle: "Eman Presiden Wibu",
      tag: { id: "Ilustrasi & Animasi 2D", en: "2D Illustration & Animation" },
      url: "https://www.commis.id/listings/urgent-padoru-animation-dcfa1f",
      icon: "sparkles",
    },
  ],
};
