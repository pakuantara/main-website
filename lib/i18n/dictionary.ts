/**
 * Translation dictionary migrated verbatim from pakuantara_beta.html (#i18n-data).
 * Source of truth: content only. Do not add keys here without adding them to
 * BOTH locales, or the TranslationKey union / build will fail type-checking.
 */

export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'id';

export type TranslationKey =
    "about.description_1"
  | "about.description_2"
  | "about.eyebrow"
  | "about.principle1.description"
  | "about.principle1.title"
  | "about.principle2.description"
  | "about.principle2.title"
  | "about.principle3.description"
  | "about.principle3.title"
  | "about.principle4.description"
  | "about.principle4.title"
  | "about.stat_founded_label"
  | "about.stat_hq_label"
  | "about.stat_method_label"
  | "about.stat_method_value"
  | "about.stat_platform_label"
  | "about.stat_status_label"
  | "about.stat_status_value"
  | "about.title"
  | "brand.tagline"
  | "contact.company_label"
  | "contact.consent"
  | "contact.description"
  | "contact.email_email"
  | "contact.email_label"
  | "contact.email_name"
  | "contact.email_requirements"
  | "contact.email_subject"
  | "contact.eyebrow"
  | "contact.message_label"
  | "contact.message_placeholder"
  | "contact.name_label"
  | "contact.phone_label"
  | "contact.status_opening_email"
  | "contact.studio_label"
  | "contact.submit"
  | "contact.title"
  | "contact.type_desktop"
  | "contact.type_label"
  | "contact.type_mobile"
  | "contact.type_other"
  | "contact.type_web"
  | "cta.button"
  | "cta.description"
  | "cta.eyebrow"
  | "cta.title"
  | "deliverables.deployment.description"
  | "deliverables.deployment.title"
  | "deliverables.description"
  | "deliverables.design.description"
  | "deliverables.design.title"
  | "deliverables.documentation.description"
  | "deliverables.documentation.title"
  | "deliverables.eyebrow"
  | "deliverables.qa.description"
  | "deliverables.qa.title"
  | "deliverables.requirements.description"
  | "deliverables.requirements.title"
  | "deliverables.support.description"
  | "deliverables.support.title"
  | "deliverables.title"
  | "engagement.dedicated.description"
  | "engagement.dedicated.title"
  | "engagement.eyebrow"
  | "engagement.fixed.description"
  | "engagement.fixed.title"
  | "engagement.partnership.description"
  | "engagement.partnership.title"
  | "engagement.title"
  | "faq.a1"
  | "faq.a2"
  | "faq.a3"
  | "faq.a4"
  | "faq.a5"
  | "faq.a6"
  | "faq.a7"
  | "faq.description"
  | "faq.q1"
  | "faq.q2"
  | "faq.q3"
  | "faq.q4"
  | "faq.q5"
  | "faq.q6"
  | "faq.q7"
  | "faq.title"
  | "footer.copyright_suffix"
  | "footer.description"
  | "footer.nav_heading"
  | "footer.nav_process"
  | "footer.nav_security_app"
  | "footer.privacy"
  | "footer.terms"
  | "hero.cta"
  | "hero.description"
  | "hero.eyebrow"
  | "hero.title"
  | "industries.enterprise.description"
  | "industries.enterprise.title"
  | "industries.eyebrow"
  | "industries.government.description"
  | "industries.government.title"
  | "industries.integration.description"
  | "industries.integration.title"
  | "industries.modernization.description"
  | "industries.modernization.title"
  | "industries.new_application.description"
  | "industries.new_application.title"
  | "industries.sme.description"
  | "industries.sme.title"
  | "industries.title"
  | "language.switch_to_en"
  | "language.switch_to_id"
  | "meta.description"
  | "meta.og_description"
  | "meta.title"
  | "nav.about"
  | "nav.about_desc"
  | "nav.aria_label"
  | "nav.back_to_top"
  | "nav.contact"
  | "nav.contact_desc"
  | "nav.faq"
  | "nav.faq_desc"
  | "nav.home_aria_label"
  | "nav.menu_close"
  | "nav.menu_open"
  | "nav.process"
  | "nav.process_desc"
  | "nav.security"
  | "nav.security_desc"
  | "nav.services"
  | "nav.services_desc"
  | "nav.solutions"
  | "nav.solutions_desc"
  | "security.controls.access.description"
  | "security.controls.access.title"
  | "security.controls.auth.description"
  | "security.controls.auth.title"
  | "security.controls.backup.description"
  | "security.controls.backup.title"
  | "security.controls.data.description"
  | "security.controls.data.title"
  | "security.controls.eyebrow"
  | "security.controls.title"
  | "security.data.description"
  | "security.data.title"
  | "security.description"
  | "security.development.description"
  | "security.development.title"
  | "security.evidence.description"
  | "security.evidence.title"
  | "security.eyebrow"
  | "security.identity.description"
  | "security.identity.title"
  | "security.logging.description"
  | "security.logging.title"
  | "security.project_specific.description"
  | "security.project_specific.title"
  | "security.risk.description"
  | "security.risk.title"
  | "security.title"
  | "services.description"
  | "services.desktop.description"
  | "services.desktop.title"
  | "services.eyebrow"
  | "services.mobile.description"
  | "services.mobile.title"
  | "services.title"
  | "services.web.description"
  | "services.web.title"
  | "solutions.api.description"
  | "solutions.api.title"
  | "solutions.automation.description"
  | "solutions.automation.title"
  | "solutions.dashboard.description"
  | "solutions.dashboard.title"
  | "solutions.description"
  | "solutions.eyebrow"
  | "solutions.management.description"
  | "solutions.management.title"
  | "solutions.portal.description"
  | "solutions.portal.title"
  | "solutions.saas.description"
  | "solutions.saas.title"
  | "solutions.title"
  | "stack.business.description"
  | "stack.business.title"
  | "stack.description"
  | "stack.eyebrow"
  | "stack.integration.description"
  | "stack.integration.title"
  | "stack.modernization.description"
  | "stack.modernization.title"
  | "stack.platforms.description"
  | "stack.platforms.title"
  | "stack.portals.description"
  | "stack.portals.title"
  | "stack.saas.description"
  | "stack.saas.title"
  | "stack.title"
  | "support.bugfix.description"
  | "support.bugfix.title"
  | "support.description"
  | "support.eyebrow"
  | "support.feature.description"
  | "support.feature.title"
  | "support.maintenance.description"
  | "support.maintenance.title"
  | "support.performance.description"
  | "support.performance.title"
  | "support.title"
  | "testing.code_review.description"
  | "testing.code_review.title"
  | "testing.description"
  | "testing.eyebrow"
  | "testing.functional.description"
  | "testing.functional.title"
  | "testing.performance.description"
  | "testing.performance.title"
  | "testing.regression.description"
  | "testing.regression.title"
  | "testing.release.description"
  | "testing.release.title"
  | "testing.security.description"
  | "testing.security.title"
  | "testing.title"
  | "trust.aria_label"
  | "trust.enterprise"
  | "trust.government"
  | "trust.label"
  | "trust.private"
  | "trust.sme"
  | "trust.startup"
  | "why.eyebrow"
  | "why.item1.description"
  | "why.item1.title"
  | "why.item2.description"
  | "why.item2.title"
  | "why.item3.description"
  | "why.item3.title"
  | "why.item4.description"
  | "why.item4.title"
  | "why.title"
  | "workflow.description"
  | "workflow.eyebrow"
  | "workflow.step1.description"
  | "workflow.step1.title"
  | "workflow.step2.description"
  | "workflow.step2.title"
  | "workflow.step3.description"
  | "workflow.step3.title"
  | "workflow.step4.description"
  | "workflow.step4.title"
  | "workflow.step5.description"
  | "workflow.step5.title"
  | "workflow.step6.description"
  | "workflow.step6.title"
  | "workflow.title"
