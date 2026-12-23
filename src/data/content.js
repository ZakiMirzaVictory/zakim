export const PROFILE = {
  fullName: 'Zaki Mirza Victory',
  nickname: 'Zakim',
  email: 'zakimirzavictory@gmail.com',
  photo: '/zakim-image-2-rev.jpeg',
  location: {
    city: 'MADIUN',
    region: 'EAST JAVA, ID',
  },
  socials: {
    github: 'https://github.com/ZakiMirzaVictory',
    githubHandle: '@ZakiMirzaVictory',
    linkedin: 'https://www.linkedin.com/in/zaki-mirza-victory-487470383/',
    linkedinHandle: 'Zaki Mirza Victory',
    instagram: 'https://www.instagram.com/mrzaaav/',
    instagramHandle: '@mrzaaav',
  },
  articleUrl:
    'https://maalislamjoresan.sch.id/2025/03/19/membanggakan-20-siswa-ma-al-islam-joresan-lulus-masuk-ptn-melalui-jalur-snbp-2025/',
};

export const POLAROID_PHOTOS = [
  {
    src: '/zakim-image-tambahan-5.jpeg',
    alt: 'Zakim Haflah at MA Al-Islam Joresan',
    caption: "01 · HAFLAH '25",
    objectPosition: 'object-[50%_22%]',
    tilt: '-rotate-2 hover:rotate-0',
  },
  {
    src: '/zakim-image-tambahan-3.jpeg',
    alt: 'Zakim graduation moment at MA Al-Islam Joresan',
    caption: '02 · GRADUATION',
    objectPosition: 'object-[56%_20%]',
    tilt: 'rotate-1 hover:rotate-0',
  },
  {
    src: '/zakim-image-tambahan-4.jpeg',
    alt: 'Zakim PKKMB 2025 Politeknik Negeri Madiun',
    caption: "03 · PKKMB '25",
    objectPosition: 'object-[42%_18%]',
    tilt: '-rotate-1 hover:rotate-0',
  },
  {
    src: '/zakim-image-tambahan-2.jpeg',
    alt: 'Zakim in TRPL Politeknik Negeri Madiun uniform',
    caption: '04 · TRPL PNM',
    objectPosition: 'object-[64%_16%]',
    tilt: 'rotate-2 hover:rotate-0',
  },
  {
    src: '/zakim-image-tambahan.jpeg',
    alt: 'Zakim on stage at Politeknik Negeri Madiun',
    caption: '05 · PNM STAGE',
    objectPosition: 'object-[50%_18%]',
    tilt: '-rotate-2 hover:rotate-0',
  },
];

/* Compact square app-style tool tiles inspired by editorial studio sheets */
export const TOOL_TILES = [
  { code: 'Py', name: 'Python', bg: 'bg-[#648381]', text: 'text-[#E4FDE1]' },
  { code: 'Kt', name: 'Kotlin', bg: 'bg-[#575761]', text: 'text-[#FFBF46]' },
  { code: 'Jv', name: 'Java', bg: 'bg-[#FFBF46]', text: 'text-[#26262C]' },
  { code: 'JS', name: 'JavaScript', bg: 'bg-[#FFBF46]', text: 'text-[#26262C]' },
  { code: 'H5', name: 'HTML5', bg: 'bg-[#8ACB88]', text: 'text-[#26262C]' },
  { code: 'C3', name: 'CSS3', bg: 'bg-[#648381]', text: 'text-[#E4FDE1]' },
  { code: 'Re', name: 'React', bg: 'bg-[#575761]', text: 'text-[#E4FDE1]' },
  { code: 'TW', name: 'Tailwind', bg: 'bg-[#8ACB88]', text: 'text-[#26262C]' },
];

export const REPOS = [
  {
    id: '02',
    name: 'pemrograman-berbasis-web',
    tag: 'HTML / WEB',
    caption: 'web fundamentals',
    accent: '#8ACB88',
    url: 'https://github.com/ZakiMirzaVictory/pemrograman-berbasis-web',
    desc: {
      id: 'Eksplorasi & praktik mata kuliah Pemrograman Berbasis Web di TRPL Politeknik Negeri Madiun.',
      en: 'Coursework & hands-on practice in Web-Based Programming at TRPL Madiun State Polytechnic.',
    },
  },
  {
    id: '03',
    name: 'Semt3-Pemrograman-Mobile',
    tag: 'KOTLIN / MOBILE',
    caption: 'mobile lab',
    accent: '#FFBF46',
    url: 'https://github.com/ZakiMirzaVictory/Semt3-Pemrograman-Mobile',
    desc: {
      id: 'Latihan pengembangan aplikasi mobile untuk semester 3 — eksplorasi Kotlin & arsitektur Android.',
      en: 'Mobile application development exercises for Semester 3 — exploring Kotlin & Android basics.',
    },
  },
  {
    id: '04',
    name: 'tugas-sd',
    tag: 'DATA STRUCTURES',
    caption: 'logic & algos',
    accent: '#648381',
    url: 'https://github.com/ZakiMirzaVictory/tugas-sd',
    desc: {
      id: 'Implementasi konsep dan algoritma Struktur Data untuk memperkuat fondasi problem solving.',
      en: 'Data Structures & algorithm implementations to build strong problem-solving fundamentals.',
    },
  },
  {
    id: '05',
    name: 'zakim',
    tag: 'REACT / TAILWIND',
    caption: 'this portfolio!',
    accent: '#FFBF46',
    url: 'https://github.com/ZakiMirzaVictory/zakim',
    desc: {
      id: 'Source code website portfolio editorial bilingual ini — lengkap dengan horizontal scroll & scroll-reveal.',
      en: 'Source code for this bilingual editorial portfolio — featuring horizontal scroll & tactile reveals.',
    },
  },
];

