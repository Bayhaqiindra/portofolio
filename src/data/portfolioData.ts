export type Language = "id" | "en";
export type SkillCategory = "all" | "frontend" | "backend" | "tools";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  kind?: "project" | "experience";
  coverImage?: string;
  category: { id: string; en: string };
  period: string;
  role: { id: string; en: string };
  description: { id: string; en: string };
  problem: { id: string; en: string };
  solution: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
  tags: string[];
  className: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "all">;
}

export const profile = {
  name: "Bayhaqi Indra Maulana",
  role: "Full-Stack Developer",
  email: "bayhaqi30072004@gmail.com",
  linkedin: "https://www.linkedin.com/in/bayhaqi-indra-74bab9291",
  github: "https://github.com/Bayhaqiindra",
};

export const copy = {
  id: {
    nav: {
      home: "Home",
      about: "About",
      work: "Portfolio",
      contact: "Contact",
    },
    heroLead: "I am",
    heroAccent: "Bayhaqi",
    heroDescription:
      "Full-Stack Developer dengan peminatan pada pengembangan aplikasi web dan mobile. Saya terbiasa membangun aplikasi menggunakan Laravel, React.js, Flutter, dan MySQL, dengan perhatian pada struktur kode, basis data relasional, dan kemudahan penggunaan.",
    viewWork: "Lihat Portofolio",
    aboutLabel: "01 — Tentang Saya",
    aboutTitle: "Tentang",
    aboutTitleAccent: "Saya",
    aboutHi: "I am",
    aboutLead:
      "Lulusan Teknologi Informasi Universitas Muhammadiyah Yogyakarta dengan peminatan pada pengembangan aplikasi web dan mobile.",
    aboutBody:
      "Selama masa studi, saya mengerjakan proyek akademik dan magang industri sebagai Full-Stack Developer. Pengalaman tersebut mencakup perancangan basis data relasional, pengembangan API, antarmuka web responsif, serta pengujian aplikasi.",
    educationLabel: "Pendidikan",
    skillsTitle: "Keahlian Teknis",
    skillsCount: "17 Teknologi",
    problemTitle: "Latar Belakang & Masalah",
    solutionTitle: "Solusi & Kontribusi",
    highlightsTitle: "Rincian Teknis",
    roleLabel: "Peran",
    periodLabel: "Periode",
    contactLabel: "03 — Kontak",
    contactTitle: "Tertarik bekerja sama?",
    contactAccent: "Silakan hubungi saya.",
    contactBody:
      "Saya menerima peluang posisi Full-Stack Developer, proyek freelance, dan kolaborasi pengembangan produk digital. Kirimkan ringkasan kebutuhan Anda melalui email.",
    contactButton: "Kirim Email",
    copyEmail: "Salin Email",
    copiedEmail: "Email berhasil disalin",
    footer: "Portofolio Full-Stack Developer",
    closeCaseLabel: "Tutup studi kasus",
    closeCertLabel: "Tutup sertifikat",
    caseStudyLabel: "Studi Kasus",
    problemHeadline: "Tantangan yang perlu dijawab",
    solutionHeadline: "Solusi yang saya bangun",
    highlightsHeadline: "Detail teknis di baliknya",
    experienceContributionHeadline: "Peran & kontribusi",
    experienceStackHeadline: "Teknologi yang saya gunakan",
    carouselHint: "Geser kartu atau gunakan tombol panah untuk menjelajah",
    backToTopLabel: "Kembali ke atas",
    changeLanguageLabel: "Ganti bahasa",
    homeLabel: "Bayhaqi — beranda",
    stackCloseLabel: "Tutup pendidikan",
    stackPreviousLabel: "Pendidikan sebelumnya",
    stackNextLabel: "Pendidikan berikutnya",
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      work: "Portfolio",
      contact: "Contact",
    },
    heroLead: "I am",
    heroAccent: "Bayhaqi",
    heroDescription:
      "A Full-Stack Developer focused on web and mobile application development. I build applications with Laravel, React.js, Flutter, and MySQL, with attention to code structure, relational data, and usability.",
    viewWork: "View Portfolio",
    aboutLabel: "01 — About",
    aboutTitle: "About",
    aboutTitleAccent: "Me",
    aboutHi: "I am",
    aboutLead:
      "An Information Technology graduate from Universitas Muhammadiyah Yogyakarta with a focus on web and mobile application development.",
    aboutBody:
      "During my studies, I worked on academic projects and industry internships as a Full-Stack Developer. This experience covers relational database design, API development, responsive web interfaces, and application testing.",
    educationLabel: "Education",
    skillsTitle: "Technical Skills",
    skillsCount: "17 Technologies",
    problemTitle: "Background & Problem",
    solutionTitle: "Solution & Contribution",
    highlightsTitle: "Technical Details",
    roleLabel: "Role",
    periodLabel: "Period",
    contactLabel: "03 — Contact",
    contactTitle: "Interested in working together?",
    contactAccent: "Please get in touch.",
    contactBody:
      "I am open to Full-Stack Developer roles, freelance projects, and digital product collaborations. Kindly send a brief description of your needs by email.",
    contactButton: "Send Email",
    copyEmail: "Copy Email",
    copiedEmail: "Email copied",
    footer: "Full-Stack Developer Portfolio",
    closeCaseLabel: "Close case study",
    closeCertLabel: "Close certificate",
    caseStudyLabel: "Case Study",
    problemHeadline: "The challenge to solve",
    solutionHeadline: "The solution I built",
    highlightsHeadline: "The technical details",
    experienceContributionHeadline: "Role & contribution",
    experienceStackHeadline: "Technologies I worked with",
    carouselHint: "Drag the cards or use the arrow keys to explore",
    backToTopLabel: "Back to top",
    changeLanguageLabel: "Change language",
    homeLabel: "Bayhaqi — home",
    stackCloseLabel: "Close education",
    stackPreviousLabel: "Previous education",
    stackNextLabel: "Next education",
  },
} as const;

