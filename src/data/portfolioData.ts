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
  location: "Kab. Bengkalis, Prov. Riau",
  linkedin: "https://www.linkedin.com/in/bayhaqi-indra-74bab9291",
  github: "https://github.com/Bayhaqiindra",
  instagram: "https://www.instagram.com/byhaaqi/",
  tiktok: "https://www.tiktok.com/@sagaa4a?_r=1&_t=ZS-9Cf5iH4DEVL",
};

export const copy = {
  id: {
    nav: {
      home: "Home",
      about: "About",
      work: "Portfolio",
      contact: "Contact",
    },
    heroLead: "Hi, I'm",
    heroAccent: "Bayhaqi",
    heroDescription:
      "Full-Stack Developer dengan peminatan pada pengembangan aplikasi web dan mobile. Saya terbiasa membangun aplikasi menggunakan Laravel, React.js, Flutter, dan MySQL, dengan perhatian pada struktur kode, basis data relasional, dan kemudahan penggunaan.",
    viewWork: "Lihat Portofolio",
    aboutLabel: "Tentang Saya",
    aboutTitle: "Tentang",
    aboutTitleAccent: "Saya",
    aboutHi: "Get to know",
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
    heroLead: "Hi, I'm",
    heroAccent: "Bayhaqi",
    heroDescription:
      "A Full-Stack Developer focused on web and mobile application development. I build applications with Laravel, React.js, Flutter, and MySQL, with attention to code structure, relational data, and usability.",
    viewWork: "View Portfolio",
    aboutLabel: "01 — About",
    aboutTitle: "About",
    aboutTitleAccent: "Me",
    aboutHi: "Get to know",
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
    period: "2026",
    role: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    description: {
      id: "Sistem pelayanan kependudukan digital yang menjembatani petugas registrasi desa dengan UPT Disdukcapil Kecamatan Bengkalis, mulai dari pengajuan berkas hingga penerbitan dokumen.",
      en: "A digital population administration system connecting village registration officers with UPT Disdukcapil Kecamatan Bengkalis, from document submission to issuance.",
    },
    problem: {
      id: "Pengajuan dokumen kependudukan dari desa ke UPT Disdukcapil masih manual, sehingga berkas mudah tercecer, verifikasi lambat, dan warga sulit memantau status permohonannya.",
      en: "Population document submissions from villages to UPT Disdukcapil were still manual, so files were easily misplaced, verification was slow, and residents could not track their requests.",
    },
    solution: {
      id: "Portal web dengan peran petugas desa dan admin Disdukcapil: petugas desa mengajukan layanan dengan panduan foto dokumen, admin memverifikasi berkas, lalu dokumen yang terbit dapat diunduh kembali.",
      en: "A web portal with village officer and Disdukcapil admin roles: village officers submit requests guided by document photo tips, admins verify the files, and issued documents can be downloaded again.",
    },
    highlights: {
      id: [
        "Alur pengajuan lima tahap dengan panduan foto dokumen",
        "Verifikasi berkas dan penerbitan KK serta aneka akta oleh admin Disdukcapil",
        "Dasbor terpisah untuk petugas desa dan admin UPT Disdukcapil",
      ],
      en: [
        "Five-step submission flow with document photo guidance",
        "Document verification and issuance of family cards and certificates by Disdukcapil admins",
        "Separate dashboards for village officers and UPT Disdukcapil admins",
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
