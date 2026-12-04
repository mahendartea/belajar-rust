# Belajar Rust

Dokumentasi belajar pemrograman **Rust** dalam bahasa Indonesia, dibangun dengan
[Fumadocs](https://fumadocs.dev) (Next.js + MDX).

Materi disusun ulang dari [Comprehensive Rust](https://google.github.io/comprehensive-rust/)
milik Google (lisensi Apache-2.0), mencakup 10 modul mulai dari instalasi hingga konkurensi,
async, unsafe, macro, dan proyek akhir.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run build       # build produksi
npm start           # jalankan hasil build
npm run types:check # cek tipe TypeScript
```

> Proyek ini membutuhkan Node.js 22 atau lebih baru (Fumadocs 16). Seluruh materi dan contoh kode mengikuti **Rust Edisi 2024** (`rustc 1.85+`).

## Struktur

```text
app/                  # routing Next.js (landing page + docs)
components/           # komponen MDX dan logo
content/docs/         # seluruh materi dalam format MDX
  pengenalan/         # 4 halaman
  dasar/              # 5 halaman
  kepemilikan/        # 5 halaman
  struktur-data/      # 5 halaman
  generics-traits/    # 4 halaman
  stdlib/             # 6 halaman
  error-handling/     # 3 halaman
  modul-testing/      # 3 halaman
  lanjutan/           # 6 halaman
  latihan/            # 2 halaman
lib/                  # konfigurasi Fumadocs (source, layout, metadata)
```

Urutan sidebar diatur melalui `meta.json` pada setiap folder. Menambah halaman baru cukup
dengan membuat file `.mdx` dan mendaftarkannya di `meta.json` folder terkait.

## Menulis halaman

```mdx
---
title: Judul Halaman
description: Ringkasan singkat halaman
icon: BookOpen
---

Isi materi di sini.
```

Komponen yang dipakai di dokumentasi ini: `Callout`, `Cards`/`Card`, dan `Steps`/`Step`.

## Penyusun

Disusun oleh **Mahendar Dwi Payana, S.ST., M.T.** (`@mahendartea`) — Full Stack Developer,
Software Architect & Educator di Banda Aceh, Indonesia.

- Portofolio: [mahendartea.github.io](https://mahendartea.github.io/)
- GitHub: [@mahendartea](https://github.com/mahendartea)
- LinkedIn: [Mahendar Dwi Payana](https://www.linkedin.com/in/mahendar-dwi-payana-4ba1a076/)

## Lisensi materi

Materi asli Comprehensive Rust © Google dan kontributornya, dilisensikan di bawah
Apache-2.0. Terjemahan dan penyusunan ulang dalam bahasa Indonesia mengikuti lisensi yang sama.
Proyek ini bukan produk resmi Google.
