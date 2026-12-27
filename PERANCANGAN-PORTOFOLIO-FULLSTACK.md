# Perancangan Website Portofolio Fullstack Developer

**Tujuan:** membantu perekrut, pemimpin tim teknis, dan calon klien memahami keahlian pengembang, menilai hasil kerjanya, lalu menghubunginya untuk peluang kerja atau proyek freelance.

Dalam 30 detik pertama, pengunjung seharusnya bisa menjawab tiga pertanyaan:

1. Siapa pengembang ini dan apa spesialisasinya?
2. Produk apa yang pernah ia bangun dan bagian mana yang ia kerjakan?
3. Di mana saya bisa melihat hasilnya, mengunduh CV, atau menghubunginya?

**Prinsip konten:** hubungkan setiap keahlian utama dengan bukti. Tunjukkan desain database melalui ERD, keputusan backend melalui alur API, dan kualitas implementasi melalui demo atau hasil pengujian.

> **Cara menggunakan dokumen:** ganti teks dalam tanda kurung siku dengan data pribadi. Nama proyek, teknologi, contoh tulisan, dan skenario pengujian di bawah ini bersifat ilustratif. Publikasikan hanya pengalaman dan hasil yang dapat dibuktikan.

## Daftar isi

1. [Identitas visual](#1-identitas-visual)
2. [Struktur halaman](#2-struktur-halaman)
3. [Konten beranda](#3-konten-beranda)
4. [Studi kasus proyek](#4-studi-kasus-proyek)
5. [Keahlian teknis](#5-keahlian-teknis)
6. [Pengalaman dan pendidikan](#6-pengalaman-dan-pendidikan)
7. [GitHub dan kontribusi open source](#7-github-dan-kontribusi-open-source)
8. [Blog teknis](#8-blog-teknis)
9. [Fitur tambahan](#9-fitur-tambahan)
10. [Framework dan layanan](#10-framework-dan-layanan)
11. [Strategi SEO](#11-strategi-seo)
12. [Performa dan aksesibilitas](#12-performa-dan-aksesibilitas)
13. [Wireframe beranda](#13-wireframe-beranda)
14. [Jadwal pengerjaan](#14-jadwal-pengerjaan)
15. [Prioritas dan checklist peluncuran](#15-prioritas-dan-checklist-peluncuran)

## 1. Identitas visual

Gunakan tampilan minimalis dengan tipografi yang tegas, ruang kosong yang cukup, dan tangkapan layar produk sebagai fokus utama. Gunakan aksen hijau untuk tindakan utama, tautan, dan status.

| Elemen | Spesifikasi |
|---|---|
| Gaya | Modern, minimalis, terinspirasi antarmuka produk SaaS |
| Tata letak | Grid asimetris untuk kartu proyek, satu kolom untuk artikel dan studi kasus |
| Tema | Gelap sebagai tampilan utama, tema terang sebagai pilihan |
| Tipografi | Geist Sans untuk teks dan judul, Geist Mono untuk kode dan label teknis |
| Ikon | Lucide, disertai label yang jelas untuk kontrol interaktif |
| Animasi | Transisi singkat saat hover, perpindahan fokus, dan kemunculan konten |
| Responsivitas | Mulai dari layar 320 px, lalu sesuaikan untuk tablet dan desktop |
| Bahasa | Inggris sebagai bahasa utama jika menyasar pasar internasional, Indonesia sebagai pilihan |

### Palet warna tema gelap

| Fungsi | Warna | Penggunaan |
|---|---|---|
| Latar utama | `#09090B` | Halaman |
| Latar sekunder | `#111113` | Navigasi dan panel |
| Kartu | `#18181B` | Proyek dan artikel |
| Garis pemisah | `#27272A` | Pembatas dekoratif |
| Aksen | `#10B981` | Tombol utama, tautan, dan status |
| Teks utama | `#FAFAFA` | Judul dan isi |
| Teks sekunder | `#A1A1AA` | Deskripsi pendukung, tanggal, dan metadata |

Gunakan teks gelap pada tombol hijau. Tentukan warna tema terang secara terpisah dan uji kontras kedua tema, termasuk indikator fokus keyboard.

### Referensi desain

- [Linear](https://linear.app/) — hierarki judul, jarak, dan penempatan visual produk.
- [Vercel](https://vercel.com/) — penyajian informasi teknis dan diagram.
- [Raycast](https://www.raycast.com/) — detail interaksi dan navigasi keyboard.
- [Brittany Chiang](https://brittanychiang.com/) — penyajian proyek dan pengalaman.
- [Lee Robinson](https://leerob.com/) — profil pribadi dan tulisan teknis.

## 2. Struktur halaman

Beranda merangkum informasi penting. Sediakan halaman terpisah untuk konten yang perlu dibaca lebih mendalam atau dibagikan secara langsung.

| Halaman | Contoh URL | Isi | Prioritas |
|---|---|---|---|
| Beranda | `/` | Profil, proyek unggulan, pengalaman, dan kontak | Wajib |
| Tentang saya | `/#about` | Latar belakang dan cara bekerja | Wajib |
| Proyek | `/projects` | Kumpulan proyek pilihan | Wajib |
| Studi kasus | `/projects/[slug]` | Masalah, kontribusi, keputusan teknis, dan hasil | Wajib |
| Pengalaman | `/#experience` | Pekerjaan, pendidikan, dan kontribusi | Wajib |
| Kontak | `/#contact` | Email, LinkedIn, dan ajakan berdiskusi | Wajib |
| CV | `/resume.pdf` | CV terbaru yang dapat diunduh | Wajib |
| Blog | `/blog` | Daftar artikel teknis | Tinggi |
| Artikel | `/blog/[slug]` | Tutorial, catatan teknis, dan pembelajaran | Tinggi |
| Playground | `/playground` | Eksperimen interaktif dan demo API | Opsional |
| Uses | `/uses` | Perangkat dan alat kerja | Opsional |

Jika profil atau riwayat kerja semakin panjang, pindahkan detailnya ke `/about` dan `/experience`. Pertahankan ringkasannya di beranda. Untuk situs dua bahasa, gunakan URL per bahasa, misalnya `/id/projects` dan `/en/projects`.

## 3. Konten beranda

### Navigasi

```text
[Logo]   Home   About   Projects   Blog   Contact   [ID/EN]   [Tema]   [CV]
```

- Buat navigasi tetap terlihat saat menggulir halaman dan tandai bagian yang aktif.
- Pada layar kecil, gunakan menu yang dapat dibuka dan ditutup dengan keyboard.
- Tampilkan tautan blog dan pilihan bahasa ketika kontennya tersedia.

### Hero

Letakkan nama, peran, spesialisasi, dan dua tindakan utama di bagian pertama layar. Gunakan foto profesional, diagram arsitektur, atau cuplikan produk sebagai visual pendamping.

**Contoh bahasa Indonesia:**

> Terbuka untuk peluang kerja  
> **Halo, saya [Nama]. Fullstack Developer.**  
> Saya membangun aplikasi web untuk [jenis pengguna], mulai dari antarmuka hingga API dan database yang mendukung [proses utama].
>
> **Lihat Proyek** · **Unduh CV**  
> [Kota, zona waktu] · GitHub · LinkedIn · Email

**Contoh bahasa Inggris:**

> Available for work  
> **Hi, I'm [Name]. Fullstack Developer.**  
> I build web applications that help [type of user] manage [workflow], from the interface to the APIs and database behind it.
>
> **View My Work** · **Download CV**

Sesuaikan status ketersediaan dengan kondisi terkini. Jika sedang mencari klien, jadikan **Diskusikan Proyek** sebagai salah satu tombol utama.

### Proyek unggulan

Tampilkan tiga proyek terbaik di beranda. Pilih proyek yang memperlihatkan tantangan teknis berbeda. Jika tersedia, tampilkan hingga lima proyek pilihan di halaman `/projects`.

| Contoh proyek | Kemampuan yang dapat diperlihatkan |
|---|---|
| Platform SaaS | Pemisahan data antarpelanggan, langganan, dan kontrol akses berbasis peran |
| Toko online | Pembayaran, pengelolaan stok, dan konsistensi transaksi |
| Aplikasi percakapan | WebSocket, status koneksi, dan pengiriman pesan secara real-time |
| Sistem reservasi | Transaksi database dan penanganan pemesanan bersamaan |
| Aplikasi berbasis AI | Integrasi API, streaming respons, dan penanganan kegagalan |
| Dashboard analitik | Pengolahan data, visualisasi, dan pembuatan laporan |

**Contoh kartu proyek:**

```text
[Tangkapan layar kalender reservasi]

RuangTemu · [Tahun]
Sistem reservasi ruang rapat yang membantu tim melihat jadwal
dan mencegah dua pemesanan aktif pada slot yang sama.

Peran: [Kontribusi pribadi] · [Individu/Tim]
Next.js · TypeScript · PostgreSQL

[Baca Studi Kasus]   [Demo]   [GitHub]
```

Gunakan tangkapan layar asli. Tampilkan tautan yang bisa diakses pengunjung. Jika proyek bersifat privat, jelaskan kontribusi yang diizinkan untuk dibagikan. Jika demo memerlukan login, sediakan akun terbatas dengan data simulasi.

### Tentang saya

Tulis dua paragraf pendek. Paragraf pertama menjelaskan latar belakang, pengguna yang dilayani, dan jenis produk yang dikerjakan. Paragraf kedua menjelaskan cara bekerja, satu keputusan teknis yang pernah diambil, dan hal yang sedang dipelajari.

> Saya [Nama], Fullstack Developer yang berbasis di [Kota]. Saya tertarik pada [bidang] setelah mengerjakan [proyek atau pengalaman].
>
> Dalam proyek [Nama Proyek], saya bertanggung jawab atas [kontribusi]. Saya memilih [pendekatan] karena [alasan]. Saat ini saya sedang mendalami [topik].

### Keahlian, pengalaman, dan tulisan

Tampilkan ringkasan keahlian menurut bidang, pengalaman terbaru, serta maksimal tiga artikel. Tautkan tiap bagian ke bukti yang relevan. Panduan penulisannya tersedia di bagian 5–8.

### Kontak dan footer

> **Punya proyek atau posisi yang ingin didiskusikan?**  
> Ceritakan kebutuhan tim Anda melalui email atau LinkedIn.  
> **Kirim Email** · LinkedIn · GitHub · Unduh CV

Tampilkan alamat email yang bisa disalin. Jika memakai formulir, cukup minta nama, email, dan pesan. Sediakan validasi, status pengiriman, pesan kesalahan, serta email alternatif jika pengiriman gagal.

## 4. Studi kasus proyek

Setiap studi kasus dibuka dengan ringkasan yang bisa dipindai dengan cepat, lalu diikuti keputusan teknis dan hasilnya. Gunakan struktur berikut sebagai templat yang dapat disalin.

```markdown
# [Nama Proyek]

[Siapa penggunanya, apa masalahnya, dan bagaimana produk membantu mereka.]

- Periode: [Bulan dan tahun]
- Tim dan peran: [Ukuran tim dan tanggung jawab pribadi]
- Teknologi utama: [Teknologi yang benar-benar digunakan]
- Tautan: [Demo, repositori, atau dokumentasi publik]

## Masalah dan tujuan
[Alur kerja sebelum ada solusi, kendala pengguna, dan kriteria keberhasilan.]

## Solusi dan kontribusi saya
[Alur utama produk, tangkapan layar, dan bagian yang saya kerjakan.]

## Arsitektur dan keputusan teknis
[Diagram, pilihan teknologi, alternatif yang dipertimbangkan, dan konsekuensinya.]

## Implementasi
- Frontend: [Alur pengguna, state, loading, kondisi kosong, dan error.]
- Backend: [Kontrak API, validasi, dan aturan bisnis.]
- Database: [ERD, relasi, indeks, dan konsistensi data.]
- Keamanan: [Autentikasi, otorisasi, dan perlindungan data.]

## Tantangan terbesar
[Masalah teknis, penyebab, pilihan solusi, dan alasan keputusan akhir.]

## Pengujian dan deployment
[Skenario uji, hasil, proses CI/CD, dan cara memantau aplikasi.]

## Hasil dan pembelajaran
[Dampak terukur, cara mengukurnya, keterbatasan, dan perbaikan berikutnya.]
```

### Contoh arsitektur aplikasi

Diagram ini menunjukkan contoh proyek yang menggunakan layanan terpisah. Sesuaikan diagram dengan komponen yang benar-benar dipakai pada tiap proyek.

```mermaid
flowchart TD
    User[Pengguna] --> Web[Frontend Next.js]
    Web --> API[Backend API]
    API --> DB[(PostgreSQL)]
    API --> Cache[(Redis)]
    API --> Storage[Penyimpanan berkas]
    Storage --> CDN[CDN]
    CDN --> Web
```

### Contoh pembahasan teknis: mencegah pemesanan ganda

**Masalah.** Dua pengguna membuka jadwal ketika sebuah slot masih kosong. Keduanya menekan tombol pesan hampir bersamaan. Pemeriksaan di antarmuka saja masih memungkinkan dua permintaan masuk.

**Keputusan.** Untuk sistem dengan slot waktu tetap, simpan pemesanan dalam transaksi dan gunakan indeks unik parsial pada kombinasi ruang dan slot untuk reservasi aktif. Saat terjadi konflik, API mengembalikan status `409 Conflict`. Antarmuka memperbarui jadwal dan meminta pengguna memilih waktu lain.

**Cara memverifikasi.** Kirim beberapa permintaan bersamaan untuk satu slot kosong. Periksa bahwa hanya satu reservasi aktif tersimpan, permintaan lain menerima respons konflik, dan slot dapat dipesan kembali setelah reservasi dibatalkan.

**Bukti yang ditampilkan.** Sertakan hasil pengujian integrasi, kondisi pengujian, dan tangkapan layar penanganan konflik. Jika aplikasi belum memiliki pengguna aktif, jelaskan hasil uji dan batasannya secara terbuka.

## 5. Keahlian teknis

Pilih teknologi yang relevan dengan pekerjaan yang dituju. Untuk setiap bidang, tampilkan contoh penerapan yang dapat dibuka pengunjung.

| Bidang | Contoh teknologi | Bukti yang bisa ditautkan |
|---|---|---|
| Frontend | React, Next.js, TypeScript, Tailwind CSS, Zustand, TanStack Query | Demo interaksi, komponen, atau pengelolaan state |
| Backend | Node.js, NestJS, Express, Laravel, REST API, GraphQL | Dokumentasi API dan contoh aturan bisnis |
| Database | PostgreSQL, MySQL, MongoDB, Redis, Prisma, Drizzle | ERD, migrasi, atau hasil optimasi kueri |
| DevOps | Docker, Linux, Nginx, GitHub Actions, AWS, Vercel | Diagram deployment dan alur CI/CD |
| Praktik rekayasa | Desain sistem, otorisasi, pengujian otomatis, Git, dokumentasi | Keputusan arsitektur, pengujian, atau pull request |

Kelompokkan tingkat pengalaman dengan label **Teknologi utama**, **Pernah digunakan dalam proyek**, dan **Sedang dipelajari**. Gunakan contoh proyek untuk menjelaskan tingkat penguasaan.

## 6. Pengalaman dan pendidikan

Gunakan urutan terbaru ke terlama. Setiap entri memuat jabatan atau jenis kegiatan, organisasi, periode, kontribusi, dan hasil.

```text
[Bulan Tahun] – [Bulan Tahun/Sekarang]
[Posisi] · [Perusahaan/Organisasi]

• Membangun [fitur] untuk membantu [pengguna] melakukan [tugas].
• Menyelesaikan [masalah] melalui [keputusan teknis].
• Mengukur [hasil] menggunakan [metode atau sumber data].

[Tautan studi kasus jika tersedia]
```

Pengalaman dapat berasal dari pekerjaan, magang, freelance, kontribusi open source, organisasi, hackathon, atau proyek kuliah. Beri label sesuai konteksnya. Cantumkan pendidikan dan sertifikasi yang relevan beserta tautan verifikasi bila tersedia.

## 7. GitHub dan kontribusi open source

Pilih repositori yang paling mewakili keahlian. Jelaskan tujuan repositori dan kontribusi pribadi. Untuk kontribusi ke proyek orang lain, tautkan langsung ke pull request, dokumentasi, atau rilis terkait.

**Checklist README untuk repositori unggulan:**

- [ ] Tujuan aplikasi, fitur utama, dan tangkapan layar.
- [ ] Prasyarat, instalasi, serta cara menjalankan aplikasi secara lokal.
- [ ] Contoh konfigurasi `.env.example` tanpa kredensial asli.
- [ ] Diagram arsitektur, skema database, atau dokumentasi API yang relevan.
- [ ] Cara menjalankan migrasi, data contoh, dan pengujian.
- [ ] Panduan deployment dan tautan demo jika tersedia.

Grafik kontribusi, aktivitas terbaru, jumlah stars, dan forks bersifat opsional. Pastikan tautan proyek tetap tersedia jika GitHub API sedang bermasalah.

## 8. Blog teknis

Siapkan tiga artikel saat blog diluncurkan. Pilih topik yang berhubungan dengan proyek unggulan agar pembaca bisa melihat penerapannya. Jika waktunya memungkinkan, lanjutkan dengan satu sampai dua tulisan per bulan.

| Kategori | Contoh judul |
|---|---|
| Frontend | Cara Saya Menata Struktur Aplikasi Next.js |
| Backend | Mendesain REST API untuk Sistem Reservasi dengan NestJS |
| Database | Kapan Indeks PostgreSQL Mempercepat Pencarian? |
| DevOps | Menjalankan Aplikasi Fullstack dengan Docker |
| Desain sistem | Merancang Notifikasi Real-Time untuk Tim |
| Studi kasus | Mencegah Pemesanan Ganda pada Slot yang Sama |
| Karier | Pelajaran dari Membangun Produk SaaS Pertama |

**Struktur artikel:** masalah pembaca → konteks dan prasyarat → langkah penyelesaian → contoh kode → cara memverifikasi hasil → keterbatasan → tautan ke studi kasus atau artikel terkait.

## 9. Fitur tambahan

| Fitur | Manfaat | Prioritas setelah fitur inti |
|---|---|---|
| Diagram arsitektur interaktif | Menjelaskan peran komponen dan perjalanan data | Tinggi |
| API Playground | Memungkinkan pengunjung mencoba API demo | Tinggi |
| Command palette | Mempercepat navigasi dengan `Ctrl+K` atau `Cmd+K` | Tinggi |
| Gambar Open Graph dinamis | Memberi pratinjau khusus saat tautan dibagikan | Tinggi |
| Filter proyek | Membantu pencarian berdasarkan teknologi atau kategori | Sedang |
| Integrasi GitHub | Menampilkan aktivitas dan repositori | Sedang |
| Indikator progres baca | Membantu pembaca artikel panjang | Sedang |
| Terminal interaktif | Memberikan pilihan navigasi berbasis perintah | Opsional |
| Buku tamu, halaman Now, dan changelog | Menampilkan pesan, fokus terkini, dan perkembangan situs | Opsional |

### Contoh API Playground

Sediakan tombol **Kirim permintaan**, alamat endpoint, status HTTP, dan panel respons yang bisa disalin.

```http
GET /api/demo/profile HTTP/1.1
Host: example.com
```

```json
{
  "name": "Nama Contoh",
  "role": "Fullstack Developer",
  "location": "Indonesia",
  "available": true,
  "skills": ["TypeScript", "Next.js", "PostgreSQL"]
}
```

Batasi demo pada endpoint yang telah disiapkan. Gunakan data simulasi, terapkan pembatasan jumlah permintaan, dan pisahkan demo dari data produksi.

## 10. Framework dan layanan

### Stack website portofolio

Gunakan **Next.js App Router, TypeScript, Tailwind CSS, dan MDX** sebagai fondasi. Buat halaman profil, proyek, dan artikel secara statis agar mudah dipelihara melalui Git.

| Kebutuhan | Pilihan | Penggunaan |
|---|---|---|
| Framework | Next.js App Router | Routing, halaman statis, metadata, optimasi gambar dan font |
| Bahasa dan paket | TypeScript, pnpm | Tipe data konten dan pengelolaan dependensi |
| UI | Tailwind CSS, shadcn/ui, Lucide React | Tata letak, komponen, dan ikon |
| Tema dan animasi | next-themes, Motion | Pergantian tema dan transisi |
| Konten | MDX, Shiki | Studi kasus, artikel, dan cuplikan kode |
| Formulir | React Hook Form, Zod, Resend | Validasi dan pengiriman email melalui server |
| Bahasa | next-intl | Navigasi dan konten multibahasa |
| Analitik | Umami | Kunjungan, klik demo, unduhan CV, dan klik kontak |
| Pengujian | Vitest, Playwright | Pengujian logika dan alur pengunjung |
| CI/CD dan hosting | GitHub Actions, Vercel | Pemeriksaan otomatis, pratinjau, dan deployment |

### Backend dan CMS jika diperlukan

| Kebutuhan | Opsi | Kapan ditambahkan |
|---|---|---|
| Backend | Next.js Route Handlers atau Server Actions | Saat menambahkan formulir dan endpoint demo |
| Database | PostgreSQL dengan Drizzle atau Prisma | Jika menyimpan data yang berubah saat situs berjalan |
| Autentikasi | Auth.js atau Better Auth | Jika ada area admin atau akun pengguna |
| Penyimpanan media | Cloudinary atau Cloudflare R2 | Jika perlu mengelola unggahan media |
| CMS | Payload CMS atau Sanity | Jika konten perlu diedit melalui dashboard |
| Cache | Redis | Jika pengukuran menunjukkan kebutuhan cache bersama |

Untuk rilis pertama, simpan artikel dan studi kasus dalam MDX. Simpan kredensial layanan di lingkungan server. Validasi kembali setiap input formulir di server dan tambahkan perlindungan spam.

## 11. Strategi SEO

### Kata kunci dan maksud pencarian

| Target | Contoh kata kunci | Halaman tujuan |
|---|---|---|
| Pencarian nama | `[Nama]`, `[Nama] Fullstack Developer`, `[Nama] Software Engineer` | Beranda dan profil |
| Pencarian jasa | `Freelance Web Developer Indonesia`, `Fullstack Developer Indonesia` | Beranda, proyek, dan kontak |
| Spesialisasi | `Next.js Developer Indonesia`, `Backend Developer Indonesia` | Studi kasus yang relevan |
| Pencarian solusi | `cara mencegah double booking PostgreSQL` | Artikel teknis dan studi kasus |

Pilih istilah yang sesuai dengan lokasi, keahlian, dan layanan yang benar-benar tersedia. Gunakan bahasa yang alami pada judul dan isi halaman.

### Contoh metadata

```text
Title beranda:
[Nama] — Fullstack Developer di Indonesia

Meta description:
Portofolio [Nama], Fullstack Developer dengan fokus pada [spesialisasi].
Jelajahi proyek [bidang], studi kasus teknis, dan pengalaman kerja saya.

Title studi kasus:
Mencegah Pemesanan Ganda di RuangTemu | [Nama]

URL:
/id/projects/ruang-temu
```

### Checklist SEO

- [ ] Judul dan deskripsi unik untuk setiap halaman yang dapat diindeks.
- [ ] Satu judul utama yang jelas, hierarki heading yang logis, dan HTML semantik.
- [ ] URL ringkas, canonical, serta tautan internal antara proyek, profil, dan artikel.
- [ ] `sitemap.xml` dan `robots.txt` sesuai domain produksi.
- [ ] Open Graph, Twitter Card, dan gambar pratinjau yang terbaca saat dibagikan.
- [ ] JSON-LD `Person` dan `WebSite` untuk profil dan situs.
- [ ] JSON-LD `CreativeWork` untuk proyek, `BlogPosting` untuk artikel, dan `BreadcrumbList` jika ada breadcrumb.
- [ ] `lang` dan `hreflang` yang sesuai untuk setiap versi bahasa yang tersedia.
- [ ] Optimasi gambar, font, dan teks alternatif sesuai fungsi gambar.
- [ ] Halaman 404 dengan jalur kembali ke beranda atau daftar proyek.
- [ ] RSS feed setelah blog diterbitkan.
- [ ] Verifikasi domain di Google Search Console dan kirim sitemap.

## 12. Performa dan aksesibilitas

| Indikator | Target |
|---|---|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | 100 |
| Largest Contentful Paint (LCP) | ≤ 2,5 detik |
| Interaction to Next Paint (INP) | ≤ 200 milidetik |
| Cumulative Layout Shift (CLS) | ≤ 0,1 |
| Aksesibilitas | WCAG 2.2 tingkat AA |
| Lebar layar | 320 px hingga desktop besar |
| Tautan rusak dan kesalahan konsol aplikasi | 0 |

Angka di atas adalah target. Jalankan Lighthouse pada beranda, studi kasus, dan artikel. Setelah tersedia cukup data pengguna nyata, evaluasi Core Web Vitals pada persentil ke-75 untuk perangkat seluler dan desktop secara terpisah.

### Pemeriksaan manual

- [ ] Seluruh navigasi, menu, dialog, dan formulir dapat digunakan dengan keyboard.
- [ ] Indikator fokus terlihat dan tidak tertutup navigasi tetap.
- [ ] Kontras teks, tautan, dan kontrol memadai di kedua tema.
- [ ] Setiap kolom formulir memiliki label dan kesalahan yang mudah dipahami.
- [ ] Gambar informatif memiliki teks alternatif; gambar dekoratif menggunakan `alt=""`.
- [ ] Diagram memiliki penjelasan tekstual yang menyampaikan informasi utama.
- [ ] Animasi menghormati `prefers-reduced-motion`.
- [ ] Gambar memiliki dimensi yang jelas. Gambar di luar layar dimuat saat diperlukan.
- [ ] Tampilan tetap terbaca saat diperbesar dan pada layar kecil.
- [ ] Tautan demo, CV, kontak, dan GitHub diuji dari perangkat seluler dan desktop.

## 13. Wireframe beranda

```text
┌───────────────────────────────────────────────────────────┐
│ Logo     About   Projects   Blog   Contact   ID/EN   CV   │
├───────────────────────────────────────────────────────────┤
│ Status ketersediaan                ┌───────────────────┐  │
│ Halo, saya [Nama].                 │                   │  │
│ Fullstack Developer                │ Foto, diagram,    │  │
│ [Spesialisasi dan fokus pengguna]  │ atau demo produk  │  │
│ [Lihat Proyek] [Unduh CV]          └───────────────────┘  │
├───────────────────────────────────────────────────────────┤
│ Proyek unggulan                                           │
│ ┌──────────────────────────┐ ┌──────────────────────────┐ │
│ │ Proyek 01                │ │ Proyek 02                │ │
│ └──────────────────────────┘ └──────────────────────────┘ │
│ ┌───────────────────────────────────────────────────────┐ │
│ │ Proyek 03                                             │ │
│ └───────────────────────────────────────────────────────┘ │
│ Lihat semua proyek →                                      │
├───────────────────────────────────────────────────────────┤
│ Tentang saya · Profil dan cara bekerja                    │
├───────────────────────────────────────────────────────────┤
│ Keahlian · Frontend / Backend / Database / DevOps         │
├───────────────────────────────────────────────────────────┤
│ Pengalaman dan pendidikan · Terbaru ke terlama            │
├───────────────────────────────────────────────────────────┤
│ GitHub · Repositori dan kontribusi pilihan                │
├───────────────────────────────────────────────────────────┤
│ Tulisan terbaru · Artikel 01 / Artikel 02 / Artikel 03    │
├───────────────────────────────────────────────────────────┤
│ Mari berdiskusi · [Kirim Email] [LinkedIn]                │
├───────────────────────────────────────────────────────────┤
│ © [Tahun] [Nama]                      GitHub · LinkedIn   │
└───────────────────────────────────────────────────────────┘
```

Pada perangkat seluler, susun semua kartu dalam satu kolom. Letakkan judul dan tombol utama sebelum visual hero. Sembunyikan bagian opsional yang belum memiliki konten.

## 14. Jadwal pengerjaan

Estimasi berikut mengasumsikan satu pengembang dan proyek portofolio yang sudah tersedia. Pembuatan aplikasi contoh dari awal serta fitur opsional seperti dashboard admin memerlukan estimasi terpisah.

| Fase | Pekerjaan | Hasil yang diharapkan | Estimasi |
|---|---|---|---|
| 1 | Persiapan profil dan konten | Bio, CV, aset, dan tiga proyek terpilih | 2 hari |
| 2 | Wireframe dan sistem desain | Tata letak seluler dan desktop, warna, dan tipografi | 2–3 hari |
| 3 | Setup framework | Struktur aplikasi, komponen dasar, dan tema | 1–2 hari |
| 4 | Pengembangan beranda | Navigasi, hero, profil, pengalaman, dan kontak | 3–4 hari |
| 5 | Halaman proyek | Katalog dan tiga studi kasus | 3–4 hari |
| 6 | Blog dan MDX | Daftar artikel, halaman baca, dan format kode | 2–3 hari |
| 7 | Backend dan integrasi | Formulir kontak dan layanan pendukung yang dipilih | 2–3 hari |
| 8 | SEO dan performa | Metadata, sitemap, dan optimasi aset | 2 hari |
| 9 | Pengujian | Uji lintas perangkat, aksesibilitas, dan perbaikan | 2 hari |
| 10 | Peluncuran | Domain, HTTPS, analitik, dan pemeriksaan produksi | 1 hari |
| | **Total** | | **20–26 hari kerja** |

## 15. Prioritas dan checklist peluncuran

### Alokasi fokus

| Fokus | Alokasi |
|---|---:|
| Proyek dan studi kasus | 35% |
| UI/UX dan desain visual | 20% |
| Konten dan profil profesional | 20% |
| Performa dan aksesibilitas | 10% |
| SEO | 10% |
| Animasi dan fitur tambahan | 5% |

### Rilis pertama (MVP)

- [ ] Nama, spesialisasi, lokasi, dan status ketersediaan sudah diperiksa.
- [ ] Semua contoh dan teks pengganti telah diganti dengan informasi sebenarnya.
- [ ] Tiga proyek unggulan memiliki tangkapan layar, kontribusi pribadi, studi kasus, dan bukti hasil.
- [ ] Informasi klien, data pengguna, dan kredensial privat sudah dikeluarkan dari materi publik.
- [ ] Profil, keahlian, pengalaman, GitHub, dan LinkedIn sudah diperbarui.
- [ ] CV dapat diunduh dan alamat email dapat disalin.
- [ ] Jika ada formulir, pengiriman berhasil sampai ke kotak masuk dan kondisi gagal sudah diuji.
- [ ] Navigasi, tema, tampilan seluler, dan aksesibilitas sudah diperiksa.
- [ ] Metadata, sitemap, robots, dan pratinjau tautan sudah diverifikasi.
- [ ] Build produksi dan pengujian alur utama berhasil.
- [ ] Situs tersedia melalui HTTPS di domain pribadi, misalnya `namakamu.dev` atau `namakamu.me`.

### Setelah peluncuran

- [ ] Periksa pengindeksan melalui Google Search Console.
- [ ] Pantau kunjungan ke studi kasus, klik demo, unduhan CV, dan klik kontak.
- [ ] Terbitkan tiga artikel pertama ketika blog siap.
- [ ] Tambahkan bahasa kedua setelah terjemahan halaman utama dan studi kasus siap.
- [ ] Pilih satu fitur pembeda, seperti diagram interaktif atau API Playground.
- [ ] Tinjau tautan, status ketersediaan, CV, dan proyek unggulan secara berkala.

**Kriteria keberhasilan:** pengunjung dapat mengenali spesialisasi pengembang, memeriksa bukti dari satu proyek, lalu mengunduh CV atau menghubungi pengembang tanpa menemui jalan buntu.