export const skills: SkillItem[] = [
  { name: "React.js", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Flutter", category: "frontend" },
  { name: "Dart", category: "frontend" },
  { name: "Laravel", category: "backend" },
  { name: "PHP", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "Spring Boot", category: "backend" },
  { name: "Java", category: "backend" },
  { name: "MySQL", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "Figma", category: "tools" },
];

export const projects: ProjectItem[] = [
  {
    id: "e-learning-lms",
    number: "01",
    title: "E-Learning LMS",
    coverImage: "/portfolio/elearning-crest.png",
    category: { id: "Sistem Manajemen Pembelajaran", en: "Learning Management System" },
    period: "Aug 2025 — Dec 2025",
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    description: {
      id: "Aplikasi e-learning dengan arsitektur client-server dan tiga peran pengguna: admin, pengajar, dan siswa. Mencakup materi, tugas, kuis, jadwal, serta rekap nilai.",
      en: "An e-learning application with a client-server architecture and three user roles: admin, instructor, and student. It covers materials, assignments, quizzes, schedules, and grade summaries.",
    },
    problem: {
      id: "Distribusi materi, pengumpulan tugas, pelaksanaan kuis, dan rekapitulasi nilai memerlukan satu platform terpadu dengan pembatasan hak akses yang jelas.",
      en: "Distributing materials, collecting assignments, running quizzes, and compiling grades required a single integrated platform with clear access restrictions.",
    },
    solution: {
      id: "Mengembangkan API REST dengan Laravel dan antarmuka SPA React.js untuk tiga peran pengguna, dilengkapi pengelolaan jadwal dan penilaian.",
      en: "Developed a REST API with Laravel and a React.js SPA interface for three user roles, complete with schedule and grade management.",
    },
    highlights: {
      id: [
        "Pemisahan client-server melalui REST API dan kontrol akses tiga peran",
        "Modul materi, pengumpulan tugas, kuis, dan jadwal kelas",
        "Rekapitulasi nilai otomatis per kelas dan mata pelajaran",
      ],
      en: [
        "Client-server separation through a REST API and three-role access control",
        "Modules for materials, assignment submission, quizzes, and class schedules",
        "Automated grade compilation per class and subject",
      ],
    },
    tags: ["Laravel", "React.js", "MySQL"],
    className: "project-green",
  },
  {
    id: "sipelanduk",
    number: "02",
    title: "SIPelanduk",
    coverImage: "/portfolio/disdukcapil-bengkalis.png",
    category: { id: "Sistem Informasi Pelayanan", en: "Public Service Information System" },
    period: "Prototype — Contoh",
    role: {
      id: "Full-Stack Developer (Contoh)",
      en: "Full-Stack Developer (Demo)",
    },
    description: {
      id: "Contoh konsep portal layanan terpadu untuk mengajukan permohonan, memantau status layanan, dan menemukan informasi dalam satu tempat.",
      en: "A sample integrated service portal concept for submitting requests, tracking service status, and finding information in one place.",
    },
    problem: {
      id: "Contoh masalah: informasi layanan dan proses pengajuan tersebar, sehingga pengguna kesulitan mengetahui persyaratan dan perkembangan permohonannya.",
      en: "Sample problem: service information and request processes are scattered, making it difficult for users to find requirements and track progress.",
    },
    solution: {
      id: "Contoh solusi: merancang portal responsif dengan katalog layanan, formulir pengajuan, dan halaman pelacakan status sederhana.",
      en: "Sample solution: design a responsive portal with a service catalog, request forms, and a simple status-tracking page.",
    },
    highlights: {
      id: [
        "Katalog kategori layanan dan persyaratan",
        "Formulir pengajuan dengan validasi dasar",
        "Ringkasan dan status permohonan pengguna",
      ],
      en: [
        "Service category catalog and requirements",
        "Request forms with basic validation",
        "User request summary and status tracking",
      ],
    },
    tags: ["React.js", "Laravel", "MySQL"],
    className: "project-purple",
  },
];

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  role: { id: string; en: string };
  description: { id: string; en: string };
  stack: string[];
  mark: string;
  markClass: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: "PT Medlab Nusantara",
    location: "Prov. Bengkulu",
    period: "Jan 2026 — Mar 2026",
    role: {
      id: "Full-Stack Developer Intern",
      en: "Full-Stack Developer Intern",
    },
    description: {
      id: "Mengembangkan aplikasi web e-Catalog, merancang fitur dan basis data, serta berkolaborasi dalam integrasi dan pengujian aplikasi.",
      en: "Developed the e-Catalog web application, designed features and databases, and collaborated on application integration and testing.",
    },
    stack: ["Laravel", "MySQL", "PHP"],
    mark: "M",
    markClass: "purple-mark",
  },
  {
    company: "BPKP",
    location: "D.I. Yogyakarta",
    period: "Apr 2025 — Jun 2025",
    role: {
      id: "Full-Stack Developer Intern",
      en: "Full-Stack Developer Intern",
    },
    description: {
      id: "Mengembangkan aplikasi Buku Tamu dan Survei Kepuasan Pengunjung menggunakan Laravel dan Tailwind CSS.",
      en: "Developed the Visitor Log and Visitor Satisfaction Survey application using Laravel and Tailwind CSS.",
    },
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    mark: "B",
    markClass: "orange-mark",
  },
];
