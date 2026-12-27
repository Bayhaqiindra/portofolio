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
public/                  Aset statis (foto, ikon, CV)
src/
  App.tsx                Layout, navbar, smooth scroll, modal, footer
  main.tsx               Entry point React
  styles.css             Seluruh styling
  components/            Komponen UI & React Bits (PillNav, ProfileCard, dll.)
  sections/              Hero, About, Work, Contact
  data/
    portfolioData.ts     Profil, teks bilingual, skill, proyek
  vite-env.d.ts
```