;

export const dictionary: Record<Locale, Record<TranslationKey, string>> = {
  id: {
    "about.description_1": "PAKUANTARA adalah studio pengembangan perangkat lunak yang berangkat dari prinsip sederhana: sistem yang baik harus kokoh secara arsitektur sekaligus mudah dipakai oleh manusia yang menjalankannya sehari-hari.",
    "about.description_2": "Kami bekerja lintas platform, yaitu web, desktop, dan mobile, dengan satu tim inti yang memahami konteks bisnis klien secara utuh, bukan sekadar mengeksekusi spesifikasi. Setiap proyek didokumentasikan, diuji, dan diserahkan dengan arsitektur yang siap dikembangkan lebih lanjut oleh tim internal klien maupun kami.",
    "about.eyebrow": "TENTANG PAKUANTARA",
    "about.principle1.description": "Keputusan teknis didasarkan pada kebutuhan nyata, bukan tren.",
    "about.principle1.title": "Rekayasa Terukur",
    "about.principle2.description": "Progres dan keputusan teknis selalu terlihat oleh klien.",
    "about.principle2.title": "Kolaborasi Transparan",
    "about.principle3.description": "Arsitektur dirancang untuk menampung pertumbuhan, bukan ditambal belakangan.",
    "about.principle3.title": "Skalabilitas Sejak Awal",
    "about.principle4.description": "Hubungan kerja berlanjut setelah sistem resmi berjalan.",
    "about.principle4.title": "Dukungan Purnaluncur",
    "about.stat_founded_label": "DIDIRIKAN",
    "about.stat_hq_label": "BASIS OPERASI",
    "about.stat_method_label": "METODE KERJA",
    "about.stat_method_value": "Agile Terstruktur",
    "about.stat_platform_label": "FOKUS PLATFORM",
    "about.stat_status_label": "STATUS",
    "about.stat_status_value": "Saat ini tidak menerima proyek baru.",
    "about.title": "Satu tim dengan standar rekayasa yang konsisten.",
    "brand.tagline": "Studio Perangkat Lunak",
    "contact.company_label": "Perusahaan / Instansi",
    "contact.consent": "Saya menyetujui PAKUANTARA menghubungi saya terkait permintaan proyek ini.",
    "contact.description": "Tim kami akan merespons dalam 1×24 jam kerja untuk menjadwalkan sesi konsultasi awal tanpa biaya.",
    "contact.email_email": "Email",
    "contact.email_label": "Email",
    "contact.email_name": "Nama",
    "contact.email_requirements": "Kebutuhan:",
    "contact.email_subject": "Permintaan Proyek PAKUANTARA",
    "contact.eyebrow": "KONTAK",
    "contact.message_label": "Ceritakan kebutuhan Anda",
    "contact.message_placeholder": "Contoh: kami butuh sistem pencatatan inventori untuk 12 cabang toko...",
    "contact.name_label": "Nama lengkap",
    "contact.phone_label": "Telepon",
    "contact.status_opening_email": "Membuka aplikasi email untuk mengirim permintaan...",
    "contact.studio_label": "Studio",
    "contact.submit": "Kirim Permintaan Proyek",
    "contact.title": "Ceritakan kebutuhan sistem Anda.",
    "contact.type_desktop": "Aplikasi Desktop",
    "contact.type_label": "Jenis proyek",
    "contact.type_mobile": "Aplikasi Mobile",
    "contact.type_other": "Lainnya / Belum yakin",
    "contact.type_web": "Aplikasi Web",
    "cta.button": "Jadwalkan Konsultasi",
    "cta.description": "Mari diskusikan kebutuhan, cakupan pekerjaan, dan estimasi waktu tanpa komitmen di awal.",
    "cta.eyebrow": "SIAP MEMULAI",
    "cta.title": "Punya rencana sistem yang ingin segera diwujudkan?",
    "deliverables.deployment.description": "Bantuan deployment dan konfigurasi lingkungan produksi dapat disiapkan sesuai kebutuhan.",
    "deliverables.deployment.title": "Deployment",
    "deliverables.description": "Ruang lingkup disesuaikan dengan proyek, tetapi proses kerja kami selalu mengarah pada hasil yang dapat digunakan, dipelihara, dan dikembangkan.",
    "deliverables.design.description": "Struktur aplikasi, alur data, dan rancangan antarmuka disiapkan sesuai kebutuhan proyek.",
    "deliverables.design.title": "Rancangan Sistem",
    "deliverables.documentation.description": "Dokumentasi teknis dan penggunaan disiapkan sesuai kebutuhan serah terima proyek.",
    "deliverables.documentation.title": "Dokumentasi",
    "deliverables.eyebrow": "HASIL KERJA",
    "deliverables.qa.description": "Fitur diuji sebelum digunakan untuk membantu memastikan fungsi berjalan sesuai ruang lingkup.",
    "deliverables.qa.title": "Jaminan Kualitas",
    "deliverables.requirements.description": "Ruang lingkup, kebutuhan pengguna, dan prioritas fitur dirumuskan sebelum pengembangan dimulai.",
    "deliverables.requirements.title": "Analisis Kebutuhan",
    "deliverables.support.description": "Setelah peluncuran, tersedia dukungan dan pengembangan lanjutan sesuai kesepakatan proyek.",
    "deliverables.support.title": "Dukungan",
    "deliverables.title": "Apa yang Anda dapatkan dari setiap proyek.",
    "engagement.dedicated.description": "Tim pengembangan yang bekerja fokus pada kebutuhan produk atau sistem tertentu.",
    "engagement.dedicated.title": "Tim Dedikasi",
    "engagement.eyebrow": "MODEL KERJA SAMA",
    "engagement.fixed.description": "Cocok untuk ruang lingkup dan milestone yang dapat didefinisikan sejak awal.",
    "engagement.fixed.title": "Proyek Tetap",
    "engagement.partnership.description": "Pengembangan, maintenance, dan peningkatan sistem secara berkelanjutan.",
    "engagement.partnership.title": "Kemitraan Jangka Panjang",
    "engagement.title": "Cara bekerja sama dapat disesuaikan dengan proyek.",
    "faq.a1": "Bergantung pada kompleksitas. Aplikasi web sederhana umumnya 4–8 minggu, sementara sistem enterprise atau instansi dengan integrasi kompleks dapat memakan waktu 3–6 bulan. Estimasi rinci diberikan setelah tahap discovery.",
    "faq.a2": "Kami menggunakan skema harga tetap per fase proyek dengan pembayaran bertahap sesuai milestone. Untuk kebutuhan berkelanjutan, tersedia juga skema retainer bulanan.",
    "faq.a3": "Ya. Kami membantu penyiapan infrastruktur, deployment, dan konfigurasi keamanan awal, baik di server milik klien maupun infrastruktur cloud pilihan bersama.",
    "faq.a4": "Setiap proyek menyertakan masa dukungan pascaluncur, dengan opsi kontrak pemeliharaan lanjutan untuk perbaikan, pembaruan, dan pengembangan fitur baru.",
    "faq.a5": "Bisa. Kami berpengalaman menyesuaikan dokumentasi teknis dan alur kerja dengan proses pengadaan instansi, termasuk kebutuhan pelaporan dan kepatuhan standar.",
    "faq.a6": "Ya. Untuk proyek yang membutuhkan kontrol keamanan lebih tinggi, requirement dan kontrol keamanan dapat dimasukkan sejak discovery, desain, pengembangan, pengujian, hingga deployment. Pendekatan dapat dipetakan ke kebutuhan keamanan informasi yang relevan, termasuk area yang dinilai dalam Indeks KAMI BSSN, tanpa mengklaim sertifikasi atau kepatuhan otomatis.",
    "faq.a7": "Perubahan kebutuhan dievaluasi melalui proses change request yang transparan, mencakup dampak terhadap jadwal dan biaya sebelum disepakati bersama.",
    "faq.description": "Tidak menemukan jawaban yang dicari? Hubungi kami langsung melalui bagian kontak.",
    "faq.q1": "Berapa lama waktu pengerjaan proyek?",
    "faq.q2": "Bagaimana skema harga dan pembayaran?",
    "faq.q3": "Apakah PAKUANTARA menangani hosting dan deployment?",
    "faq.q4": "Apakah tersedia dukungan setelah sistem diluncurkan?",
    "faq.q5": "Apakah bisa menangani proyek untuk instansi pemerintah dengan proses pengadaan?",
    "faq.q6": "Apakah aplikasi dapat dikembangkan dengan standar keamanan informasi?",
    "faq.q7": "Bagaimana jika kebutuhan berubah di tengah proyek?",
    "faq.title": "Pertanyaan yang sering diajukan.",
    "footer.copyright_suffix": "Seluruh hak cipta dilindungi.",
    "footer.description": "PAKUANTARA adalah perusahaan pengembangan perangkat lunak yang menyediakan layanan pembuatan aplikasi web, desktop, dan mobile, serta mengembangkan solusi perangkat lunak siap pakai untuk berbagai kebutuhan bisnis.",
    "footer.nav_heading": "Navigasi",
    "footer.nav_process": "Proses Kerja",
    "footer.nav_security_app": "Keamanan Aplikasi",
    "footer.privacy": "Kebijakan Privasi",
    "footer.terms": "Syarat Layanan",
    "hero.cta": "Konsultasikan Kebutuhan Anda",
    "hero.description": "PAKUANTARA merancang dan mengembangkan perangkat lunak yang disesuaikan dengan kebutuhan organisasi, mulai dari aplikasi web, mobile, hingga sistem terintegrasi, dengan memperhatikan kualitas, keamanan, dan keberlanjutan pengembangan.",
    "hero.eyebrow": "STUDIO PENGEMBANGAN PERANGKAT LUNAK",
    "hero.title": "Pengembangan perangkat lunak untuk kebutuhan bisnis Anda.",
    "industries.enterprise.description": "Aplikasi operasional, dashboard, workflow, dan integrasi untuk organisasi yang sedang bertumbuh.",
    "industries.enterprise.title": "Business & Enterprise",
    "industries.eyebrow": "INDUSTRI & JENIS PROYEK",
    "industries.government.description": "Sistem layanan dan administrasi dengan perhatian pada dokumentasi, keamanan, dan keterlacakan.",
    "industries.government.title": "Publik & Pemerintahan",
    "industries.integration.description": "Menghubungkan, memperbaiki, dan mengembangkan sistem yang sudah digunakan.",
    "industries.integration.title": "Integrasi & Pemeliharaan",
    "industries.modernization.description": "Memperbarui sistem lama tanpa mengabaikan kebutuhan operasional yang sudah berjalan.",
    "industries.modernization.title": "Modernisasi Sistem",
    "industries.new_application.description": "Membangun aplikasi baru dari discovery hingga deployment.",
    "industries.new_application.title": "Aplikasi Baru",
    "industries.sme.description": "Produk digital dan sistem internal yang dapat berkembang mengikuti perubahan bisnis.",
    "industries.sme.title": "UMKM & Startup",
    "industries.title": "Konteks bisnis menentukan pendekatan teknis.",
    "language.switch_to_en": "Switch language to English",
    "language.switch_to_id": "Ganti bahasa ke Indonesia",
    "meta.description": "PAKUANTARA merancang dan membangun aplikasi web, desktop, dan mobile untuk startup, UMKM, enterprise, hingga instansi pemerintah. Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh.",
    "meta.og_description": "Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh untuk startup, UMKM, enterprise, dan instansi pemerintah.",
    "meta.title": "PAKUANTARA | Studio Pengembangan Aplikasi Web, Desktop & Mobile",
    "nav.about": "Tentang",
    "nav.about_desc": "Tentang PAKUANTARA",
    "nav.aria_label": "Navigasi utama",
    "nav.back_to_top": "Kembali ke atas",
    "nav.contact": "Kontak",
    "nav.contact_desc": "Mulai konsultasi",
    "nav.faq": "FAQ",
    "nav.faq_desc": "Pertanyaan umum",
    "nav.home_aria_label": "PAKUANTARA | Beranda",
    "nav.menu_close": "Tutup menu",
    "nav.menu_open": "Buka menu",
    "nav.process": "Proses",
    "nav.process_desc": "Cara kami bekerja",
    "nav.security": "Keamanan",
    "nav.security_desc": "Security by design",
    "nav.services": "Layanan",
    "nav.services_desc": "Web, Desktop, Mobile",
    "nav.solutions": "Solusi",
    "nav.solutions_desc": "Sistem untuk bisnis",
    "security.controls.access.description": "Hak akses dapat disusun berdasarkan peran dan kebutuhan pengguna.",
    "security.controls.access.title": "Kontrol Akses",
    "security.controls.auth.description": "Mekanisme autentikasi disesuaikan dengan kebutuhan dan tingkat risiko aplikasi.",
    "security.controls.auth.title": "Autentikasi",
    "security.controls.backup.description": "Strategi pencadangan dapat diterapkan untuk mengurangi risiko kehilangan data.",
    "security.controls.backup.title": "Strategi Backup",
    "security.controls.data.description": "Perlindungan data dipertimbangkan pada penyimpanan dan perpindahan data.",
    "security.controls.data.title": "Perlindungan Data",
    "security.controls.eyebrow": "KONTROL KEAMANAN",
    "security.controls.title": "Kontrol disesuaikan dengan risiko dan kebutuhan aplikasi.",
    "security.data.description": "Klasifikasi data, perlindungan saat transit dan penyimpanan, validasi input, serta pengelolaan retensi sesuai kebutuhan.",
    "security.data.title": "Perlindungan Data",
    "security.description": "Untuk proyek yang membutuhkan kontrol keamanan tambahan, requirement keamanan dipertimbangkan dari analisis risiko hingga operasi sistem. Kontrol dipilih berdasarkan jenis aplikasi, data yang diproses, dan kebutuhan operasional proyek.",
    "security.development.description": "Security requirement, code review, dependency review, pengujian keamanan, dan hardening sebelum deployment.",
    "security.development.title": "Pengembangan Aman",
    "security.evidence.description": "Requirement, hasil pengujian, konfigurasi, review, dan dokumentasi dapat disiapkan sebagai evidence proyek sesuai ruang lingkup.",
    "security.evidence.title": "Bukti Keamanan",
    "security.eyebrow": "KEAMANAN PERANGKAT LUNAK",
    "security.identity.description": "Authentication, role-based access control, least privilege, session security, dan opsi MFA sesuai kebutuhan proyek.",
    "security.identity.title": "Identitas & Akses",
    "security.logging.description": "Audit trail, monitoring, backup, restore testing, dan prosedur penanganan insiden untuk sistem yang membutuhkan kontrol tambahan.",
    "security.logging.title": "Logging & Pemulihan",
    "security.project_specific.description": "Kontrol dipilih berdasarkan risiko dan kebutuhan klien. Tidak semua aplikasi membutuhkan tingkat kontrol yang sama.",
    "security.project_specific.title": "Sesuai Kebutuhan Proyek",
    "security.risk.description": "Risiko keamanan diidentifikasi berdasarkan aset, proses bisnis, data, pengguna, integrasi, dan lingkungan deployment.",
    "security.risk.title": "Penilaian Risiko",
    "security.title": "Keamanan dimulai sebelum kode ditulis.",
    "services.description": "Kami menangani seluruh siklus pengembangan dari perancangan arsitektur hingga pemeliharaan pascaluncur untuk tiga jenis platform utama.",
    "services.desktop.description": "Aplikasi operasional lintas platform untuk kebutuhan internal yang menuntut performa tinggi dan kontrol data penuh.",
    "services.desktop.title": "Pengembangan Aplikasi Desktop",
    "services.eyebrow": "LAYANAN",
    "services.mobile.description": "Aplikasi native dan cross-platform yang responsif untuk pelanggan akhir maupun tim lapangan.",
    "services.mobile.title": "Pengembangan Aplikasi Mobile",
    "services.title": "Tiga platform, satu alur kerja rekayasa yang konsisten.",
    "services.web.description": "Dashboard internal, platform pelanggan, hingga sistem publik berskala besar yang dibangun agar aman dan mudah dipelihara.",
    "services.web.title": "Pengembangan Aplikasi Web",
    "solutions.api.description": "Integrasi aplikasi, database, layanan pihak ketiga, dan sistem internal agar data tetap terhubung.",
    "solutions.api.title": "API & Integrasi",
    "solutions.automation.description": "Otomatisasi proses kerja untuk mengurangi pekerjaan manual dan meningkatkan keterlacakan data.",
    "solutions.automation.title": "Digitalisasi Proses",
    "solutions.dashboard.description": "Dashboard untuk memantau data, kinerja, transaksi, dan aktivitas operasional.",
    "solutions.dashboard.title": "Dashboard Bisnis",
    "solutions.description": "Kami membantu mengubah proses kerja yang masih manual, terpisah, atau sulit dipantau menjadi sistem yang lebih terstruktur.",
    "solutions.eyebrow": "SOLUSI",
    "solutions.management.description": "Sistem internal untuk mengelola pengguna, data, proses kerja, dan administrasi.",
    "solutions.management.title": "Sistem Manajemen",
    "solutions.portal.description": "Portal pelanggan untuk akses informasi, layanan, dokumen, dan aktivitas akun.",
    "solutions.portal.title": "Portal Pelanggan",
    "solutions.saas.description": "Produk software berbasis web yang disesuaikan dengan model bisnis dan kebutuhan pengguna.",
    "solutions.saas.title": "SaaS Kustom",
    "solutions.title": "Sistem yang dibangun mengikuti kebutuhan operasional Anda.",
    "stack.business.description": "Sistem untuk mengelola proses bisnis, transaksi, operasional, dan pelaporan.",
    "stack.business.title": "Aplikasi Bisnis",
    "stack.description": "Kami membangun software dari kebutuhan operasional nyata, mulai dari aplikasi baru hingga modernisasi dan integrasi sistem yang sudah berjalan.",
    "stack.eyebrow": "APA YANG KAMI BANGUN",
    "stack.integration.description": "Penghubungan aplikasi, API, database, dan layanan pihak ketiga agar aliran data tetap terstruktur.",
    "stack.integration.title": "Integrasi Sistem",
    "stack.modernization.description": "Peningkatan aplikasi lama agar lebih mudah dipelihara, diintegrasikan, dan dikembangkan.",
    "stack.modernization.title": "Modernisasi Sistem",
    "stack.platforms.description": "Platform terpusat untuk pengguna, data, workflow, dan administrasi internal.",
    "stack.platforms.title": "Platform Manajemen",
    "stack.portals.description": "Portal pelanggan dan partner untuk akses layanan, dokumen, dan informasi akun.",
    "stack.portals.title": "Portal Pelanggan",
    "stack.saas.description": "Produk software berbasis layanan yang dirancang sesuai model bisnis dan kebutuhan pengguna.",
    "stack.saas.title": "SaaS Kustom",
    "stack.title": "Produk dan sistem yang mengikuti cara kerja bisnis Anda.",
    "support.bugfix.description": "Menangani masalah aplikasi yang ditemukan setelah sistem digunakan.",
    "support.bugfix.title": "Perbaikan Bug",
    "support.description": "Pengembangan tidak berhenti ketika aplikasi diluncurkan. Kami dapat membantu menjaga sistem tetap aman, stabil, dan relevan dengan kebutuhan bisnis.",
    "support.eyebrow": "PEMELIHARAAN & DUKUNGAN",
    "support.feature.description": "Pengembangan fitur baru berdasarkan perubahan kebutuhan bisnis.",
    "support.feature.title": "Pengembangan Fitur",
    "support.maintenance.description": "Pembaruan dependency, konfigurasi, keamanan, dan kebutuhan teknis lainnya.",
    "support.maintenance.title": "Pemeliharaan Sistem",
    "support.performance.description": "Optimasi aplikasi dan database ketika beban penggunaan meningkat.",
    "support.performance.title": "Performa",
    "support.title": "Pendampingan setelah sistem digunakan.",
    "testing.code_review.description": "Perubahan penting ditinjau untuk menjaga kualitas dan maintainability.",
    "testing.code_review.title": "Code Review",
    "testing.description": "Pendekatan pengujian disesuaikan dengan risiko dan kompleksitas aplikasi, sehingga kualitas tidak bergantung pada satu jenis pengujian saja.",
    "testing.eyebrow": "JAMINAN KUALITAS",
    "testing.functional.description": "Memastikan fitur berjalan sesuai kebutuhan dan acceptance criteria.",
    "testing.functional.title": "Pengujian Fungsional",
    "testing.performance.description": "Performa dievaluasi berdasarkan beban dan kebutuhan sistem.",
    "testing.performance.title": "Pengujian Performa",
    "testing.regression.description": "Fitur penting diperiksa kembali ketika perubahan sistem dilakukan.",
    "testing.regression.title": "Regresi",
    "testing.release.description": "Build dan konfigurasi produksi diverifikasi sebelum rilis.",
    "testing.release.title": "Verifikasi Rilis",
    "testing.security.description": "Kontrol keamanan diperiksa sesuai tingkat risiko aplikasi.",
    "testing.security.title": "Pengujian Keamanan",
    "testing.title": "Sistem diuji sebelum diserahkan.",
    "trust.aria_label": "Sektor yang dilayani",
    "trust.enterprise": "ENTERPRISE",
    "trust.government": "INSTANSI PEMERINTAH",
    "trust.label": "Dipercaya oleh tim lintas sektor",
    "trust.private": "PERUSAHAAN SWASTA",
    "trust.sme": "UMKM",
    "trust.startup": "STARTUP",
    "why.eyebrow": "MENGAPA PAKUANTARA",
    "why.item1.description": "Sistem dirancang modular agar mudah diperluas seiring bisnis berkembang.",
    "why.item1.title": "Arsitektur yang Bisa Bertumbuh",
    "why.item2.description": "Standar keamanan diterapkan sejak tahap perancangan, bukan ditambal di akhir.",
    "why.item2.title": "Keamanan Sejak Desain",
    "why.item3.description": "Update progres rutin dan akses langsung ke tim pengembang, tanpa birokrasi berlapis.",
    "why.item3.title": "Komunikasi Transparan",
    "why.item4.description": "Pemeliharaan dan dukungan teknis berkelanjutan setelah sistem resmi berjalan.",
    "why.item4.title": "Dukungan Pascaluncur",
    "why.title": "Empat prinsip yang kami pegang di setiap proyek.",
    "workflow.description": "Setiap proyek melalui tahapan yang sama agar hasil kerja dapat diprediksi dan diaudit sejak awal.",
    "workflow.eyebrow": "ALUR KERJA",
    "workflow.step1.description": "Memetakan kebutuhan bisnis, pengguna, dan batasan teknis sebelum satu baris kode ditulis.",
    "workflow.step1.title": "Discovery & Analisis",
    "workflow.step2.description": "Menentukan struktur sistem, alur data, dan rancangan antarmuka yang akan dipakai.",
    "workflow.step2.title": "Perancangan Arsitektur",
    "workflow.step3.description": "Membangun sistem dalam siklus pendek dengan demo dan tinjauan berkala bersama klien.",
    "workflow.step3.title": "Pengembangan Iteratif",
    "workflow.step4.description": "Pengujian fungsional, keamanan, dan performa sebelum sistem dinyatakan siap rilis.",
    "workflow.step4.title": "Pengujian & QA",
    "workflow.step5.description": "Deployment terkendali, serah terima dokumentasi, dan pendampingan pascaluncur.",
    "workflow.step5.title": "Peluncuran & Dukungan",
    "workflow.step6.description": "Pemeliharaan sistem, perbaikan masalah, pembaruan dependency, dan pengembangan fitur lanjutan sesuai kebutuhan.",
    "workflow.step6.title": "Maintenance & Pengembangan",
    "workflow.title": "Enam tahap, dari kebutuhan hingga sistem yang berjalan.",
  },
  en: {
    "about.description_1": "PAKUANTARA is a software development studio built on a simple principle: good systems must be architecturally solid and easy for the people who use them every day.",
    "about.description_2": "We work across platforms, web, desktop, and mobile, with one core team that fully understands the client's business context rather than just executing specifications. Every project is documented, tested, and delivered with an architecture ready for further development by our team or the client's internal team.",
    "about.eyebrow": "ABOUT PAKUANTARA",
    "about.principle1.description": "Technical decisions are based on real needs, not trends.",
    "about.principle1.title": "Measured Engineering",
    "about.principle2.description": "Progress and technical decisions are always visible to the client.",
    "about.principle2.title": "Transparent Collaboration",
    "about.principle3.description": "Architecture is designed to accommodate growth, not patched on later.",
    "about.principle3.title": "Scalability From Day One",
    "about.principle4.description": "The working relationship continues after the system goes live.",
    "about.principle4.title": "Post-Launch Support",
    "about.stat_founded_label": "FOUNDED",
    "about.stat_hq_label": "OPERATIONS",
    "about.stat_method_label": "WORK METHOD",
    "about.stat_method_value": "Structured Agile",
    "about.stat_platform_label": "PLATFORMS",
    "about.stat_status_label": "STATUS",
    "about.stat_status_value": "Currently not accepting new projects",
    "about.title": "One team with a consistent engineering standard.",
    "brand.tagline": "Software Studio",
    "contact.company_label": "Company / Organization",
    "contact.consent": "I agree to let PAKUANTARA contact me regarding this project request.",
    "contact.description": "Our team will respond within 1×24 business hours to schedule a free initial consultation.",
    "contact.email_email": "Email",
    "contact.email_label": "Email",
    "contact.email_name": "Name",
    "contact.email_requirements": "Requirements:",
    "contact.email_subject": "PAKUANTARA Project Request",
    "contact.eyebrow": "CONTACT",
    "contact.message_label": "Tell us about your needs",
    "contact.message_placeholder": "Example: we need an inventory tracking system for 12 store branches...",
    "contact.name_label": "Full name",
    "contact.phone_label": "Phone",
    "contact.status_opening_email": "Opening your email app to send the request...",
    "contact.studio_label": "Studio",
    "contact.submit": "Send Project Request",
    "contact.title": "Tell us about your system needs.",
    "contact.type_desktop": "Desktop Applications",
    "contact.type_label": "Project type",
    "contact.type_mobile": "Mobile Applications",
    "contact.type_other": "Other / Not sure yet",
    "contact.type_web": "Web Applications",
    "cta.button": "Schedule a Consultation",
    "cta.description": "Let's discuss your needs, scope of work, and timeline estimate, no upfront commitment.",
    "cta.eyebrow": "READY TO START",
    "cta.title": "Have a system plan you want to bring to life?",
    "deliverables.deployment.description": "Deployment assistance and production environment configuration can be arranged as needed.",
    "deliverables.deployment.title": "Deployment",
    "deliverables.description": "Scope varies by project, but our process always leads to results that can be used, maintained, and extended.",
    "deliverables.design.description": "Application structure, data flow, and interface design are prepared according to project needs.",
    "deliverables.design.title": "System Design",
    "deliverables.documentation.description": "Technical and usage documentation is prepared according to project handover needs.",
    "deliverables.documentation.title": "Documentation",
    "deliverables.eyebrow": "DELIVERABLES",
    "deliverables.qa.description": "Features are tested before use to help ensure they function according to scope.",
    "deliverables.qa.title": "Quality Assurance",
    "deliverables.requirements.description": "Scope, user needs, and feature priorities are defined before development begins.",
    "deliverables.requirements.title": "Requirements Analysis",
    "deliverables.support.description": "After launch, support and further development are available according to the project agreement.",
    "deliverables.support.title": "Support",
    "deliverables.title": "What you get from every project.",
    "engagement.dedicated.description": "A development team focused on the needs of a specific product or system.",
    "engagement.dedicated.title": "Dedicated Team",
    "engagement.eyebrow": "ENGAGEMENT MODEL",
    "engagement.fixed.description": "Suited for scope and milestones that can be defined upfront.",
    "engagement.fixed.title": "Fixed Project",
    "engagement.partnership.description": "Ongoing development, maintenance, and system improvement.",
    "engagement.partnership.title": "Long-Term Partnership",
    "engagement.title": "The way we work together can be tailored to the project.",
    "faq.a1": "It depends on complexity. A simple web application typically takes 4–8 weeks, while enterprise or government systems with complex integrations can take 3–6 months. A detailed estimate is provided after the discovery phase.",
    "faq.a2": "We use a fixed-price scheme per project phase, with staged payments tied to milestones. For ongoing needs, a monthly retainer scheme is also available.",
    "faq.a3": "Yes. We help set up infrastructure, deployment, and initial security configuration, whether on the client's own servers or a jointly chosen cloud infrastructure.",
    "faq.a4": "Every project includes a post-launch support period, with an optional ongoing maintenance contract for fixes, updates, and new feature development.",
    "faq.a5": "Yes. We're experienced in adapting technical documentation and workflows to agency procurement processes, including reporting requirements and standards compliance.",
    "faq.a6": "Yes. For projects requiring a higher level of security control, security requirements and controls can be incorporated from discovery, design, development, and testing through to deployment. The approach can be mapped to relevant information security needs, including areas assessed in BSSN's KAMI Index, without claiming automatic certification or compliance.",
    "faq.a7": "Requirement changes are evaluated through a transparent change request process, covering the impact on schedule and cost before being jointly agreed upon.",
    "faq.description": "Can't find the answer you're looking for? Contact us directly through the contact section.",
    "faq.q1": "How long does a project take?",
    "faq.q2": "What are the pricing and payment terms?",
    "faq.q3": "Does PAKUANTARA handle hosting and deployment?",
    "faq.q4": "Is support available after the system launches?",
    "faq.q5": "Can you handle government projects with a procurement process?",
    "faq.q6": "Can applications be developed to information security standards?",
    "faq.q7": "What if requirements change mid-project?",
    "faq.title": "Frequently asked questions.",
    "footer.copyright_suffix": "All rights reserved.",
    "footer.description": "PAKUANTARA is a software development company providing web, desktop, and mobile application development services, and building ready-to-use software solutions for a wide range of business needs.",
    "footer.nav_heading": "Navigation",
    "footer.nav_process": "Process",
    "footer.nav_security_app": "Application Security",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "hero.cta": "Consult Your Needs",
    "hero.description": "PAKUANTARA designs and builds software tailored to your organization's needs, from web and mobile applications to integrated systems, with attention to quality, security, and sustainable development.",
    "hero.eyebrow": "SOFTWARE DEVELOPMENT STUDIO",
    "hero.title": "Software development for your business needs.",
    "industries.enterprise.description": "Operational applications, dashboards, workflows, and integrations for growing organizations.",
    "industries.enterprise.title": "Business & Enterprise",
    "industries.eyebrow": "INDUSTRIES & PROJECT TYPES",
    "industries.government.description": "Service and administrative systems with attention to documentation, security, and traceability.",
    "industries.government.title": "Public Sector & Government",
    "industries.integration.description": "Connecting, fixing, and extending systems already in use.",
    "industries.integration.title": "Integration & Maintenance",
    "industries.modernization.description": "Upgrading legacy systems without disrupting existing operational needs.",
    "industries.modernization.title": "System Modernization",
    "industries.new_application.description": "Building new applications from discovery to deployment.",
    "industries.new_application.title": "New Application",
    "industries.sme.description": "Digital products and internal systems that can evolve alongside business change.",
    "industries.sme.title": "SMEs & Startups",
    "industries.title": "Business context shapes the technical approach.",
    "language.switch_to_en": "Switch language to English",
    "language.switch_to_id": "Ganti bahasa ke Indonesia",
    "meta.description": "PAKUANTARA designs and builds web, desktop, and mobile applications for startups, SMEs, enterprises, and government agencies. Measured, secure software engineering, built to grow.",
    "meta.og_description": "Measured, secure software engineering, built to grow, for startups, SMEs, enterprises, and government agencies.",
    "meta.title": "PAKUANTARA | Web, Desktop & Mobile Application Development Studio",
    "nav.about": "About",
    "nav.about_desc": "About PAKUANTARA",
    "nav.aria_label": "Main navigation",
    "nav.back_to_top": "Back to top",
    "nav.contact": "Contact",
    "nav.contact_desc": "Start a consultation",
    "nav.faq": "FAQ",
    "nav.faq_desc": "Common questions",
    "nav.home_aria_label": "PAKUANTARA | Home",
    "nav.menu_close": "Close menu",
    "nav.menu_open": "Open menu",
    "nav.process": "Process",
    "nav.process_desc": "How we work",
    "nav.security": "Security",
    "nav.security_desc": "Security by design",
    "nav.services": "Services",
    "nav.services_desc": "Web, Desktop, Mobile",
    "nav.solutions": "Solutions",
    "nav.solutions_desc": "Systems for business",
    "security.controls.access.description": "Access rights can be structured by role and user needs.",
    "security.controls.access.title": "Access Control",
    "security.controls.auth.description": "Authentication mechanisms are tailored to the application's needs and risk level.",
    "security.controls.auth.title": "Authentication",
    "security.controls.backup.description": "A backup strategy can be implemented to reduce the risk of data loss.",
    "security.controls.backup.title": "Backup Strategy",
    "security.controls.data.description": "Data protection is considered for both stored and transmitted data.",
    "security.controls.data.title": "Data Protection",
    "security.controls.eyebrow": "SECURITY CONTROLS",
    "security.controls.title": "Controls are tailored to the risk and needs of the application.",
    "security.data.description": "Data classification, protection in transit and at rest, input validation, and retention management as needed.",
    "security.data.title": "Data Protection",
    "security.description": "For projects that require additional security controls, security requirements are considered from risk analysis through system operation. Controls are chosen based on the type of application, the data being processed, and the project's operational needs.",
    "security.development.description": "Security requirements, code review, dependency review, security testing, and hardening before deployment.",
    "security.development.title": "Secure Development",
    "security.evidence.description": "Requirements, test results, configurations, reviews, and documentation can be prepared as project evidence based on scope.",
    "security.evidence.title": "Security Evidence",
    "security.eyebrow": "SOFTWARE SECURITY",
    "security.identity.description": "Authentication, role-based access control, least privilege, session security, and optional MFA based on project needs.",
    "security.identity.title": "Identity & Access",
    "security.logging.description": "Audit trails, monitoring, backups, restore testing, and incident response procedures for systems that need additional controls.",
    "security.logging.title": "Logging & Recovery",
    "security.project_specific.description": "Controls are chosen based on risk and client needs. Not every application requires the same level of control.",
    "security.project_specific.title": "Project Specific",
    "security.risk.description": "Security risks are identified based on assets, business processes, data, users, integrations, and the deployment environment.",
    "security.risk.title": "Risk Assessment",
    "security.title": "Security begins before a single line of code is written.",
    "services.description": "We handle the entire development cycle, from architecture design to post-launch maintenance, across three core platforms.",
    "services.desktop.description": "Cross-platform operational applications for internal needs that demand high performance and full data control.",
    "services.desktop.title": "Desktop Application Development",
    "services.eyebrow": "SERVICES",
    "services.mobile.description": "Responsive native and cross-platform apps for end customers and field teams alike.",
    "services.mobile.title": "Mobile Application Development",
    "services.title": "Three platforms, one consistent engineering workflow.",
    "services.web.description": "From internal dashboards and customer platforms to large-scale public systems, built to be secure and easy to maintain.",
    "services.web.title": "Web Application Development",
    "solutions.api.description": "Integrating applications, databases, third-party services, and internal systems to keep data connected.",
    "solutions.api.title": "API & Integration",
    "solutions.automation.description": "Automating workflows to reduce manual work and improve data traceability.",
    "solutions.automation.title": "Process Digitalization",
    "solutions.dashboard.description": "A dashboard to monitor data, performance, transactions, and operational activity.",
    "solutions.dashboard.title": "Business Dashboard",
    "solutions.description": "We help turn manual, disconnected, or hard-to-monitor workflows into more structured systems.",
    "solutions.eyebrow": "SOLUTIONS",
    "solutions.management.description": "An internal system to manage users, data, workflows, and administration.",
    "solutions.management.title": "Management System",
    "solutions.portal.description": "A customer portal for accessing information, services, documents, and account activity.",
    "solutions.portal.title": "Customer Portal",
    "solutions.saas.description": "A web-based software product tailored to your business model and user needs.",
    "solutions.saas.title": "Custom SaaS",
    "solutions.title": "Systems built to follow your operational needs.",
    "stack.business.description": "Systems to manage business processes, transactions, operations, and reporting.",
    "stack.business.title": "Business Applications",
    "stack.description": "We build software from real operational needs, from new applications to modernizing and integrating systems already in use.",
    "stack.eyebrow": "WHAT WE BUILD",
    "stack.integration.description": "Connecting applications, APIs, databases, and third-party services to keep data flow structured.",
    "stack.integration.title": "System Integration",
    "stack.modernization.description": "Upgrading legacy applications to make them easier to maintain, integrate, and extend.",
    "stack.modernization.title": "System Modernization",
    "stack.platforms.description": "A centralized platform for users, data, workflows, and internal administration.",
    "stack.platforms.title": "Management Platforms",
    "stack.portals.description": "Customer and partner portals for accessing services, documents, and account information.",
    "stack.portals.title": "Customer Portals",
    "stack.saas.description": "A service-based software product designed around your business model and user needs.",
    "stack.saas.title": "Custom SaaS",
    "stack.title": "Products and systems that follow the way your business works.",
    "support.bugfix.description": "Handling application issues found after the system is in use.",
    "support.bugfix.title": "Bug Fixing",
    "support.description": "Development doesn't stop once an application launches. We help keep systems secure, stable, and aligned with business needs.",
    "support.eyebrow": "MAINTENANCE & SUPPORT",
    "support.feature.description": "New feature development based on evolving business needs.",
    "support.feature.title": "Feature Development",
    "support.maintenance.description": "Dependency updates, configuration, security, and other technical needs.",
    "support.maintenance.title": "System Maintenance",
    "support.performance.description": "Application and database optimization as usage load increases.",
    "support.performance.title": "Performance",
    "support.title": "Support after the system is in use.",
    "testing.code_review.description": "Significant changes are reviewed to maintain quality and maintainability.",
    "testing.code_review.title": "Code Review",
    "testing.description": "The testing approach is tailored to the application's risk and complexity, so quality doesn't rely on a single type of testing.",
    "testing.eyebrow": "QUALITY ASSURANCE",
    "testing.functional.description": "Ensuring features work according to requirements and acceptance criteria.",
    "testing.functional.title": "Functional Testing",
    "testing.performance.description": "Performance is evaluated based on system load and requirements.",
    "testing.performance.title": "Performance Testing",
    "testing.regression.description": "Key features are re-checked whenever system changes are made.",
    "testing.regression.title": "Regression",
    "testing.release.description": "Production build and configuration are verified before release.",
    "testing.release.title": "Release Verification",
    "testing.security.description": "Security controls are checked according to the application's risk level.",
    "testing.security.title": "Security Testing",
    "testing.title": "Systems are tested before delivery.",
    "trust.aria_label": "Sectors we serve",
    "trust.enterprise": "ENTERPRISE",
    "trust.government": "GOVERNMENT AGENCIES",
    "trust.label": "Trusted by teams across sectors",
    "trust.private": "PRIVATE COMPANIES",
    "trust.sme": "SME",
    "trust.startup": "STARTUP",
    "why.eyebrow": "WHY PAKUANTARA",
    "why.item1.description": "Systems are designed modularly so they're easy to extend as the business grows.",
    "why.item1.title": "Architecture That Can Grow",
    "why.item2.description": "Security standards are applied from the design stage, not patched on at the end.",
    "why.item2.title": "Security by Design",
    "why.item3.description": "Regular progress updates and direct access to the development team, without layers of bureaucracy.",
    "why.item3.title": "Transparent Communication",
    "why.item4.description": "Ongoing maintenance and technical support after the system goes live.",
    "why.item4.title": "Post-Launch Support",
    "why.title": "Four principles we hold in every project.",
    "workflow.description": "Every project follows the same stages so outcomes are predictable and auditable from the start.",
    "workflow.eyebrow": "WORKFLOW",
    "workflow.step1.description": "Mapping business needs, users, and technical constraints before a single line of code is written.",
    "workflow.step1.title": "Discovery & Analysis",
    "workflow.step2.description": "Defining the system structure, data flow, and interface design to be used.",
    "workflow.step2.title": "Architecture Design",
    "workflow.step3.description": "Building the system in short cycles with regular demos and reviews with the client.",
    "workflow.step3.title": "Iterative Development",
    "workflow.step4.description": "Functional, security, and performance testing before the system is declared release-ready.",
    "workflow.step4.title": "Testing & QA",
    "workflow.step5.description": "Controlled deployment, documentation handover, and post-launch support.",
    "workflow.step5.title": "Launch & Support",
    "workflow.step6.description": "System maintenance, bug fixes, dependency updates, and further feature development as needed.",
    "workflow.step6.title": "Maintenance & Development",
    "workflow.title": "Six stages, from requirements to a running system.",
  },
};