export const CONTENT = {
  id: {
    loader: {
      tag: 'MEMUAT PORTOFOLIO',
      sub: 'Zaki Mirza Victory · TRPL PNM',
    },
    nav: {
      sheet: 'Profil',
      showcase: 'Galeri',
      connect: 'Kontak',
      edition: "EDISI '25 · TRPL",
      live: 'Aktif',
    },
    leftVitals: {
      tape: "TRPL · PNM '25",
      commitsLabel: 'Kontribusi GitHub',
      mediaValue: "SNBP '25",
      mediaLabel: 'Diliput Media',
      nowTag: 'FOKUS SAAT INI',
      nowTitle: 'Web & Mobile Dev · TRPL PNM',
    },
    hero: {
      greeting: 'Halo! Gw',
      madeBy: 'DIBUAT OLEH ZAKIM',
      studioSub: 'trpl · pnm',
      bio1Lead: 'Zaki Mirza Victory (Zakim), mahasiswa TRPL Politeknik Negeri Madiun.',
      bio1Rest:
        ' Berawal dari aktif di bagian bahasa keasramaan, sekarang fokus mengembangkan skill rekayasa perangkat lunak dan web development.',
      bio2Lead: 'Suka ngulik tampilan web yang nggak kaku,',
      bio2Rest:
        ' belajar hal baru tiap semester, dan pelan-pelan membangun karya digital yang rapi sekaligus berkarakter.',
      status: 'Terbuka untuk kolaborasi & belajar',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
    },
    experience: {
      heading: 'Pengalaman',
      items: [
        {
          yearTop: '2025',
          yearBottom: 'NOW',
          title: 'Politeknik Negeri Madiun',
          sub: 'Mahasiswa D4 TRPL',
          detail: 'Mendalami rekayasa perangkat lunak, web development, mobile programming, dan struktur data.',
          highlight: true,
        },
        {
          yearTop: 'MAR',
          yearBottom: '2025',
          title: 'Diliput Media Sekolah',
          sub: 'MA Al-Islam Joresan · SNBP 2025',
          detail: 'Termasuk 20 siswa yang lolos seleksi PTN jalur prestasi (SNBP) ke TRPL Politeknik Negeri Madiun.',
          highlight: false,
        },
        {
          yearTop: 'MA',
          yearBottom: 'ORG',
          title: 'Organisasi Keasramaan',
          sub: 'Anggota Bagian Bahasa',
          detail: 'Mengoordinasikan budaya disiplin berbahasa, komunikasi harian, dan kerja tim di lingkungan asrama.',
          highlight: false,
        },
      ],
    },
    studies: {
      heading: 'Pendidikan',
      langBadge: 'ID / EN',
      yearTop: '2025',
      yearBottom: 'NOW',
      major: 'Teknologi Rekayasa Perangkat Lunak',
      school: 'Politeknik Negeri Madiun',
    },
    focus: {
      heading: 'Fokus',
      items: ['Web Development', 'Mobile Dev', 'Clean UI / UX', 'Komunikasi Bilingual'],
    },
    tools: {
      heading: 'Stack & Tools',
    },
    polaroids: [
      {
        label: 'SNBP 2025',
        caption: 'featured! <3',
        title: 'Media MA Al-Islam Joresan',
        sub: 'Lolos PTN TRPL PNM',
      },
      {
        label: '103+ COMMITS',
        caption: 'green squares',
        title: 'GitHub Activity',
        sub: 'Belajar konsisten tiap minggu',
      },
      {
        label: 'BAGIAN BAHASA',
        caption: 'bilingual mode',
        title: 'Organisasi Keasramaan',
        sub: 'Disiplin & komunikasi',
      },
    ],
    horizontal: {
      eyebrow: 'SCROLL KE SAMPING',
      title: 'Sorotan & Code Lab',
      hint: 'Terus scroll ke bawah untuk geser horizontal →',
      mobileHint: 'Geser ke samping →',
      mediaStamp: 'DILIPUT MEDIA',
      mediaDate: '19 Mar 2025',
      mediaTitle: '20 Siswa MA Al-Islam Joresan Lulus PTN Jalur SNBP 2025',
      mediaDesc:
        'Dikutip langsung di website resmi sekolah sebagai salah satu siswa yang diterima di prodi D4 Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Madiun.',
      mediaCta: 'Baca Artikel Asli',
      repoCta: 'Buka di GitHub',
      cookingNote: 'Project unggulan skala besar sedang dimasak — stay tuned!',
    },
    connect: {
      eyebrow: 'MARI TERHUBUNG',
      title: 'Punya ide seru, mau kolaborasi, atau sekadar say hi?',
      subtitle: 'Klik email untuk menyalin langsung, atau mampir ke sosial media gw di samping.',
      copyLabel: 'Klik untuk salin email',
      copiedLabel: 'Email tersalin ke clipboard!',
      localTime: 'Waktu lokal Madiun',
    },
    footer: 'Dirancang dengan gaya editorial & dibangun pakai React + Tailwind CSS.',
  },
  en: {
    loader: {
      tag: 'LOADING PORTFOLIO',
      sub: 'Zaki Mirza Victory · TRPL PNM',
    },
    nav: {
      sheet: 'Profile',
      showcase: 'Showcase',
      connect: 'Connect',
      edition: "VOL. 01 · TRPL '25",
      live: 'Available',
    },
    leftVitals: {
      tape: "TRPL · PNM '25",
      commitsLabel: 'GitHub Commits',
      mediaValue: "SNBP '25",
      mediaLabel: 'School Media',
      nowTag: 'CURRENTLY FOCUSED ON',
      nowTitle: 'Web & Mobile Dev · TRPL PNM',
    },
    hero: {
      greeting: "Hi! I'm",
      madeBy: 'MADE BY ZAKIM',
      studioSub: 'trpl · pnm',
      bio1Lead: 'Zaki Mirza Victory (Zakim), Software Engineering Technology student at Madiun State Polytechnic.',
      bio1Rest:
        ' Combining a background in dormitory language leadership with a growing focus on software engineering and web development.',
      bio2Lead: 'Passionate about expressive, non-stiff web design,',
      bio2Rest:
        ' learning new stacks every semester, and steadily crafting digital work with real personality.',
      status: 'Open to collaborate & learn',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
    },
    experience: {
      heading: 'Experience',
      items: [
        {
          yearTop: '2025',
          yearBottom: 'NOW',
          title: 'Politeknik Negeri Madiun',
          sub: 'B.Appl.Sc. TRPL Student',
          detail: 'Studying software engineering, web development, mobile programming, and data structures.',
          highlight: true,
        },
        {
          yearTop: 'MAR',
          yearBottom: '2025',
          title: 'Featured in School Media',
          sub: 'MA Al-Islam Joresan · SNBP 2025',
          detail: 'Highlighted among 20 graduating students admitted to State Universities via SNBP merit track.',
          highlight: false,
        },
        {
          yearTop: 'HS',
          yearBottom: 'ORG',
          title: 'Dormitory Organization',
          sub: 'Language Division Member',
          detail: 'Fostered a disciplined bilingual culture, daily language programs, and student teamwork.',
          highlight: false,
        },
      ],
    },
    studies: {
      heading: 'Education',
      langBadge: 'ID / EN',
      yearTop: '2025',
      yearBottom: 'NOW',
      major: 'Software Engineering Technology',
      school: 'Madiun State Polytechnic',
    },
    focus: {
      heading: 'Focus',
      items: ['Web Development', 'Mobile Dev', 'Clean UI / UX', 'Bilingual Comm'],
    },
    tools: {
      heading: 'Stack & Tools',
    },
    polaroids: [
      {
        label: 'SNBP 2025',
        caption: 'featured! <3',
        title: 'MA Al-Islam Joresan Media',
        sub: 'Admitted to TRPL PNM',
      },
      {
        label: '103+ COMMITS',
        caption: 'green squares',
        title: 'GitHub Activity',
        sub: 'Consistent weekly learning',
      },
      {
        label: 'LANGUAGE DIV.',
        caption: 'bilingual mode',
        title: 'Dormitory Organization',
        sub: 'Discipline & communication',
      },
    ],
    horizontal: {
      eyebrow: 'HORIZONTAL TRACK',
      title: 'Highlights & Code Lab',
      hint: 'Keep scrolling down to glide sideways →',
      mobileHint: 'Swipe sideways →',
      mediaStamp: 'FEATURED IN MEDIA',
      mediaDate: '19 Mar 2025',
      mediaTitle: '20 MA Al-Islam Joresan Students Admitted via SNBP 2025',
      mediaDesc:
        'Featured on the official school website as one of the graduating students admitted to Software Engineering Technology (TRPL) at Madiun State Polytechnic.',
      mediaCta: 'Read Original Article',
      repoCta: 'Open on GitHub',
      cookingNote: 'Flagship full-scale projects are currently cooking — stay tuned!',
    },
    connect: {
      eyebrow: "LET'S CONNECT",
      title: 'Got a cool idea, want to collaborate, or just say hi?',
      subtitle: 'Click the email stamp to copy instantly, or reach out on any platform beside it.',
      copyLabel: 'Click to copy email',
      copiedLabel: 'Email copied to clipboard!',
      localTime: 'Madiun local time',
    },
    footer: 'Editorial scrapbook aesthetic · built with React & Tailwind CSS.',
  },
};
