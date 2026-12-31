# Portfolio Bayhaqi Indra Maulana

Website portofolio personal Bayhaqi Indra Maulana — Full-Stack Developer.
Dibangun dengan **React + TypeScript + Vite**, bergaya dark modern dengan aksen ungu.

## Menjalankan project

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Fitur

- Navigasi satu halaman: **Home**, **About**, **Portfolio**, **Contact**
- Bilingual Indonesia / English
- Hero dengan ProfileCard 3D interaktif (React Bits)
- About dengan foto cut-out interaktif: area di sekitar kursor berubah menjadi Deadpool saat hover
- Kartu Education dengan BorderGlow (React Bits) dan toolkit Tools & Skills dengan LogoLoop (React Bits) yang bergerak, dapat di-drag, dan menampilkan tautan teknologi
- Portfolio dengan SpotlightCard dan modal studi kasus
- Kontak via email dan salin alamat email
- Smooth scroll, scroll progress, dan animasi reveal berbasis GSAP + Lenis
- Responsif untuk desktop, tablet, dan mobile

## Struktur

```text
assets/
  source/
    certificates/        Berkas gambar sertifikat sumber
    logos/               Logo sumber
    portraits/           Foto sumber
    projects/            Gambar sumber proyek
    other/               Aset sumber lainnya
public/                  Aset statis yang digunakan website
  certificates/          Sertifikat untuk galeri
  logos/                 Logo untuk website
  portfolio/             Gambar proyek yang ditampilkan
src/
  App.tsx                Komposisi halaman, navigasi, dan state utama
  main.tsx               Entry point React
  styles.css             Styling global dan section
  components/            Komponen UI yang dapat digunakan ulang
  sections/              Bagian halaman dan halaman detail
  data/                  Konten profil dan konfigurasi halaman detail
  vite-env.d.ts
```

`assets/source/` menyimpan berkas sumber dan tidak disajikan sebagai aset website. Aset yang dipakai langsung oleh browser tetap berada di `public/`.
