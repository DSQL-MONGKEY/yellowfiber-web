export type Locale = "en" | "id";

export interface PrincipleItem {
  id: "innovate" | "seamless" | "enhance" | "exceed";
  title: string;
  description: string;
  icon: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    faq: string;
    contact: string;
    languageName: string;
    switchToEn: string;
    switchToId: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    menuSubtitle: string;
    languageHeading: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    iseeIntro: string;
    iseeAcronym: string;
    principles: PrincipleItem[];
    imageAlt: string;
  };
  faq: {
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    items: FaqItem[];
    illustrationAlt: string;
  };
  contact: {
    titleLead: string;
    titleAccent: string;
    addressLines: string[];
    email: string;
    copyEmail: string;
    copiedEmail: string;
    openMaps: string;
    buildingAlt: string;
    copyright: string;
  };
  footer: {
    taglineTop: string;
    taglineBottom: string;
    description: string;
    statusBadge: string;
    columns: {
      navigation: string;
      principles: string;
      connect: string;
    };
    addressShort: string;
    mapsLabel: string;
    copyright: string;
    note: string;
  };
}

export const resources: Record<Locale, { translation: TranslationContent }> = {
  en: {
    translation: {
      meta: {
        title: "Yellowfiber — More Than Just Connectivity",
        description:
          "We're preparing to deliver fast, reliable internet connectivity to homes and Small and Medium Enterprises (SMEs) across major cities in Indonesia.",
      },
      nav: {
        home: "Home",
        faq: "FAQ",
        contact: "Contact Us",
        languageName: "English (EN)",
        switchToEn: "English (EN)",
        switchToId: "Indonesia (ID)",
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        menuTitle: "Menu",
        menuSubtitle: "Navigate sections or choose your preferred language.",
        languageHeading: "Language",
      },
      hero: {
        headlineLine1: "We're Getting Ready to Bring",
        headlineLine2: "More Than Just Connectivity.",
        subcopy:
          "We’re preparing to deliver fast, reliable internet connectivity to homes and Small and Medium Enterprises (SMEs) across major cities in Indonesia.",
        iseeIntro:
          "Our commitment goes beyond every connection. It is built on four core principles, collectively known as",
        iseeAcronym: "ISEE:",
        principles: [
          {
            id: "innovate",
            title: "I – INNOVATE",
            description: "Innovate with optimism.",
            icon: "/assets/icons/innovate.svg",
            detail:
              "Building future-ready fiber architecture designed for modern Indonesian homes and growing businesses.",
          },
          {
            id: "seamless",
            title: "S – SEAMLESS",
            description: "Deliver seamless experiences.",
            icon: "/assets/icons/seamless.svg",
            detail:
              "Consistent speed, low latency, and effortless onboarding from installation to everyday use.",
          },
          {
            id: "enhance",
            title: "E – ENHANCE",
            description: "Enhance customer loyalty.",
            icon: "/assets/icons/enhance.svg",
            detail:
              "Responsive human-first support and dependable service that earns long-term trust.",
          },
          {
            id: "exceed",
            title: "E – EXCEED",
            description: "Go beyond expectations.",
            icon: "/assets/icons/exceed.svg",
            detail:
              "Setting a higher standard for reliability, transparency, and digital empowerment.",
          },
        ],
        imageAlt:
          "Indonesian family using a laptop at home and an SME café owner managing orders on a tablet across Jakarta's skyline.",
      },
      faq: {
        titleLead: "Frequently Asked ",
        titleAccent: "Questions",
        subtitle: "Find answers to common questions about Yellowfiber.",
        items: [
          {
            id: "what-is-yellowfiber",
            question: "What is Yellowfiber?",
            answer:
              "Yellowfiber is an upcoming fiber-optic internet service provider preparing to deliver fast, reliable connectivity for homes and Small and Medium Enterprises (SMEs) across major cities in Indonesia—anchored on our four ISEE core principles: Innovate, Seamless, Enhance, and Exceed.",
          },
          {
            id: "how-to-contact",
            question: "How can I contact Yellowfiber?",
            answer:
              "You can reach our corporate team anytime via email at corporate@yellowfiber.co.id or visit our Jakarta office at Gd. Jaya 9 Floor, Jl. M.H. Thamrin No. 12, Kel. Kebon Sirih, Kec. Menteng, Jakarta Pusat 10340, Indonesia.",
          },
        ],
        illustrationAlt:
          "Wi-Fi shaped yellow lounge seating with a customer browsing on a smartphone and a Yellowfiber specialist at a support desk.",
      },
      contact: {
        titleLead: "Contact ",
        titleAccent: "Us",
        addressLines: [
          "Gd. Jaya 9 Floor, Jl M.H. Thamrin No. 12",
          "Kel. Kebon Sirih. Kec. Menteng",
          "Jakarta Pusat 10340, Indonesia",
        ],
        email: "corporate@yellowfiber.co.id",
        copyEmail: "Copy email",
        copiedEmail: "Copied!",
        openMaps: "View on Google Maps",
        buildingAlt:
          "Yellowfiber corporate office building in Central Jakarta against a bright sky.",
        copyright: "© {{year}} Yellowfiber. All rights reserved.",
      },
      footer: {
        taglineTop: "",
        taglineBottom: "",
        description:
          "Fast, reliable fiber-optic internet preparing to launch for homes and Small & Medium Enterprises (SMEs) across major cities in Indonesia.",
        statusBadge: "Preparing rollout · Major cities in Indonesia",
        columns: {
          navigation: "Explore",
          principles: "ISEE Principles",
          connect: "Office & Connect",
        },
        addressShort:
          "Gd. Jaya 9 Floor, Jl. M.H. Thamrin No. 12, Kel. Kebon Sirih, Kec. Menteng, Jakarta Pusat 10340, Indonesia",
        mapsLabel: "Google Maps",
        copyright: "© {{year}} Yellowfiber. All rights reserved.",
        note: "Service rollout, coverage cities, and launch timelines are expanding across Indonesia. For partnership or corporate inquiries, contact corporate@yellowfiber.co.id.",
      },
    },
  },
  id: {
    translation: {
      meta: {
        title: "Yellowfiber — Lebih dari Sekadar Konektivitas",
        description:
          "Kami bersiap menghadirkan konektivitas internet yang cepat dan andal untuk rumah serta Usaha Kecil dan Menengah (UKM) di berbagai kota besar di Indonesia.",
      },
      nav: {
        home: "Beranda",
        faq: "FAQ",
        contact: "Hubungi Kami",
        languageName: "Indonesia (ID)",
        switchToEn: "English (EN)",
        switchToId: "Indonesia (ID)",
        openMenu: "Buka menu navigasi",
        closeMenu: "Tutup menu navigasi",
        menuTitle: "Menu",
        menuSubtitle: "Jelajahi bagian halaman atau pilih bahasa pilihan Anda.",
        languageHeading: "Bahasa",
      },
      hero: {
        headlineLine1: "Kami Bersiap Menghadirkan",
        headlineLine2: "Lebih dari Sekadar Konektivitas.",
        subcopy:
          "Kami tengah mempersiapkan layanan internet yang cepat dan andal bagi rumah tangga serta Usaha Kecil dan Menengah (UKM) di kota-kota besar Indonesia.",
        iseeIntro:
          "Komitmen kami melampaui setiap koneksi, dibangun di atas empat prinsip utama yang disebut",
        iseeAcronym: "ISEE:",
        principles: [
          {
            id: "innovate",
            title: "I – INNOVATE",
            description: "Berinovasi dengan optimisme.",
            icon: "/assets/icons/innovate.svg",
            detail:
              "Membangun arsitektur serat optik siap masa depan untuk rumah modern dan bisnis yang terus berkembang di Indonesia.",
          },
          {
            id: "seamless",
            title: "S – SEAMLESS",
            description: "Menghadirkan pengalaman mulus.",
            icon: "/assets/icons/seamless.svg",
            detail:
              "Kecepatan stabil, latensi rendah, dan proses yang praktis dari pemasangan hingga pemakaian sehari-hari.",
          },
          {
            id: "enhance",
            title: "E – ENHANCE",
            description: "Meningkatkan loyalitas pelanggan.",
            icon: "/assets/icons/enhance.svg",
            detail:
              "Dukungan yang responsif dan mengutamakan pelanggan untuk membangun kepercayaan jangka panjang.",
          },
          {
            id: "exceed",
            title: "E – EXCEED",
            description: "Melampaui setiap ekspektasi.",
            icon: "/assets/icons/exceed.svg",
            detail:
              "Menetapkan standar lebih tinggi dalam keandalan jaringan, transparansi, dan pemberdayaan digital.",
          },
        ],
        imageAlt:
          "Keluarga Indonesia menggunakan laptop di rumah dan pemilik kafe UKM mengelola pesanan dengan tablet berlatar cakrawala Jakarta.",
      },
      faq: {
        titleLead: "Pertanyaan yang Sering ",
        titleAccent: "Diajukan",
        subtitle: "Temukan jawaban atas pertanyaan umum mengenai Yellowfiber.",
        items: [
          {
            id: "what-is-yellowfiber",
            question: "Apa itu Yellowfiber?",
            answer:
              "Yellowfiber adalah penyedia layanan internet serat optik yang bersiap menghadirkan konektivitas cepat dan andal untuk rumah serta Usaha Kecil dan Menengah (UKM) di berbagai kota besar di Indonesia—berlandaskan empat prinsip utama ISEE: Innovate, Seamless, Enhance, dan Exceed.",
          },
          {
            id: "how-to-contact",
            question: "Bagaimana cara menghubungi Yellowfiber?",
            answer:
              "Anda dapat menghubungi tim korporat kami kapan saja melalui email di corporate@yellowfiber.co.id atau mengunjungi kantor kami di Gd. Jaya Lantai 9, Jl. M.H. Thamrin No. 12, Kel. Kebon Sirih, Kec. Menteng, Jakarta Pusat 10340, Indonesia.",
          },
        ],
        illustrationAlt:
          "Ilustrasi sofa kuning berbentuk ikon Wi-Fi dengan pengguna ponsel dan spesialis dukungan Yellowfiber di meja layanan.",
      },
      contact: {
        titleLead: "Hubungi ",
        titleAccent: "Kami",
        addressLines: [
          "Gd. Jaya Lantai 9, Jl. M.H. Thamrin No. 12",
          "Kel. Kebon Sirih, Kec. Menteng",
          "Jakarta Pusat 10340, Indonesia",
        ],
        email: "corporate@yellowfiber.co.id",
        copyEmail: "Salin email",
        copiedEmail: "Tersalin!",
        openMaps: "Lihat di Google Maps",
        buildingAlt:
          "Gedung kantor pusat Yellowfiber di Jakarta Pusat dengan latar langit cerah.",
        copyright: "© {{year}} Yellowfiber. Seluruh hak cipta dilindungi.",
      },
      footer: {
        taglineTop: "Beyond Every",
        taglineBottom: "Connection",
        description:
          "Internet serat optik cepat dan andal yang bersiap hadir untuk rumah serta Usaha Kecil dan Menengah (UKM) di berbagai kota besar Indonesia.",
        statusBadge: "Persiapan peluncuran · Kota besar Indonesia",
        columns: {
          navigation: "Jelajahi",
          principles: "Prinsip ISEE",
          connect: "Kantor & Kontak",
        },
        addressShort:
          "Gd. Jaya Lantai 9, Jl. M.H. Thamrin No. 12, Kel. Kebon Sirih, Kec. Menteng, Jakarta Pusat 10340, Indonesia",
        mapsLabel: "Google Maps",
        copyright: "© {{year}} Yellowfiber. Seluruh hak cipta dilindungi.",
        note: "Tahap ekspansi jaringan dan jadwal peluncuran terus bertumbuh di berbagai kota Indonesia. Untuk kerja sama atau pertanyaan korporat, hubungi corporate@yellowfiber.co.id.",
      },
    },
  },
};
