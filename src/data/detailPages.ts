import type { IconType } from "react-icons";
import {
  SiFigma,
  SiHostinger,
  SiHtml5,
  SiJavascript,
  SiLaragon,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { Language } from "./portfolioData";

export interface DetailTech {
  name: string;
  icon: IconType;
  color: string;
}

export interface DetailSlideCopy {
  title: string;
  description: string;
}

export interface DetailCopy {
  back: string;
  crumbWork: string;
  crumbLabel: string;
  switchLanguage: string;
  title: string;
  company: string;
  role: string;
  period: string;
  lead: string;
  body: string;
  techLabel: string;
  slidesLabel: string;
  slides: DetailSlideCopy[];
  ctaTitle: string;
  ctaLink: string;
  sourceUrl: string;
}

export interface DetailPageConfig {
  /** Query value used in `?detail=...`. */
  slug: string;
  /** Modifier class: `detail-page--{theme}`. */
  theme: string;
  /** Portfolio tab restored when navigating back to the work section. */
  parentTab: "experience" | "projects";
  /** Space separated RGB triplet used for accent glows/shadows. */
  accentRgb: string;
  /** Background gradient for the screenshot tiles. */
  tileGradient: string;
  images: readonly string[];
  technologies: DetailTech[];
  copy: Record<Language, DetailCopy>;
}

const TECH = {
  figma: { name: "Figma", icon: SiFigma, color: "#f24e1e" },
  laravel: { name: "Laravel", icon: SiLaravel, color: "#ff2d20" },
  php: { name: "PHP", icon: SiPhp, color: "#8a93d6" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  html: { name: "HTML", icon: SiHtml5, color: "#e34f26" },
  javascript: { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  hostinger: { name: "Hostinger", icon: SiHostinger, color: "#8b5cf6" },
  mysql: { name: "MySQL", icon: SiMysql, color: "#5aa9e6" },
  laragon: { name: "Laragon", icon: SiLaragon, color: "#60a5fa" },
  react: { name: "React", icon: SiReact, color: "#61dafb" },
  typescript: { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  vercel: { name: "Vercel", icon: SiVercel, color: "#ffffff" },
} as const satisfies Record<string, DetailTech>;

export const DETAIL_PAGES: Record<string, DetailPageConfig> = {
  "medlab-e-catalog": {
    slug: "medlab-e-catalog",
    theme: "medlab",
    parentTab: "experience",
    accentRgb: "255, 98, 104",
    tileGradient: "linear-gradient(180deg, #1a1420 0%, #0e0b13 100%)",
    images: [
      "/portfolio/medlab-1.png",
      "/portfolio/medlab-2.png",
      "/portfolio/medlab-3.png",
      "/portfolio/medlab-4.png",
    ],
    technologies: [
      TECH.laravel,
      TECH.php,
      TECH.mysql,
      TECH.html,
      TECH.tailwind,
      TECH.hostinger,
      TECH.laragon,
      TECH.figma,
      TECH.javascript,
    ],
    copy: {
      id: {
        back: "Kembali",
        crumbWork: "Pengalaman",
        crumbLabel: "Navigasi detail",
        switchLanguage: "Ganti bahasa",
        title: "E-Catalog System for Medical Equipment",
        company: "PT Medlab Nusantara",
        role: "Full-Stack Developer Intern",
        period: "Jan 2026 — Mar 2026",
        lead:
          "E-Catalog System for Medical Equipment adalah aplikasi web katalog alat kesehatan yang dikembangkan untuk PT Medlab Nusantara. Website ini menjadi etalase digital perusahaan sekaligus memudahkan pelanggan menemukan produk berdasarkan kategori dan kebutuhannya.",
        body:
          "Saya terlibat sebagai Full-Stack Developer Intern, mulai dari merancang struktur basis data, membangun fitur katalog dan autentikasi, hingga menyusun tampilan responsif dengan Tailwind CSS. Aplikasi dikembangkan di lingkungan Laragon dan di-deploy ke Hostinger, dengan antarmuka yang dirancang lebih dahulu di Figma.",
        techLabel: "Teknologi yang Digunakan",
        slidesLabel: "Tangkapan layar E-Catalog System for Medical Equipment",
        slides: [
          {
            title: "Company Profile",
            description:
              "Halaman pembuka yang memperkenalkan PT Medlab Nusantara beserta ajakan untuk mulai berbelanja.",
          },
          {
            title: "Product Collection",
            description: "Etalase produk unggulan dengan tampilan visual yang menonjolkan alat kesehatan.",
          },
          {
            title: "Katalog Produk",
            description:
              "Daftar produk lengkap dengan kategori, pencarian, dan ringkasan informasi setiap alat.",
          },
          {
            title: "Login Pengguna",
            description: "Halaman autentikasi bagi pelanggan sebelum mengakses fitur pemesanan.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/ranggaazhar/MedLabNus-app.git",
      },
      en: {
        back: "Back",
        crumbWork: "Experience",
        crumbLabel: "Detail navigation",
        switchLanguage: "Change language",
        title: "E-Catalog System for Medical Equipment",
        company: "PT Medlab Nusantara",
        role: "Full-Stack Developer Intern",
        period: "Jan 2026 — Mar 2026",
        lead:
          "E-Catalog System for Medical Equipment is a web-based medical equipment catalog built for PT Medlab Nusantara. It serves as the company's digital storefront while helping visitors find products by category and need.",
        body:
          "As a Full-Stack Developer Intern, I designed the database structure, built the catalog and authentication features, and crafted the responsive interface with Tailwind CSS. The application was developed in a Laragon environment and deployed to Hostinger, with the interface designed in Figma first.",
        techLabel: "Technologies Used",
        slidesLabel: "Screenshots of E-Catalog System for Medical Equipment",
        slides: [
          {
            title: "Company Profile",
            description: "The landing page introduces PT Medlab Nusantara with a clear call to start ordering.",
          },
          {
            title: "Product Collection",
            description: "A curated showcase that puts medical equipment front and center.",
          },
          {
            title: "Product Catalog",
            description:
              "A complete product listing with categories, search, and a short summary for every item.",
          },
          {
            title: "User Login",
            description: "The authentication page customers use before accessing ordering features.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/ranggaazhar/MedLabNus-app.git",
      },
    },
  },

  "bpkp-buku-tamu": {
    slug: "bpkp-buku-tamu",
    theme: "bpkp",
    parentTab: "experience",
    accentRgb: "91, 140, 255",
    tileGradient: "linear-gradient(180deg, #151e34 0%, #0a0f1d 100%)",
    images: [
      "/portfolio/bpkp-1.png",
      "/portfolio/bpkp-2.png",
      "/portfolio/bpkp-3.png",
      "/portfolio/bpkp-4.jpg",
      "/portfolio/bpkp-5.jpg",
    ],
    technologies: [
      TECH.figma,
      TECH.laravel,
      TECH.php,
      TECH.tailwind,
      TECH.html,
      TECH.javascript,
      TECH.hostinger,
      TECH.mysql,
      TECH.laragon,
    ],
    copy: {
      id: {
        back: "Kembali",
        crumbWork: "Pengalaman",
        crumbLabel: "Navigasi detail",
        switchLanguage: "Ganti bahasa",
        title: "Buku Tamu Digital Berbasis QR Code",
        company: "Perwakilan BPKP D.I. Yogyakarta",
        role: "Full-Stack Developer Intern",
        period: "Apr 2025 — Jun 2025",
        lead:
          "Buku Tamu Digital adalah aplikasi web berbasis QR code untuk Perwakilan BPKP Daerah Istimewa Yogyakarta. Tamu cukup memindai QR code di halaman utama untuk mendaftarkan kehadiran, lalu menyampaikan kritik dan saran secara digital tanpa formulir kertas.",
        body:
          "Di balik layar, aplikasi ini merekap seluruh data kunjungan sehingga petugas dapat menelusuri dan mengelompokkan tamu berdasarkan tahun, bulan, atau periode tertentu. Saya mengerjakannya sebagai Full-Stack Developer Intern, mulai dari merancang antarmuka di Figma, membangun backend Laravel dengan basis data MySQL, menyusun tampilan responsif menggunakan Tailwind CSS, hingga men-deploy aplikasi ke Hostinger.",
        techLabel: "Teknologi yang Digunakan",
        slidesLabel: "Tangkapan layar Buku Tamu Digital Perwakilan BPKP DIY",
        slides: [
          {
            title: "Beranda & QR Code",
            description:
              "Halaman utama dengan sapaan selamat datang dan QR code untuk memulai pengisian buku tamu.",
          },
          {
            title: "Struktur Organisasi",
            description: "Halaman profil yang menampilkan struktur organisasi Perwakilan BPKP DIY.",
          },
          {
            title: "Login Admin",
            description: "Halaman masuk khusus admin untuk mengelola dan merekap data tamu.",
          },
          {
            title: "Sertifikat Magang",
            description:
              "Sertifikat pelaksanaan magang di Perwakilan BPKP DIY, 22 April – 26 Juni 2025.",
          },
          {
            title: "Dokumentasi Kegiatan",
            description: "Suasana diskusi dan bimbingan bersama tim di kantor Perwakilan BPKP DIY.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/Alan21103/manajemen-tamu.git",
      },
      en: {
        back: "Back",
        crumbWork: "Experience",
        crumbLabel: "Detail navigation",
        switchLanguage: "Change language",
        title: "QR-Based Digital Guest Book",
        company: "Perwakilan BPKP D.I. Yogyakarta",
        role: "Full-Stack Developer Intern",
        period: "Apr 2025 — Jun 2025",
        lead:
          "Digital Guest Book is a QR-based web application built for Perwakilan BPKP Daerah Istimewa Yogyakarta. Visitors simply scan the QR code on the landing page to register their attendance, then submit feedback digitally instead of filling in paper forms.",
        body:
          "Behind the scenes, the app recaps every visit so staff can browse and group guests by year, month, or any period they need. As a Full-Stack Developer Intern, I designed the interface in Figma, built the Laravel backend with a MySQL database, crafted the responsive views with Tailwind CSS, and deployed the application to Hostinger.",
        techLabel: "Technologies Used",
        slidesLabel: "Screenshots of the Digital Guest Book of Perwakilan BPKP DIY",
        slides: [
          {
            title: "Home & QR Code",
            description:
              "The landing page greets visitors and presents the QR code that starts the guest book flow.",
          },
          {
            title: "Organisation Structure",
            description: "A profile page presenting the organisational structure of Perwakilan BPKP DIY.",
          },
          {
            title: "Admin Login",
            description: "A dedicated sign-in page for admins to manage and recap visitor data.",
          },
          {
            title: "Internship Certificate",
            description:
              "The internship certificate issued by Perwakilan BPKP DIY, covering 22 April – 26 June 2025.",
          },
          {
            title: "Activity Documentation",
            description:
              "A discussion and mentoring session with the team at the Perwakilan BPKP DIY office.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/Alan21103/manajemen-tamu.git",
      },
    },
  },

  "elearning-lms": {
    slug: "elearning-lms",
    theme: "elearning",
    parentTab: "projects",
    accentRgb: "155, 139, 255",
    tileGradient: "linear-gradient(180deg, #1a1733 0%, #0c0a18 100%)",
    images: [
      "/portfolio/elearning-1.png",
      "/portfolio/elearning-2.png",
      "/portfolio/elearning-3.png",
      "/portfolio/elearning-4.png",
      "/portfolio/elearning-5.png",
    ],
    technologies: [
      TECH.php,
      TECH.laravel,
      TECH.javascript,
      TECH.react,
      TECH.typescript,
      TECH.tailwind,
      TECH.mysql,
      TECH.figma,
      TECH.laragon,
      TECH.vercel,
    ],
    copy: {
      id: {
        back: "Kembali",
        crumbWork: "Proyek",
        crumbLabel: "Navigasi detail",
        switchLanguage: "Ganti bahasa",
        title: "Platform E-Learning SMPN 2 Merapi Barat",
        company: "SMPN 2 Merapi Barat",
        role: "Full-Stack Developer",
        period: "Aug 2025 — Dec 2025",
        lead:
          "Platform E-Learning SMPN 2 Merapi Barat adalah platform pembelajaran daring berbasis web untuk SMPN 2 Merapi Barat. Aplikasi ini memungkinkan guru mengelola materi dan kuis, siswa mengakses pembelajaran secara interaktif, dan admin mengelola seluruh data master sekolah.",
        body:
          "Backend Laravel melayani REST API, sementara frontend React berbasis TypeScript dan Tailwind CSS menyajikan dasbor terpisah untuk guru, siswa, dan admin. Guru mengunggah materi dan membuat kuis, siswa mengerjakan materi, tugas, dan kuis, sedangkan admin mengelola data siswa, guru, kelas, dan mata pelajaran. Antarmuka dirancang di Figma, dikembangkan di Laragon, lalu di-deploy ke Vercel.",
        techLabel: "Teknologi yang Digunakan",
        slidesLabel: "Tangkapan layar Platform E-Learning SMPN 2 Merapi Barat",
        slides: [
          {
            title: "Beranda Publik",
            description:
              "Halaman pembuka dengan latar sekolah dan sapaan integritas pendidikan dalam ekosistem digital.",
          },
          {
            title: "Login Portal Akademik",
            description:
              "Halaman masuk terpadu dengan panel identitas SMPN 2 Merapi Barat di sisi kanan.",
          },
          {
            title: "Dasbor Admin",
            description:
              "Ringkasan data siswa, guru, kelas, dan mata pelajaran beserta tabel data sekolah.",
          },
          {
            title: "Dasbor Guru",
            description:
              "Guru memantau kelas yang diampu, materi yang dibagikan, kuis yang dibuat, dan total siswa.",
          },
          {
            title: "Dasbor Siswa",
            description:
              "Siswa melihat materi terbaru, kuis yang perlu dikerjakan, dan aktivitas belajar harian.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/LMSSMPN2MerapiBarat/E-Learning-react.git",
      },
      en: {
        back: "Back",
        crumbWork: "Projects",
        crumbLabel: "Detail navigation",
        switchLanguage: "Change language",
        title: "E-Learning Platform for SMPN 2 Merapi Barat",
        company: "SMPN 2 Merapi Barat",
        role: "Full-Stack Developer",
        period: "Aug 2025 — Dec 2025",
        lead:
          "The SMPN 2 Merapi Barat E-Learning Platform is a web-based online learning platform for SMPN 2 Merapi Barat. It lets teachers manage materials and quizzes, students take part in interactive learning, and admins maintain all school master data.",
        body:
          "A Laravel REST API powers the backend, while the React frontend in TypeScript and Tailwind CSS serves separate dashboards for teachers, students, and admins. Teachers upload materials and build quizzes, students study materials and take quizzes, and admins manage school master data. The UI was designed in Figma, developed in Laragon, and deployed to Vercel.",
        techLabel: "Technologies Used",
        slidesLabel: "Screenshots of the SMPN 2 Merapi Barat E-Learning Platform",
        slides: [
          {
            title: "Public Landing Page",
            description:
              "The landing page features the school grounds and a message about educational integrity in a digital ecosystem.",
          },
          {
            title: "Academic Portal Login",
            description: "A unified sign-in page with the SMPN 2 Merapi Barat identity panel on the right.",
          },
          {
            title: "Admin Dashboard",
            description:
              "A summary of students, teachers, classes, and subjects alongside the school data table.",
          },
          {
            title: "Teacher Dashboard",
            description:
              "Teachers track their classes, shared materials, created quizzes, and total students.",
          },
          {
            title: "Student Dashboard",
            description:
              "Students view the latest materials, quizzes to complete, and daily learning activity.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/LMSSMPN2MerapiBarat/E-Learning-react.git",
      },
    },
  },

  sipelanduk: {
    slug: "sipelanduk",
    theme: "sipelanduk",
    parentTab: "projects",
    accentRgb: "62, 224, 176",
    tileGradient: "linear-gradient(180deg, #102a33 0%, #07141a 100%)",
    images: [
      "/portfolio/sipelanduk-1.png",
      "/portfolio/sipelanduk-2.png",
      "/portfolio/sipelanduk-3.png",
      "/portfolio/sipelanduk-4.png",
      "/portfolio/sipelanduk-5.png",
      "/portfolio/sipelanduk-6.png",
      "/portfolio/sipelanduk-7.png",
      "/portfolio/sipelanduk-8.png",
      "/portfolio/sipelanduk-9.png",
      "/portfolio/sipelanduk-10.png",
      "/portfolio/sipelanduk-11.png",
      "/portfolio/sipelanduk-12.png",
    ],
    technologies: [
      { ...TECH.react, name: "React.js" },
      TECH.laravel,
      TECH.php,
      TECH.figma,
      TECH.mysql,
      TECH.laragon,
      TECH.javascript,
      TECH.tailwind,
      TECH.hostinger,
    ],
    copy: {
      id: {
        back: "Kembali",
        crumbWork: "Proyek",
        crumbLabel: "Navigasi detail",
        switchLanguage: "Ganti bahasa",
        title: "SIPELANDUK — Pelayanan Kependudukan Digital",
        company: "UPT Disdukcapil Kecamatan Bengkalis",
        role: "Full-Stack Developer",
        period: "2026",
        lead:
          "SIPELANDUK adalah sistem pelayanan kependudukan digital yang menjembatani petugas registrasi desa dengan UPT Disdukcapil Kecamatan Bengkalis. Petugas desa mengajukan layanan kependudukan secara daring, lalu admin Disdukcapil memverifikasi berkas dan menerbitkan dokumen yang dibutuhkan warga.",
        body:
          "Warga cukup memilih jenis layanan—penerbitan Kartu Keluarga maupun aneka akta pencatatan sipil—lalu petugas desa mengisi formulir dan mengunggah foto dokumen sesuai panduan. Di sisi admin, berkas yang masuk diseleksi dan diperiksa berdasarkan jenis layanan sebelum dinyatakan lengkap; setelah diverifikasi, sistem menerbitkan KK atau akta yang diajukan. Saya mengerjakannya sebagai Full-Stack Developer, mulai dari merancang antarmuka di Figma, membangun frontend React.js dengan Tailwind CSS, hingga mengembangkan backend Laravel dan basis data MySQL di Laragon yang di-deploy ke Hostinger.",
        techLabel: "Teknologi yang Digunakan",
        slidesLabel: "Tangkapan layar SIPELANDUK — Pelayanan Kependudukan Digital",
        slides: [
          {
            title: "Beranda SIPELANDUK",
            description:
              "Halaman pembuka dengan tajuk Pelayanan Kependudukan Digital dari Desa ke UPT Disdukcapil beserta ringkasan 11 jenis layanan.",
          },
          {
            title: "Jenis Layanan",
            description:
              "Daftar layanan yang bisa diajukan, dikelompokkan menjadi Kartu Keluarga (3 layanan) dan Pencatatan Sipil (8 layanan).",
          },
          {
            title: "Panduan Foto Dokumen",
            description:
              "Contoh benar dan salah saat memfoto dokumen fisik agar berkas mudah diverifikasi petugas.",
          },
          {
            title: "Tips & Kriteria Foto",
            description:
              "Panduan tentang verifikasi, kerapihan, dan sudut pandang, serta kriteria foto dokumen yang diterima dan ditolak.",
          },
          {
            title: "Alur Pengajuan",
            description:
              "Proses lima langkah dari memilih layanan dan mengunggah berkas hingga verifikasi admin dan dokumen terbit.",
          },
          {
            title: "Dasbor Admin",
            description:
              "Ringkasan total pengajuan, perlu verifikasi, sedang diproses, dan selesai untuk admin UPT Disdukcapil.",
          },
          {
            title: "Verifikasi Berkas",
            description:
              "Daftar pengajuan yang menunggu peninjauan, lengkap dengan pencarian nomor pengajuan atau desa.",
          },
          {
            title: "Semua Pengajuan",
            description:
              "Riwayat pengajuan dari semua desa dengan filter status Semua, Diproses, Dikembalikan, dan Selesai.",
          },
          {
            title: "Kelola Akun Petugas Desa",
            description:
              "Admin mengelola akun dan profil petugas registrasi desa beserta status kelengkapan profilnya.",
          },
          {
            title: "Dasbor Petugas Desa",
            description:
              "Sapaan untuk petugas desa, pintasan ajukan layanan, serta ringkasan status pengajuan terbaru.",
          },
          {
            title: "Pilih Jenis Layanan",
            description:
              "Petugas desa memilih layanan pencatatan sipil, mulai dari akta kelahiran, perkawinan, hingga perubahan nama.",
          },
          {
            title: "Pengajuan Saya",
            description:
              "Daftar seluruh pengajuan yang dibuat petugas desa dengan filter status dan tombol ajukan baru.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/Bayhaqiindra/disduk-project.git",
      },
      en: {
        back: "Back",
        crumbWork: "Projects",
        crumbLabel: "Detail navigation",
        switchLanguage: "Change language",
        title: "SIPELANDUK — Digital Population Services",
        company: "UPT Disdukcapil Kecamatan Bengkalis",
        role: "Full-Stack Developer",
        period: "2026",
        lead:
          "SIPELANDUK is a digital population administration system that connects village registration officers with UPT Disdukcapil Kecamatan Bengkalis. Village officers submit population service requests online, then Disdukcapil admins verify the documents and issue the records residents need.",
        body:
          "Residents simply choose a service—a new Family Card or any civil registration certificate—then village officers fill in the form and upload document photos following the built-in guide. On the admin side, incoming files are selected and reviewed by service type before being marked complete; once verified, the system issues the requested Family Card or certificate. As a Full-Stack Developer, I designed the interface in Figma, built the React.js frontend with Tailwind CSS, and developed the Laravel backend with a MySQL database in Laragon, deployed to Hostinger.",
        techLabel: "Technologies Used",
        slidesLabel: "Screenshots of SIPELANDUK — Digital Population Services",
        slides: [
          {
            title: "SIPELANDUK Landing Page",
            description:
              "The opening page headlines digital population services from village to UPT Disdukcapil, with a summary of 11 service types.",
          },
          {
            title: "Service Types",
            description:
              "The services residents can request, grouped into Family Card (3 services) and Civil Registration (8 services).",
          },
          {
            title: "Document Photo Guide",
            description:
              "Correct and incorrect examples of photographing physical documents so files are easy for officers to verify.",
          },
          {
            title: "Photo Tips & Criteria",
            description:
              "Practical guidance on verification, tidiness, and camera angle, plus the criteria for accepted and rejected photos.",
          },
          {
            title: "Submission Workflow",
            description:
              "A five-step process from choosing a service and uploading files to admin verification and document issuance.",
          },
          {
            title: "Admin Dashboard",
            description:
              "An overview of total submissions, pending verification, in progress, and completed for UPT Disdukcapil admins.",
          },
          {
            title: "Document Verification",
            description:
              "The queue of submissions awaiting review, searchable by submission number or village.",
          },
          {
            title: "All Submissions",
            description:
              "A history of submissions from every village, filterable by All, In Progress, Returned, and Completed.",
          },
          {
            title: "Village Officer Accounts",
            description:
              "Admins manage village registration officer accounts and profiles along with their profile completion status.",
          },
          {
            title: "Village Officer Dashboard",
            description:
              "A personal greeting, shortcuts to submit a service, and a summary of the latest submission statuses.",
          },
          {
            title: "Choose Service Type",
            description:
              "Village officers pick a civil registration service, from birth certificates to name changes.",
          },
          {
            title: "My Submissions",
            description:
              "Every submission created by the village officer, with status filters and a new submission button.",
          },
        ],
        ctaTitle: "Source",
        ctaLink: "Lihat di GitHub",
        sourceUrl: "https://github.com/Bayhaqiindra/disduk-project.git",
      },
    },
  },
};

/** Maps portfolio card ids (`exp-0`, `e-learning-lms`, ...) to their detail page slug. */
export const DETAIL_SLUG_BY_PROJECT: Record<string, string> = {
  "exp-0": "medlab-e-catalog",
  "exp-1": "bpkp-buku-tamu",
  "e-learning-lms": "elearning-lms",
  sipelanduk: "sipelanduk",
};
