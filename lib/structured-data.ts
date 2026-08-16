// Structured data (schema.org JSON-LD) migrated verbatim from the
// source page's <script type="application/ld+json"> blocks.

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "PAKUANTARA",
  "url": "https://pakuantara.com",
  "description": "Studio pengembangan aplikasi web, desktop, dan mobile untuk startup, UMKM, enterprise, dan instansi pemerintah.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bandung",
    "addressRegion": "Jawa Barat",
    "addressCountry": "ID"
  },
  "email": "contact@pakuantara.com",
  "telephone": "+62-899-256-0666",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+62-899-256-0666",
      "email": "contact@pakuantara.com",
      "contactType": "customer service",
      "areaServed": "ID"
    }
  ],
  "sameAs": [
    "https://linkedin.com/company/pakuantara",
    "https://instagram.com/pakuantara",
    "https://github.com/pakuantara",
    "https://twitter.com/pakuantara"
  ]
} as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "PAKUANTARA",
  "url": "https://pakuantara.com/",
  "inLanguage": "id"
} as const;

export const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "PAKUANTARA | Studio Pengembangan Aplikasi Web, Desktop & Mobile",
  "description": "PAKUANTARA merancang dan membangun aplikasi web, desktop, dan mobile untuk startup, UMKM, enterprise, hingga instansi pemerintah. Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh.",
  "url": "https://pakuantara.com/",
  "inLanguage": "id",
  "isPartOf": {
    "@type": "WebSite",
    "url": "https://pakuantara.com/"
  }
} as const;

export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "Service",
      "position": 1,
      "name": "Pengembangan Aplikasi Web",
      "description": "Dashboard internal, platform pelanggan, hingga sistem publik berskala besar yang dibangun agar aman dan mudah dipelihara.",
      "provider": {
        "@type": "Organization",
        "name": "PAKUANTARA",
        "url": "https://pakuantara.com"
      },
      "areaServed": "ID"
    },
    {
      "@type": "Service",
      "position": 2,
      "name": "Pengembangan Aplikasi Desktop",
      "description": "Aplikasi operasional lintas platform untuk kebutuhan internal yang menuntut performa tinggi dan kontrol data penuh.",
      "provider": {
        "@type": "Organization",
        "name": "PAKUANTARA",
        "url": "https://pakuantara.com"
      },
      "areaServed": "ID"
    },
    {
      "@type": "Service",
      "position": 3,
      "name": "Pengembangan Aplikasi Mobile",
      "description": "Aplikasi native dan cross-platform yang responsif untuk pelanggan akhir maupun tim lapangan.",
      "provider": {
        "@type": "Organization",
        "name": "PAKUANTARA",
        "url": "https://pakuantara.com"
      },
      "areaServed": "ID"
    }
  ]
} as const;

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Berapa lama waktu pengerjaan proyek?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bergantung pada kompleksitas. Aplikasi web sederhana umumnya 4–8 minggu, sementara sistem enterprise atau instansi dengan integrasi kompleks dapat memakan waktu 3–6 bulan. Estimasi rinci diberikan setelah tahap discovery."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana skema harga dan pembayaran?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Kami menggunakan skema harga tetap per fase proyek dengan pembayaran bertahap sesuai milestone. Untuk kebutuhan berkelanjutan, tersedia juga skema retainer bulanan."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah PAKUANTARA menangani hosting dan deployment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya. Kami membantu penyiapan infrastruktur, deployment, dan konfigurasi keamanan awal, baik di server milik klien maupun infrastruktur cloud pilihan bersama."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia dukungan setelah sistem diluncurkan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Setiap proyek menyertakan masa dukungan pascaluncur, dengan opsi kontrak pemeliharaan lanjutan untuk perbaikan, pembaruan, dan pengembangan fitur baru."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah bisa menangani proyek untuk instansi pemerintah dengan proses pengadaan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bisa. Kami berpengalaman menyesuaikan dokumentasi teknis dan alur kerja dengan proses pengadaan instansi, termasuk kebutuhan pelaporan dan kepatuhan standar."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah aplikasi dapat dikembangkan dengan standar keamanan informasi?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya. Untuk proyek yang membutuhkan kontrol keamanan lebih tinggi, requirement dan kontrol keamanan dapat dimasukkan sejak discovery, desain, pengembangan, pengujian, hingga deployment. Pendekatan dapat dipetakan ke kebutuhan keamanan informasi yang relevan, termasuk area yang dinilai dalam Indeks KAMI BSSN, tanpa mengklaim sertifikasi atau kepatuhan otomatis."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana jika kebutuhan berubah di tengah proyek?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Perubahan kebutuhan dievaluasi melalui proses change request yang transparan, mencakup dampak terhadap jadwal dan biaya sebelum disepakati bersama."
      }
    }
  ]
} as const;
