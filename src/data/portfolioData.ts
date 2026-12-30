import type { ProfileData, Project, TechItem, ExperienceItem, TemplateId } from '../types/portfolio';

export const selectedTemplate: TemplateId = "retro";

// Dinaikkan otomatis setiap kali template disimpan permanen ke kode (save-to-code).
// Dipakai agar perangkat lain (mis. HP) ikut update tema saat deployment terbaru dimuat.
export const templateRevision = 1798645963698;

export const profileData: ProfileData = {
  "name": "Ahmad Sobirin",
  "tagline": "Full-Stack & Mobile Developer",
  "education": "SISTEM INFORMASI",
  "status": "Available for Engineering Roles & Projects",
  "bio": "Developer yang berfokus pada pembangunan platform web modern, aplikasi mobile, dan arsitektur sistem yang skalabel, efisien, dan andal.",
  "experienceStart": "Active Developer",
  "avatarUrl": "/uploads/1798368558643-my-photo.source2.png",
  "interests": [
    "Web Architecture",
    "Mobile Systems",
    "Linux Ecosystem",
    "Software Reliability",
    "Reactive Interfaces",
    "AI",
    "automation",
    "UI/UX",
    "cyber security"
  ],
  "contact": {
    "email": "ahmedsobirin950@gmail.com",
    "github": "https://github.com/Asobirin29",
    "linkedin": "https://www.linkedin.com/in/ahmad-sobirin-876956269/",
    "location": "Indonesia"
  }
};

export const techStackData: TechItem[] = [
  {
    "name": "TypeScript",
    "category": "frontend",
    "layer": "client",
    "iconKey": "typescript",
    "color": "#3178C6",
    "roleTag": "Type Contracts",
    "usageContext": "Type-safe contracts across full-stack applications and component props",
    "projectLinks": [
      "cimart",
      "kalorin-ai",
      "logisslot",
      "omnisync-crm",
      "rentalmobil",
      "faendita",
      "asbrnn-portfolio"
    ]
  },
  {
    "name": "React",
    "category": "frontend",
    "layer": "client",
    "iconKey": "react",
    "color": "#0284c7",
    "roleTag": "Component UI",
    "usageContext": "Component-driven UI, state management, custom hooks, and interactive flows",
    "projectLinks": [
      "cimart",
      "kalorin-ai",
      "logisslot",
      "omnisync-crm",
      "rentalmobil",
      "faendita",
      "asbrnn-portfolio",
      "temu-coffe"
    ]
  },
  {
    "name": "Next.js",
    "category": "frontend",
    "layer": "client",
    "iconKey": "nextdotjs",
    "color": "#0f172a",
    "roleTag": "App Framework",
    "usageContext": "Server-side rendering, static generation, and edge routing",
    "projectLinks": [
      "cimart",
      "logisslot",
      "rentalmobil"
    ]
  },
  {
    "name": "Flutter",
    "category": "mobile",
    "layer": "client",
    "iconKey": "flutter",
    "color": "#0284c7",
    "roleTag": "Native Mobile",
    "usageContext": "Cross-platform native mobile apps for iOS and Android with 60fps reactive UI",
    "projectLinks": [
      "villanakey"
    ]
  },
  {
    "name": "Tailwind CSS v4",
    "category": "frontend",
    "layer": "client",
    "iconKey": "tailwindcss",
    "color": "#06b6d4",
    "roleTag": "Design Tokens",
    "usageContext": "Modern utility-first styling, design tokens, and fluid responsive layouts",
    "projectLinks": [
      "cimart",
      "kalorin-ai",
      "logisslot",
      "omnisync-crm",
      "terrasense-agri",
      "rentalmobil",
      "faendita",
      "asbrnn-portfolio"
    ]
  },
  {
    "name": "JavaScript",
    "category": "frontend",
    "layer": "client",
    "iconKey": "javascript",
    "color": "#eab308",
    "roleTag": "Scripting Core",
    "usageContext": "Core web scripting, DOM events, and asynchronous event loops",
    "projectLinks": [
      "cimart",
      "terrasense-agri",
      "sekolah-absensi",
      "silat-bbspjis",
      "siloka-bbspjis",
      "undangan-online",
      "proyek-riezz",
      "temu-coffe"
    ]
  },
  {
    "name": "Laravel",
    "category": "backend",
    "layer": "backend",
    "iconKey": "laravel",
    "color": "#ef4444",
    "roleTag": "MVC & REST Engine",
    "usageContext": "Robust REST APIs, Inertia backend routing, authentication, and transaction handling",
    "projectLinks": [
      "cimart",
      "nxtg-medic",
      "sekolah-absensi",
      "sipembantu",
      "lscs-portal",
      "northgym",
      "stockswap",
      "sipena-budget"
    ]
  },
  {
    "name": "Node.js",
    "category": "backend",
    "layer": "backend",
    "iconKey": "nodejs",
    "color": "#22c55e",
    "roleTag": "Server Runtime",
    "usageContext": "High-throughput microservices, real-time WebSockets, and build automation tooling",
    "projectLinks": [
      "kalorin-ai",
      "logisslot",
      "omnisync-crm",
      "asbrnn-portfolio",
      "asobirin29-agent"
    ]
  },
  {
    "name": "PostgreSQL",
    "category": "backend",
    "layer": "database",
    "iconKey": "postgresql",
    "color": "#2563eb",
    "roleTag": "Relational Core",
    "usageContext": "Relational data modeling, complex queries, indexing, and transactional integrity",
    "projectLinks": [
      "kalorin-ai",
      "logisslot",
      "omnisync-crm"
    ]
  },
  {
    "name": "Supabase",
    "category": "backend",
    "layer": "database",
    "iconKey": "supabase",
    "color": "#10b981",
    "roleTag": "Cloud Postgres & Auth",
    "usageContext": "Managed Postgres backend, row-level security policies, real-time subscriptions, and auth",
    "projectLinks": [
      "kalorin-ai"
    ]
  },
  {
    "name": "MySQL",
    "category": "backend",
    "layer": "database",
    "iconKey": "mysql",
    "color": "#0284c7",
    "roleTag": "Transactional DB",
    "usageContext": "E-commerce relational database schemas, ACID transactions, and optimized indexing",
    "projectLinks": [
      "cimart",
      "nxtg-medic",
      "terrasense-agri",
      "rentalmobil",
      "sekolah-absensi",
      "silat-bbspjis",
      "siloka-bbspjis",
      "selport-bbspjis",
      "sipembantu",
      "lscs-portal",
      "northgym",
      "stockswap",
      "perjakin-bbspjis",
      "sipena-budget",
      "proyek-riezz",
      "silosa-bbspjis"
    ]
  },
  {
    "name": "Firebase",
    "category": "backend",
    "layer": "database",
    "iconKey": "firebase",
    "color": "#f59e0b",
    "roleTag": "NoSQL & Real-Time Sync",
    "usageContext": "Cloud Firestore real-time calendar syncing, FCM push notifications, and Auth",
    "projectLinks": [
      "villanakey",
      "cimart",
      "kalorin-ai"
    ]
  },
  {
    "name": "Prisma ORM",
    "category": "backend",
    "layer": "database",
    "iconKey": "prisma",
    "color": "#6366f1",
    "roleTag": "Type-Safe ORM",
    "usageContext": "Type-safe database migrations, declarative schema modeling, and optimized queries",
    "projectLinks": [
      "kalorin-ai",
      "rentalmobil"
    ]
  },
  {
    "name": "Linux",
    "category": "tools",
    "layer": "devops",
    "iconKey": "linux",
    "color": "#eab308",
    "roleTag": "System OS",
    "usageContext": "Primary Unix environment, Bash scripting, system service management, and workflow",
    "projectLinks": [
      "cimart",
      "villanakey",
      "kalorin-ai",
      "logisslot",
      "nxtg-medic",
      "selport-bbspjis"
    ]
  },
  {
    "name": "Docker",
    "category": "tools",
    "layer": "devops",
    "iconKey": "docker",
    "color": "#0284c7",
    "roleTag": "Containerization",
    "usageContext": "Containerized deployment, multi-stage builds, and consistent staging environments",
    "projectLinks": [
      "cimart",
      "logisslot",
      "kalorin-ai"
    ]
  },
  {
    "name": "Git",
    "category": "tools",
    "layer": "devops",
    "iconKey": "git",
    "color": "#f97316",
    "roleTag": "Version Control",
    "usageContext": "Version control, feature branching workflows, code reviews, and CI/CD pipelines",
    "projectLinks": [
      "cimart",
      "villanakey",
      "kalorin-ai",
      "logisslot",
      "omnisync-crm",
      "terrasense-agri",
      "asobirin29-agent"
    ]
  },
  {
    "name": "Vercel",
    "category": "tools",
    "layer": "devops",
    "iconKey": "vercel",
    "color": "#0f172a",
    "roleTag": "Edge Deployment",
    "usageContext": "Edge deployment, continuous integration, and global CDN delivery for web apps",
    "projectLinks": [
      "kalorin-ai",
      "rentalmobil",
      "faendita",
      "asbrnn-portfolio"
    ]
  }
];

export const projectsData: Project[] = [
  {
    "id": "logisslot",
    "title": "LogisSlot",
    "subtitle": "Integrated Time-Slot Booking & Real-Time Fleet Tracking Platform",
    "category": "fullstack",
    "summary": "Platform manajemen slot antrean logistik gudang dan pelacakan armada truk real-time berbasis WebSocket untuk mengeliminasi kongesti gerbang pabrik.",
    "description": "Platform berskala enterprise untuk menyelesaikan masalah kemacetan dan ketidakteraturan antrean armada truk di gerbang pabrik/gudang industri. LogisSlot menyediakan sistem reservasi time-slot berbasis kuota per loading dock, verifikasi check-in barcode di pos gerbang security, status alokasi dock otomatis, dan FIDS (Flight Information Display System style) dashboard terpusat yang memperbarui pergerakan armada secara live tanpa reload halaman.",
    "architecture": [
      "Frontend client-side dashboard modern menggunakan Next.js App Router, React, dan Tailwind CSS",
      "High-performance backend API menggunakan Node.js dan Express dengan pemisahan modular service",
      "Komunikasi dua arah persisten real-time menggunakan Socket.io untuk broadcast status gerbang & dock",
      "Database PostgreSQL dengan transaksi Serializable untuk mencegah double-booking time-slot",
      "Redis caching & session layer untuk latensi respon rendah (< 200ms SLA)",
      "Nginx reverse proxy dengan SSL termination dan rate limiting"
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Socket.io",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
      "Nginx"
    ],
    "highlights": [
      "Eliminasi antrean truk liar dengan penjadwalan kuota time-slot presisi",
      "Dashboard live monitoring bergaya FIDS untuk tim pengawas warehouse dan security",
      "Integrasi barcode scanner cepat di pos gerbang masuk untuk verifikasi kedatangan instan"
    ],
    "challenges": "Mencegah race condition ketika puluhan supplier mencoba membukukan slot waktu dermaga yang sama secara bersamaan. Diatasi dengan menerapkan Serializable transaction isolation level pada PostgreSQL dan atomic lock pada Redis.",
    "role": "Full-Stack System Architect",
    "githubUrl": "https://github.com/Asobirin29/LogisSlot",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/LogisSlot/14_admin_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "SLA Latency",
        "value": "< 200ms"
      },
      {
        "label": "Real-Time Sync",
        "value": "Socket.io WSS"
      },
      {
        "label": "Integrity",
        "value": "ACID Serializable"
      }
    ],
    "images": [
      "/projects/screenshots/LogisSlot/14_admin_dashboard.png",
      "/projects/screenshots/LogisSlot/03_user_supplier_dashboard.png",
      "/projects/screenshots/LogisSlot/07_user_warehouse_dashboard.png",
      "/projects/screenshots/LogisSlot/08_user_warehouse_dock_map.png",
      "/projects/screenshots/LogisSlot/09_user_fids_monitor.png",
      "/projects/screenshots/LogisSlot/10_user_security_gate.png",
      "/projects/screenshots/LogisSlot/12_admin_ic_dashboard.png",
      "/projects/screenshots/LogisSlot/13_admin_ic_sla_reports.png",
      "/projects/screenshots/LogisSlot/01_public_login.png",
      "/projects/screenshots/LogisSlot/02_public_register.png",
      "/projects/screenshots/LogisSlot/04_user_supplier_create_booking.png",
      "/projects/screenshots/LogisSlot/05_user_supplier_my_bookings.png",
      "/projects/screenshots/LogisSlot/06_user_supplier_history.png",
      "/projects/screenshots/LogisSlot/15_admin_docks.png",
      "/projects/screenshots/LogisSlot/16_admin_slots.png",
      "/projects/screenshots/LogisSlot/17_admin_users.png",
      "/projects/screenshots/LogisSlot/18_admin_report.png",
      "/projects/screenshots/LogisSlot/19_admin_audit_logs.png"
    ]
  },
  {
    "id": "omnisync-crm",
    "title": "OmniSync CRM",
    "subtitle": "Omnichannel E-Commerce CRM & Low-Latency Inventory Sync",
    "category": "fullstack",
    "summary": "Sistem Customer Relationship Management terpadu dengan kotak masuk omnichannel dan sinkronisasi stok lintas marketplace (Shopee, Tokopedia, TikTok, WA) berlatensi < 2 detik.",
    "description": "Aplikasi Customer Relationship Management dan sinkronisasi inventori omnichannel berkinerja tinggi untuk brand retail multikanal. Mengintegrasikan pesan pelanggan dari Shopee, Tokopedia, Lazada, Blibli, dan WhatsApp ke dalam antarmuka Unified 3-Column Inbox. Fitur mencakup customer profiling instan (Lifetime Value, tier loyalitas, riwayat transaksi), automated tagging (VIP, Suka Retur), kalkulator ongkir kurir terintegrasi, serta pemotongan stok serentak dengan ACID database transaction berlatensi < 2 detik guna mencegah overselling.",
    "architecture": [
      "Frontend antarmuka SPA responsif 3-kolom menggunakan React 19, TypeScript, dan Tailwind CSS",
      "Backend server Express.js dengan arsitektur event-driven dan Socket.io engine",
      "Database PostgreSQL / PGlite embedded untuk persistensi transaksi pelanggan dan inventaris",
      "Mekanisme webhook idempoten dengan deduplikasi external order ID",
      "Rule-based automated tagging engine untuk klasifikasi status pelanggan (VIP, Frequent Returner)"
    ],
    "stack": [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "Socket.io",
      "PostgreSQL",
      "Tailwind CSS",
      "PGlite"
    ],
    "highlights": [
      "Unified 3-Column Inbox menggabungkan 5 kanal komunikasi e-commerce sekaligus",
      "Sinkronisasi inventaris multi-kanal atomik dengan latensi pemotongan stok < 2 detik",
      "Customer intelligence dengan kalkulasi LTV real-time dan quick-order creation dari WhatsApp"
    ],
    "challenges": "Mengelola aliran webhook order masuk dari banyak marketplace sekaligus tanpa menyebabkan dead-lock pada baris stok inventori. Diselesaikan dengan locking row atomik dan mekanisme queue idempotency.",
    "role": "Full-Stack Lead Engineer",
    "githubUrl": "https://github.com/Asobirin29/Omnysync",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/OmniSync_CRM/02_admin_chat_workspace_customer_profile.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Sync Latency",
        "value": "< 2 Detik"
      },
      {
        "label": "Channels",
        "value": "5 E-Commerce"
      },
      {
        "label": "Framework",
        "value": "React 19 + TS"
      }
    ],
    "images": [
      "/projects/screenshots/OmniSync_CRM/02_admin_chat_workspace_customer_profile.png",
      "/projects/screenshots/OmniSync_CRM/03_admin_dashboard_inventory.png",
      "/projects/screenshots/OmniSync_CRM/04_admin_simulation_lab.png",
      "/projects/screenshots/OmniSync_CRM/01_admin_unified_inbox.png",
      "/projects/screenshots/OmniSync_CRM/05_admin_quick_action_modal.png"
    ]
  },
  {
    "id": "terrasense-agri",
    "title": "TerraSense Agri",
    "subtitle": "Platform Web & GIS Precision Agriculture untuk Evaluasi Lahan Satelit",
    "category": "fullstack",
    "summary": "Platform agrikultur presisi berbasis pemetaan poligon satelit GIS dan evaluasi kesesuaian komoditas pertanian berbasis standar Balai Penelitian Tanah serta kalkulasi dosis pupuk.",
    "description": "Platform Precision Agriculture berbasis Web dan Sistem Informasi Geografis (GIS) untuk membantu petani lokal memetakan lahan mereka menggunakan citra satelit resolusi tinggi. Sistem otomatis mendeteksi parameter agroklimat real-time (elevasi MDPL, temperatur, curah hujan) via Open-Meteo API, mengevaluasi kesesuaian lahan menggunakan algoritma Hukum Minimum Liebig berdasarkan standar ilmiah Balai Penelitian Tanah (2003), serta memberikan rekomendasi dosis pupuk (Urea, SP-36, KCl, NPK) spesifik dan pencatatan hasil panen.",
    "architecture": [
      "Frontend GIS interaktif dengan Leaflet.js, OpenStreetMap satellite tiles, dan Tailwind CSS",
      "REST API backend modular berbasis PHP 8.1+ dan MySQL 8.0 spatial indexing",
      "Integrasi data cuaca dan elevasi geospatial secara live melalui Open-Meteo API",
      "Engine evaluasi kesesuaian lahan berbasis aturan Balai Penelitian Tanah (S1 Sangat Sesuai, S2 Cukup Sesuai, S3 Sesuai Marjinal, N Tidak Sesuai)",
      "Kalkulator formula pupuk presisi berbasis kebutuhan hara spesifik jenis komoditas"
    ],
    "stack": [
      "PHP 8.1",
      "MySQL",
      "Leaflet GIS",
      "Tailwind CSS",
      "Open-Meteo API",
      "JavaScript",
      "GeoJSON"
    ],
    "highlights": [
      "Pemetaan poligon koordinat lahan satelit langsung melalui browser tanpa software GIS berat",
      "Evaluasi kesesuaian komoditas ilmiah terotomatisasi berdasarkan parameter tanah dan iklim",
      "Rekomendasi takaran pupuk terukur dan kalkulator estimasi biaya operasional panen"
    ],
    "challenges": "Mengonversi algoritma evaluasi kesesuaian lahan agronomis manual yang kompleks menjadi evaluasi komputasi instan berakurasi tinggi dengan data cuaca multi-variabel.",
    "role": "Full-Stack GIS & Software Developer",
    "githubUrl": "https://github.com/Asobirin29/TerraSense-Agri",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/TerraSense_Agri/05_user_farm_map_gis.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "GIS Engine",
        "value": "Leaflet Polygon"
      },
      {
        "label": "Agronomy Base",
        "value": "Balittanah 2003"
      },
      {
        "label": "Weather Data",
        "value": "Open-Meteo Live"
      }
    ],
    "images": [
      "/projects/screenshots/TerraSense_Agri/05_user_farm_map_gis.png",
      "/projects/screenshots/TerraSense_Agri/04_user_dashboard.png",
      "/projects/screenshots/TerraSense_Agri/06_user_farm_detail.png",
      "/projects/screenshots/TerraSense_Agri/01_public_landing.png",
      "/projects/screenshots/TerraSense_Agri/07_user_harvest_report.png",
      "/projects/screenshots/TerraSense_Agri/08_user_profile.png",
      "/projects/screenshots/TerraSense_Agri/02_public_login.png",
      "/projects/screenshots/TerraSense_Agri/03_public_register.png"
    ]
  },
  {
    "id": "nxtg-medic",
    "title": "NXTG Medic",
    "subtitle": "SaaS Rekam Medis Elektronik (RME) Terakreditasi, Farmasi & POS Klinik",
    "category": "fullstack",
    "summary": "Platform SaaS fasilitas kesehatan untuk manajemen Rekam Medis Elektronik (RME) berstandar Kemenkes, katalog diagnosa ICD-10, validasi interaksi obat, dan sistem kasir apotek.",
    "description": "Sistem Informasi Manajemen Fasilitas Pelayanan Kesehatan (Klinik & Puskesmas) yang dirancang untuk memenuhi regulasi RME Kemenkes. NXTG Medic mengintegrasikan manajemen pendaftaran antrean pasien, pemeriksaan dokter SOAP (Subjektif, Objektif, Asesmen, Plan), kodefikasi diagnosa internasional ICD-10 otomatis, deteksi interaksi obat (drug-drug interaction warning), kontrol stok batch & kedaluwarsa obat, hingga Point of Sale (POS) kasir farmasi dengan billing terpadu.",
    "architecture": [
      "Core web application dibangun menggunakan Laravel 12 modern dengan PHP 8.3",
      "Relational database MySQL 8.4 dengan schema terisolasi antar tenant faskes dan audit trail",
      "Antarmuka klinis responsif dengan Bootstrap 5.3, custom dark/light theme, dan jQuery data tables",
      "Mesin pencarian kamus diagnosa ICD-10 terindeks dan modul verifikasi aturan interaksi obat",
      "Data onboarding batch importer untuk migrasi data master obat, tindakan, dan riwayat pasien"
    ],
    "stack": [
      "Laravel 12",
      "PHP 8.3",
      "MySQL",
      "Bootstrap 5.3",
      "jQuery",
      "ICD-10 Engine",
      "SaaS Multi-Tenant"
    ],
    "highlights": [
      "Pencatatan Rekam Medis Elektronik komprehensif berstandar SOAP Kemenkes",
      "Fitur keamanan peresepan: peringatan otomatis interaksi obat berisiko bagi pasien",
      "Manajemen stok farmasi multi-batch dengan pelacakan tanggal kadaluwarsa (FIFO/FEFO)"
    ],
    "challenges": "Merancang skema database medis yang patuh terhadap privasi rekam medis pasien sekaligus memberikan waktu respon pencarian diagnosa ICD-10 dalam hitungan milidetik.",
    "role": "Full-Stack HealthTech Engineer",
    "githubUrl": "https://github.com/Asobirin29/NXTG_MEDIC",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/NXTG_Medic/10_admin_klinik_beranda.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Framework",
        "value": "Laravel 12"
      },
      {
        "label": "Medical Code",
        "value": "ICD-10 Database"
      },
      {
        "label": "Security",
        "value": "Audit Log Trail"
      }
    ],
    "images": [
      "/projects/screenshots/NXTG_Medic/10_admin_klinik_beranda.png",
      "/projects/screenshots/NXTG_Medic/03_user_dokter_home.png",
      "/projects/screenshots/NXTG_Medic/07_user_dokter_template_soap.png",
      "/projects/screenshots/NXTG_Medic/12_admin_klinik_antrean_pendaftaran.png",
      "/projects/screenshots/NXTG_Medic/13_admin_klinik_pasien.png",
      "/projects/screenshots/NXTG_Medic/24_user_apoteker_kasir_antrean_resep.png",
      "/projects/screenshots/NXTG_Medic/27_user_apoteker_master_obat.png",
      "/projects/screenshots/NXTG_Medic/22_admin_platform_tenants.png",
      "/projects/screenshots/NXTG_Medic/01_public_login_klinik.png",
      "/projects/screenshots/NXTG_Medic/02_public_login_platform.png",
      "/projects/screenshots/NXTG_Medic/05_user_dokter_beranda.png",
      "/projects/screenshots/NXTG_Medic/08_user_dokter_pasien.png",
      "/projects/screenshots/NXTG_Medic/09_user_dokter_laporan.png",
      "/projects/screenshots/NXTG_Medic/14_admin_klinik_laporan.png",
      "/projects/screenshots/NXTG_Medic/15_admin_klinik_pengguna.png",
      "/projects/screenshots/NXTG_Medic/16_admin_klinik_poli.png",
      "/projects/screenshots/NXTG_Medic/17_admin_klinik_tindakan_medis.png",
      "/projects/screenshots/NXTG_Medic/18_admin_klinik_jenis_pembayaran.png",
      "/projects/screenshots/NXTG_Medic/19_admin_klinik_tampilan.png",
      "/projects/screenshots/NXTG_Medic/20_admin_klinik_impor_data.png",
      "/projects/screenshots/NXTG_Medic/21_admin_klinik_audit_log.png",
      "/projects/screenshots/NXTG_Medic/23_user_apoteker_home.png",
      "/projects/screenshots/NXTG_Medic/25_user_apoteker_riwayat_transaksi.png",
      "/projects/screenshots/NXTG_Medic/26_user_apoteker_pasien.png",
      "/projects/screenshots/NXTG_Medic/28_user_apoteker_zat_aktif.png",
      "/projects/screenshots/NXTG_Medic/29_user_kasir_pos.png",
      "/projects/screenshots/NXTG_Medic/30_user_kasir_beranda.png",
      "/projects/screenshots/NXTG_Medic/32_user_kasir_kasir_antrean_resep.png",
      "/projects/screenshots/NXTG_Medic/33_user_kasir_riwayat_transaksi.png"
    ]
  },
  {
    "id": "rentalmobil",
    "title": "DriveEase",
    "subtitle": "Modern Digital Car Rental Booking & Fleet Operations Platform",
    "category": "fullstack",
    "summary": "Platform pemesanan sewa mobil digital modern dengan manajemen ketersediaan armada real-time, kalkulasi durasi sewa otomatis, dan dashboard admin operasional.",
    "description": "Modernisasi platform reservasi sewa kendaraan dari arsitektur PHP legacy menuju web app modern berbasis Next.js App Router dan Prisma ORM. Platform ini memungkinkan pelanggan memilih unit mobil berdasarkan transmisi, kapasitas, dan harga per hari, menghitung tarif sewa otomatis berdasarkan tanggal pengambilan/pengembalian, serta menyediakan dashboard administrasi bagi staf untuk memantau status mobil (Tersedia, Disewa, Maintenance) dan konfirmasi bukti pembayaran.",
    "architecture": [
      "Frontend client menggunakan Next.js App Router, React Server Components, dan Tailwind CSS",
      "Data access layer type-safe menggunakan Prisma ORM dengan PostgreSQL / MySQL",
      "Modern authentication & authorization untuk proteksi rute admin dan pelanggan",
      "Server Actions untuk mutasi data cepat tanpa boilerplate API REST terpisah",
      "Image storage & processing pipeline untuk katalog galeri foto unit kendaraan"
    ],
    "stack": [
      "Next.js 15",
      "React",
      "TypeScript",
      "Prisma ORM",
      "Tailwind CSS",
      "MySQL",
      "Server Actions"
    ],
    "highlights": [
      "Migrasi arsitektur sukses dari sistem legacy ke stack modern Next.js yang lebih cepat dan aman",
      "Kalkulasi tarif sewa presisi dengan deteksi bentrok jadwal pemesanan kendaraan",
      "Dashboard admin intuitif untuk pengelolaan katalog unit mobil dan verifikasi sewa"
    ],
    "challenges": "Merekayasa ulang alur bisnis dari sistem PHP lama ke paradigma Next.js Server Actions dan Prisma ORM dengan relasi tabel booking dan ketersediaan armada yang konsisten.",
    "role": "Full-Stack Web Developer",
    "githubUrl": "https://github.com/Asobirin29/rentalmobil",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/DriveEase/02_user_katalog_mobil.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Stack",
        "value": "Next.js + Prisma"
      },
      {
        "label": "UI Design",
        "value": "Tailwind Modern"
      },
      {
        "label": "Type Safety",
        "value": "End-to-End TS"
      }
    ],
    "images": [
      "/projects/screenshots/DriveEase/02_user_katalog_mobil.png",
      "/projects/screenshots/DriveEase/01_public_landing_full.png",
      "/projects/screenshots/DriveEase/03_user_detail_mobil.png",
      "/projects/screenshots/DriveEase/06_admin_dashboard.png",
      "/projects/screenshots/DriveEase/07_admin_daftar_mobil.png",
      "/projects/screenshots/DriveEase/08_admin_tambah_mobil.png",
      "/projects/screenshots/DriveEase/04_public_cara_booking.png",
      "/projects/screenshots/DriveEase/05_public_kontak.png",
      "/projects/screenshots/DriveEase/09_admin_users.png",
      "/projects/screenshots/DriveEase/10_admin_settings.png"
    ]
  },
  {
    "id": "sekolah-absensi",
    "title": "PASTI System",
    "subtitle": "Sistem Presensi Siswa & Guru Real-Time Berbasis Geofencing GPS & QR",
    "category": "fullstack",
    "summary": "Sistem informasi absensi sekolah terpadu dengan validasi radius geofencing lokasi GPS, scan kode QR harian, dan rekapitulasi data kehadiran otomatis.",
    "description": "Sistem informasi manajemen kehadiran (presensi) institusi pendidikan (MTs Cahaya Harapan) untuk memodernisasi absensi harian guru, staf, dan siswa. Sistem menggabungkan verifikasi titik koordinat GPS (geofencing radius sekolah) dengan kamera pemindai barcode/QR dinamis untuk mencegah manipulasi kehadiran. Dilengkapi dengan portal guru, panel admin akademik, pencatatan izin/sakit dengan lampiran surat, serta cetak laporan absensi periodik.",
    "architecture": [
      "Aplikasi berbasis web dibangun dengan Laravel MVC Framework dan MySQL",
      "Pemeriksaan geolokasi browser via Geolocation API dan validasi radius server-side",
      "Integrasi scanner QR code berbasis JavaScript untuk scan instan kartu identitas",
      "Glassmorphism UI modern dengan Bootstrap 5 dan CSS mesh gradient",
      "Modul ekspor laporan kehadiran otomatis ke format PDF dan Excel untuk tata usaha"
    ],
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap 5",
      "Leaflet/GPS",
      "HTML5 QR Scanner",
      "CSS Glassmorphism"
    ],
    "highlights": [
      "Anti-titip absen: verifikasi ganda berbasis koordinat GPS sekolah dan QR token dinamis",
      "Desain antarmuka modern bernuansa dark glassmorphism yang disukai pengguna muda",
      "Otomasi rekap absensi bulanan menghemat 80% waktu administrasi tata usaha"
    ],
    "challenges": "Mengatasi akurasi koordinat GPS yang fluktuatif pada perangkat mobile pengguna dengan menerapkan batas toleransi radius (geofence boundary) yang aman dan akurat.",
    "role": "Full-Stack Developer",
    "githubUrl": "https://github.com/Asobirin29/sekolah-absensi-app",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/PASTI_System/07_admin_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Verification",
        "value": "GPS Geofencing"
      },
      {
        "label": "Security",
        "value": "Dynamic QR Token"
      },
      {
        "label": "Efficiency",
        "value": "80% Time Saved"
      }
    ],
    "images": [
      "/projects/screenshots/PASTI_System/07_admin_dashboard.png",
      "/projects/screenshots/PASTI_System/02_user_guru_dashboard.png",
      "/projects/screenshots/PASTI_System/03_user_guru_attendance.png",
      "/projects/screenshots/PASTI_System/04_user_guru_payroll_docs.png",
      "/projects/screenshots/PASTI_System/05_user_guru_credits.png",
      "/projects/screenshots/PASTI_System/08_admin_gurus.png",
      "/projects/screenshots/PASTI_System/10_admin_records.png",
      "/projects/screenshots/PASTI_System/01_public_login.png",
      "/projects/screenshots/PASTI_System/06_user_guru_my_profile.png",
      "/projects/screenshots/PASTI_System/09_admin_admins.png",
      "/projects/screenshots/PASTI_System/11_admin_categories.png",
      "/projects/screenshots/PASTI_System/12_admin_classes.png",
      "/projects/screenshots/PASTI_System/13_admin_finances.png",
      "/projects/screenshots/PASTI_System/14_admin_control_panel.png",
      "/projects/screenshots/PASTI_System/15_admin_my_profile.png"
    ]
  },
  {
    "id": "siloka-bbspjis",
    "title": "SILOKA",
    "subtitle": "Sistem Informasi Logistik, Inventori & Pengadaan Barang/Jasa Balai",
    "category": "fullstack",
    "summary": "Platform otomasi alur pengadaan reagen/alat laboratorium, monitoring stok gudang pusat dan cabang, serta penerbitan dokumen audit resmi.",
    "description": "Sistem tata kelola logistik dan pengadaan barang/jasa internal di Balai Besar Standardisasi dan Pelayanan Jasa Industri Selulosa. SILOKA mendigitalkan siklus pengadaan barang mulai dari permintaan unit lab, verifikasi ketersediaan stok di gudang pusat/cabang, penerbitan purchase order (PO), approval bertingkat PPK (Pejabat Pembuat Komitmen), hingga pencatatan mutasi barang dan pencetakan dokumen resmi berkop dinas dengan FPDF.",
    "architecture": [
      "Backend arsitektur MVC PHP dengan MySQL database relasional",
      "Role-Based Access Control (RBAC) ketat membedakan Pemohon, Admin Gudang, Verifikator, dan PPK",
      "Pencetakan surat dinas dan dokumen Berita Acara Penerimaan (BAP) otomatis menggunakan FPDF",
      "Dashboard analitik inventori dengan indikator visual stok menipis dan grafik pengeluaran bulanan",
      "Desain responsif Plus Jakarta Sans dengan navigasi sidebar intuitif"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap 5",
      "FPDF",
      "JavaScript",
      "Enterprise RBAC"
    ],
    "highlights": [
      "Digitalisasi penuh formulir kertas pengadaan lab menjadi alur persetujuan digital transparan",
      "Pencegahan kehabisan bahan kimia uji laboratorium selulosa dengan sistem peringatan stok kritis",
      "Pencetakan otomatis dokumen resmi berkop kementerian yang siap diarsipkan"
    ],
    "challenges": "Mengakomodasi alur birokrasi pengadaan instansi pemerintah yang memiliki banyak tahap persetujuan bersyarat serta audit trail yang tidak boleh terhapus.",
    "role": "Full-Stack Enterprise Developer",
    "githubUrl": "https://github.com/Asobirin29/Siloka",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/SILOKA_BBSPJIS/07_admin_owner_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Tracked Items",
        "value": "1,400+ Aset Lab"
      },
      {
        "label": "Compliance",
        "value": "Standar Pengadaan"
      },
      {
        "label": "Reporting",
        "value": "FPDF Generated"
      }
    ],
    "images": [
      "/projects/screenshots/SILOKA_BBSPJIS/07_admin_owner_dashboard.png",
      "/projects/screenshots/SILOKA_BBSPJIS/09_admin_owner_penyimpanan_gudang.png",
      "/projects/screenshots/SILOKA_BBSPJIS/02_user_cabang_dashboard.png",
      "/projects/screenshots/SILOKA_BBSPJIS/03_user_cabang_permintaan_bahan_baku.png",
      "/projects/screenshots/SILOKA_BBSPJIS/11_admin_owner_pembelian_stok.png",
      "/projects/screenshots/SILOKA_BBSPJIS/12_admin_owner_approval_permintaan.png",
      "/projects/screenshots/SILOKA_BBSPJIS/13_admin_owner_cetak_laporan.png",
      "/projects/screenshots/SILOKA_BBSPJIS/01_public_login.png",
      "/projects/screenshots/SILOKA_BBSPJIS/04_user_cabang_riwayat_permintaan.png",
      "/projects/screenshots/SILOKA_BBSPJIS/05_user_cabang_penggunaan_bahan.png",
      "/projects/screenshots/SILOKA_BBSPJIS/06_user_cabang_penyimpanan_cabang.png",
      "/projects/screenshots/SILOKA_BBSPJIS/08_admin_owner_manajemen_user.png",
      "/projects/screenshots/SILOKA_BBSPJIS/10_admin_owner_penyimpanan_cabang.png"
    ]
  },
  {
    "id": "selport-bbspjis",
    "title": "SELPORT BBSPJIS",
    "subtitle": "Sistem Elektronik Layanan Pengujian, Kalibrasi & Sertifikasi Selulosa",
    "category": "fullstack",
    "summary": "Portal permohonan layanan publik dan industri untuk pengujian mutu pulp, kertas, dan kalibrasi instrumen laboratorium bersertifikasi KAN.",
    "description": "Portal layanan terpadu satu pintu untuk Balai Besar Standardisasi dan Pelayanan Jasa Industri Selulosa (BBSPJIS). SELPORT memungkinkan mitra industri mengajukan permohonan kalibrasi alat ukur, memesan pengujian sampel kertas/selulosa, memantau tracking status uji laboratorium secara online, mengunduh e-billing / invoice kesanggupan pembayaran, serta integrasi sertifikasi produk berstandar SNI/KAN.",
    "architecture": [
      "Frontend antarmuka responsif ramah pengguna dengan Bootstrap dan CSS modern",
      "Backend sistem berbasis PHP dan basis data transaksi MySQL",
      "Modul manajemen permohonan alat, antrean kalibrasi, dan pembagian tugas analis lab",
      "Sistem administrasi keuangan terintegrasi dengan penerbitan e-invoice dan validasi pembayaran",
      "Audit trail IP dan pelindung keamanan brute force pada panel pegawai"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap",
      "JavaScript",
      "Apache",
      "RESTful Routing"
    ],
    "highlights": [
      "Layanan publik terakreditasi KAN untuk industri kertas dan biomassa nasional",
      "Pelacakan posisi pengujian sampel transparan dari tahap preparasi hingga laporan uji",
      "Manajemen billing tarif PNBP resmi pemerintah secara digital"
    ],
    "challenges": "Menyederhanakan alur birokrasi pengujian sampel kimia dan fisika selulosa yang rumit menjadi alur permohonan web yang jelas bagi pelanggan industri.",
    "role": "Full-Stack Web Engineer",
    "githubUrl": "https://github.com/Asobirin29/selport",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/SELPORT_BBSPJIS/04_user_customer_beranda.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Standard",
        "value": "ISO 17025 KAN"
      },
      {
        "label": "Service",
        "value": "Kalibrasi & Uji"
      },
      {
        "label": "Audience",
        "value": "Mitra Industri"
      }
    ],
    "images": [
      "/projects/screenshots/SELPORT_BBSPJIS/04_user_customer_beranda.png",
      "/projects/screenshots/SELPORT_BBSPJIS/01_public_landing.png",
      "/projects/screenshots/SELPORT_BBSPJIS/07_admin_dashboard.png",
      "/projects/screenshots/SELPORT_BBSPJIS/13_admin_mitra_dashboard.png",
      "/projects/screenshots/SELPORT_BBSPJIS/14_admin_keuangan_dashboard.png",
      "/projects/screenshots/SELPORT_BBSPJIS/15_admin_sertifikasi_dashboard.png",
      "/projects/screenshots/SELPORT_BBSPJIS/16_admin_kalibrasi_dashboard.png",
      "/projects/screenshots/SELPORT_BBSPJIS/02_public_login_register.png",
      "/projects/screenshots/SELPORT_BBSPJIS/05_user_pembayaran.png",
      "/projects/screenshots/SELPORT_BBSPJIS/06_user_kesanggupan_pembayaran.png",
      "/projects/screenshots/SELPORT_BBSPJIS/08_admin_customer_data.png",
      "/projects/screenshots/SELPORT_BBSPJIS/09_admin_kelola_pegawai.png",
      "/projects/screenshots/SELPORT_BBSPJIS/10_admin_tracking_history.png",
      "/projects/screenshots/SELPORT_BBSPJIS/11_admin_ip_blocking.png",
      "/projects/screenshots/SELPORT_BBSPJIS/12_admin_profile_changes.png"
    ]
  },
  {
    "id": "sipembantu",
    "title": "SIPEMBANTU",
    "subtitle": "Marketplace Penyaluran & Rekrutmen Asisten Rumah Tangga (ART) Terverifikasi",
    "category": "fullstack",
    "summary": "Platform rekrutmen dan verifikasi legalitas tenaga kerja domestik (ART, Babysitter, Caregiver) dengan sistem garansi, voucher, dan tracking kontrak.",
    "description": "Platform marketplace tenaga kerja rumah tangga yang menghubungkan majikan (employer) dengan pekerja domestik (servant) terlatih secara transparan dan aman. SIPEMBANTU menyediakan alur pendaftaran terpisah, verifikasi identitas e-KTP dan SKCK, masa garansi penggantian pekerja jika terjadi ketidakcocokan, sistem rating & ulasan majikan, sistem pelacakan status penempatan, serta portal CMS manajemen agensi.",
    "architecture": [
      "Aplikasi fullstack berbasis Laravel Framework dengan arsitektur multi-guard authentication",
      "Verifikasi identitas dan nomor OTP via WhatsApp & Email gateway",
      "CMS Admin komprehensif untuk validasi berkas calon pekerja dan mediasi keluhan",
      "Database relasional MySQL dengan skema relasi kontrak, garansi, komisi, dan riwayat kerja",
      "Antarmuka responsif modern dengan integrasi SweetAlert2 dan datatables"
    ],
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap",
      "OTP Gateway",
      "JavaScript",
      "SweetAlert2"
    ],
    "highlights": [
      "Sistem verifikasi ganda tenaga kerja untuk rasa aman dan proteksi hukum majikan",
      "Manajemen garansi penggantian ART transparan dengan countdown otomatis",
      "Portal pencarian lowongan dan filter keahlian (Baby Sitter, Lansia, Masak, Supir)"
    ],
    "challenges": "Membangun sistem alur verifikasi dua arah yang ketat antara majikan dan calon asisten guna meminimalisir risiko penipuan tenaga kerja.",
    "role": "Full-Stack Software Engineer",
    "githubUrl": "https://github.com/Asobirin29/SIPEMBANTU",
    "isPrivateRepo": true,
    "imageUrl": "/projects/sipembantu-portal.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Verification",
        "value": "e-KTP & OTP"
      },
      {
        "label": "Roles",
        "value": "Employer & Servant"
      },
      {
        "label": "Protection",
        "value": "Garansi Kontrak"
      }
    ],
    "images": [
      "/projects/sipembantu-portal.png",
      "/projects/sipembantu-auth.png",
      "/projects/sipembantu.png"
    ]
  },
  {
    "id": "lscs-portal",
    "title": "LSCS Portal",
    "subtitle": "Sistem Informasi Lembaga Sertifikasi & Akreditasi Industri Selulosa",
    "category": "fullstack",
    "summary": "Platform reaktif manajemen akreditasi, penerbitan Dynamic ID Card berbasis QR, evaluasi fasilitas lembaga, dan pendaftaran siswa/peserta sertifikasi.",
    "description": "Sistem informasi berbasis web modern yang dikembangkan dengan Laravel dan Livewire untuk mendigitalkan seluruh aktivitas kelembagaan dan sertifikasi kompetensi. LSCS mencakup modul manajemen akreditasi, kalender kegiatan akademik/sertifikasi, sistem penerbitan kartu identitas dinamis (Dynamic ID Card) dengan kode QR terenkripsi yang dapat diverifikasi publik, serta portal pembayaran biaya sertifikasi.",
    "architecture": [
      "Full-stack reactive framework menggunakan Laravel dan Livewire SPA tanpa JavaScript boilerplate berlebih",
      "Generator kartu identitas vektor interaktif dengan Dynamic QR Punchout",
      "Penerbitan dokumen sertifikat dan kartu ID format PDF otomatis",
      "Database MySQL dengan relasi kompleks peserta, pengajar, kurikulum, dan akreditasi",
      "Verifikasi status keaslian sertifikat publik melalui pemindaian kamera QR langsung"
    ],
    "stack": [
      "Laravel",
      "Livewire",
      "PHP",
      "MySQL",
      "QR Code Engine",
      "DomPDF",
      "Tailwind CSS"
    ],
    "highlights": [
      "Penerbitan kartu identitas dan kartu peserta sertifikasi dinamis dengan QR unik",
      "Verifikasi sertifikasi real-time bebas pemalsuan via scan QR publik",
      "Arsitektur reaktif Livewire yang cepat dan interaktif tanpa full page reload"
    ],
    "challenges": "Menghasilkan rendering tata letak ID Card yang presisi milimeter untuk cetak fisik kartu PVC langsung dari data dinamis database.",
    "role": "Lead Full-Stack Developer",
    "githubUrl": "https://github.com/Asobirin29/Lscs",
    "isPrivateRepo": true,
    "imageUrl": "/projects/lscs-live-home.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Reactivity",
        "value": "Laravel Livewire"
      },
      {
        "label": "Verification",
        "value": "Encrypted QR"
      },
      {
        "label": "Output",
        "value": "Print-Ready PDF"
      }
    ],
    "images": [
      "/projects/lscs-live-home.png",
      "/projects/lscs-live-about.png",
      "/projects/lscs-live-story.png",
      "/projects/lscs-live-teacher.png",
      "/projects/lscs.png"
    ]
  },
  {
    "id": "northgym",
    "title": "NorthGym",
    "subtitle": "Manajemen Keanggotaan Gym, Workout Progression & Billing Membership",
    "category": "fullstack",
    "summary": "Platform kebugaran terpadu untuk member gym: pelacak latihan harian, log perkembangan fisik (body fat & beban), dan konfirmasi pembayaran langganan.",
    "description": "Sistem informasi manajemen pusat kebugaran dan studio gym modern yang dibangun dengan Laravel dan Filament Admin. Memudahkan member melihat jadwal instruktur, mencatat sesi angkat beban (set, repetisi, dan beban angkatan), memantau kurva penurunan lemak / kenaikan massa otot, serta memperpanjang langganan gym dengan unggah bukti transfer otomatis.",
    "architecture": [
      "Backend modular dengan Laravel Framework dan Filament PHP untuk antarmuka admin yang elegan",
      "Portal member khusus untuk tracking progres latihan dan jadwal kelas kebugaran",
      "Image processing untuk penyimpanan foto bukti transfer dan dokumentasi fisik berkala",
      "Basis data relasional MySQL untuk mencatat riwayat repetisi latihan dan masa aktif membership",
      "Desain antarmuka gelap (Dark Mode) modern yang sporty dan responsif"
    ],
    "stack": [
      "Laravel",
      "Filament PHP",
      "MySQL",
      "Bootstrap 5",
      "Blade",
      "Chart.js"
    ],
    "highlights": [
      "Pencatatan sesi latihan terstruktur memudahkan evaluasi prinsip progressive overload member",
      "Panel admin Filament yang bersih untuk verifikasi bukti pembayaran transfer kilat",
      "Grafik visual tracking berat badan dan body metrics yang memotivasi member"
    ],
    "challenges": "Merancang struktur data latihan yang fleksibel untuk berbagai jenis program latihan (Push-Pull-Legs, Upper-Lower, Full Body).",
    "role": "Full-Stack Web Developer",
    "githubUrl": "https://github.com/Asobirin29/NorthGym",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/NorthGym/05_admin_filament_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Admin Engine",
        "value": "Filament PHP"
      },
      {
        "label": "Core Feature",
        "value": "Workout Tracker"
      },
      {
        "label": "Theme",
        "value": "Sporty Dark Mode"
      }
    ],
    "images": [
      "/projects/screenshots/NorthGym/05_admin_filament_dashboard.png",
      "/projects/screenshots/NorthGym/01_public_landing.png",
      "/projects/screenshots/NorthGym/02_public_login_member.png",
      "/projects/screenshots/NorthGym/03_public_register.png",
      "/projects/screenshots/NorthGym/04_public_login_admin.png",
      "/projects/screenshots/NorthGym/09_admin_program_latihan.png",
      "/projects/screenshots/NorthGym/08_admin_paket_membership.png",
      "/projects/screenshots/NorthGym/06_admin_rekening_bank.png",
      "/projects/screenshots/NorthGym/07_admin_transaksi_pembayaran.png",
      "/projects/screenshots/NorthGym/10_admin_anggota.png",
      "/projects/screenshots/NorthGym/11_admin_progres_anggota.png"
    ]
  },
  {
    "id": "stockswap",
    "title": "StockSwap",
    "subtitle": "Platform Barter & Pertukaran Inventori Bisnis B2B",
    "category": "fullstack",
    "summary": "Bursa pertukaran dan likuidasi stok inventori komersial: memungkinkan bisnis menukarkan surplus barang dengan komoditas lain tanpa uang tunai langsung.",
    "description": "Aplikasi e-commerce berbasis konsep modern barter dan exchange untuk mengatasi masalah inventori yang menumpuk (dead-stock). StockSwap menghubungkan para pelaku usaha, distributor, dan pengrajin agar dapat saling menawarkan aset barang berlebih mereka, mencocokkan valuasi barang secara adil, dan menyelesaikan proses pertukaran stok secara aman.",
    "architecture": [
      "Arsitektur web dibangun menggunakan Laravel Framework dan Filament Admin",
      "Sistem katalog barang dengan kategori multi-level dan atribut valuasi estimasi",
      "Modul negosiasi penawaran swap (trade proposal) antara dua pihak pemilik barang",
      "Manajemen keranjang barter dan verifikasi kesepakatan pengiriman logistik",
      "Sistem review reputasi trader untuk mencegah barang palsu atau cacat"
    ],
    "stack": [
      "Laravel",
      "Filament PHP",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js"
    ],
    "highlights": [
      "Solusi cerdas bagi UMKM untuk mencairkan dead-stock tanpa menderita kerugian harga diskon ekstrem",
      "Alur pengajuan tawaran barter dua arah dengan kalkulasi selisih nilai barang",
      "Dashboard admin Filament untuk mengawasi keaslian komoditas yang diperjualbelikan"
    ],
    "challenges": "Mengembangkan logika valuasi barang non-kas yang adil dan mengamankan alur pengiriman timbal balik agar kedua belah pihak terlindungi.",
    "role": "Full-Stack Developer",
    "githubUrl": "https://github.com/Asobirin29/StockSwap",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/StockSwap/02_user_market_trading_floor.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Trading Model",
        "value": "B2B Barter & Swap"
      },
      {
        "label": "Inventory Help",
        "value": "Dead-Stock Clearing"
      },
      {
        "label": "Architecture",
        "value": "Laravel + Filament"
      }
    ],
    "images": [
      "/projects/screenshots/StockSwap/02_user_market_trading_floor.png",
      "/projects/screenshots/StockSwap/06_admin_filament_dashboard.png",
      "/projects/screenshots/StockSwap/03_user_product_detail.png",
      "/projects/screenshots/StockSwap/08_admin_produk_3.png",
      "/projects/screenshots/StockSwap/07_admin_kategori.png",
      "/projects/screenshots/StockSwap/04_user_cart.png",
      "/projects/screenshots/StockSwap/01_public_landing.png",
      "/projects/screenshots/StockSwap/05_public_admin_login.png",
      "/projects/screenshots/StockSwap/09_admin_transaction.png",
      "/projects/screenshots/StockSwap/10_admin_payment.png",
      "/projects/screenshots/StockSwap/11_admin_pengguna.png",
      "/projects/screenshots/StockSwap/12_admin_profil.png"
    ]
  },
  {
    "id": "perjakin-bbspjis",
    "title": "PERJAKIN BBSPJIS",
    "subtitle": "Sistem Monitoring Perjanjian Kinerja & Evaluasi Sasaran Strategis Balai",
    "category": "fullstack",
    "summary": "Platform pengukuran akuntabilitas kinerja instansi pemerintah (AKIP) BBSPJIS: evaluasi Indikator Kinerja Utama (IKU) dan realisasi program tahunan.",
    "description": "Sistem tata kelola kinerja aparatur negara yang dikembangkan untuk Balai Besar Standardisasi dan Pelayanan Jasa Industri Selulosa. PERJAKIN memfasilitasi perumusan target perjanjian kinerja pimpinan, pemantauan capaian IKU triwulanan secara objektif, evaluasi efisiensi anggaran program, serta pembuatan laporan akuntabilitas kinerja instansi pemerintah secara otomatis.",
    "architecture": [
      "Backend sistem dibangun menggunakan PHP berorientasi objek dengan model MVC",
      "Basis data relasional MySQL menyimpan hierarki tujuan, sasaran strategis, dan indikator kinerja",
      "Algoritma kalkulasi capaian kinerja berbobot dengan batas toleransi capaian maksimal",
      "Modul ekspor ringkasan capaian kinerja tahunan ke format dokumen resmi dan PDF",
      "Panel kontrol data master tahun perjakin untuk pengarsipan historis dari tahun ke tahun"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap",
      "JavaScript",
      "Chart.js",
      "PDF Reporting"
    ],
    "highlights": [
      "Mendukung transparansi evaluasi reformasi birokrasi dan akuntabilitas kinerja kementerian",
      "Kalkulasi capaian IKU otomatis meminimalisir kesalahan perhitungan manual spreadsheet",
      "Riwayat arsip data kinerja tersusun rapi untuk keperluan audit Inspektorat Jenderal"
    ],
    "challenges": "Menyesuaikan rumus perhitungan target kinerja pemerintah yang memiliki polaritas berbeda (makin tinggi makin baik vs makin rendah makin baik).",
    "role": "Full-Stack Enterprise Developer",
    "githubUrl": "https://github.com/Asobirin29/perjakin",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/PERJAKIN_BBSPJIS/05_admin_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Organization",
        "value": "BBSPJIS Kemenperin"
      },
      {
        "label": "Standard",
        "value": "AKIP / SAKIP"
      },
      {
        "label": "Data Type",
        "value": "IKU & Realisasi"
      }
    ],
    "images": [
      "/projects/screenshots/PERJAKIN_BBSPJIS/05_admin_dashboard.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/08_admin_indikator_kinerja.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/09_admin_capaian_kinerja.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/10_admin_dokumen_perkin.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/11_admin_rekap_capaian.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/02_user_pic_dashboard.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/01_public_login.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/03_user_pic_capaian_kinerja.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/04_user_pic_rekap_capaian.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/06_admin_tahun_perjakin.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/07_admin_tujuan_sasaran.png",
      "/projects/screenshots/PERJAKIN_BBSPJIS/12_admin_kelola_user.png"
    ]
  },
  {
    "id": "sipena-budget",
    "title": "SIPENA",
    "subtitle": "Personal Budgeting, Multi-Wallet Assets & Cash Flow Tracking Engine",
    "category": "fullstack",
    "summary": "Platform manajemen keuangan dan perencanaan anggaran pribadi dengan pemisahan multi-dompet (payroll, tabungan, e-wallet) dan pelaporan arus kas.",
    "description": "Aplikasi finansial cerdas yang dirancang untuk membantu individu dan keluarga merencanakan masa depan keuangan yang sehat. SIPENA menyediakan pencatatan pemasukan dan pengeluaran harian berkategori, pemantauan saldo lintas rekening bank dan dompet digital, pelacak utang-piutang, manajemen pembayaran langganan rutin (recurring bills), serta analitik visual rasio tabungan.",
    "architecture": [
      "Aplikasi full-stack berbasis Laravel MVC Framework dengan performa kueri transaksi cepat",
      "Sistem pemisahan multi-wallet (Rekening Utama, Tabungan Darurat, Investasi, e-Wallet)",
      "Engine kalkulasi transaksi berulang (recurring schedule) otomatis tiap siklus bulanan",
      "Dashboard analitik dengan indikator visual sisa kuota anggaran per kategori belanja",
      "Antarmuka dark-theme modern berbasis Plus Jakarta Sans dan Bootstrap"
    ],
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap 5",
      "Chart.js",
      "JavaScript"
    ],
    "highlights": [
      "Manajemen multi-dompet mencegah bercampurnya dana operasional harian dan tabungan darurat",
      "Peringatan batas anggaran kategori mencegah pemborosan sebelum akhir bulan",
      "Visualisasi grafik arus kas yang informatif dan mudah dipahami dalam sekali pandang"
    ],
    "challenges": "Memastikan integritas saldo dompet selalu sinkron secara atomik ketika terjadi transaksi transfer antar dompet atau mutasi berulang.",
    "role": "Full-Stack Developer",
    "githubUrl": "https://github.com/Asobirin29/SIPENA",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/SIPENA/03_user_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Feature",
        "value": "Multi-Wallet Sync"
      },
      {
        "label": "Control",
        "value": "Budget Limit Alert"
      },
      {
        "label": "Analytics",
        "value": "Cash Flow Trends"
      }
    ],
    "images": [
      "/projects/screenshots/SIPENA/03_user_dashboard.png",
      "/projects/screenshots/SIPENA/04_user_income.png",
      "/projects/screenshots/SIPENA/05_user_expense.png",
      "/projects/screenshots/SIPENA/06_user_wallets.png",
      "/projects/screenshots/SIPENA/07_user_savings.png",
      "/projects/screenshots/SIPENA/10_user_report.png",
      "/projects/screenshots/SIPENA/01_public_login.png",
      "/projects/screenshots/SIPENA/02_public_register.png",
      "/projects/screenshots/SIPENA/08_user_categories.png",
      "/projects/screenshots/SIPENA/09_user_debts.png",
      "/projects/screenshots/SIPENA/11_user_profile.png"
    ]
  },
  {
    "id": "undangan-online",
    "title": "Undangan Online",
    "subtitle": "Platform Undangan Pernikahan Digital Interaktif & Konfirmasi Kehadiran RSVP",
    "category": "fullstack",
    "summary": "Website undangan pernikahan interaktif berdesain mewah dengan pemutar musik latar, peta petunjuk lokasi Google Maps, countdown, dan buku tamu RSVP.",
    "description": "Solusi pembuatan dan penyebaran undangan pernikahan digital berbasis web interaktif. Didesain dengan estetika tipografi elegan, animasi transisi lembut, amplop digital interaktif, penghitung mundur hari H, integrasi petunjuk arah Google Maps, rekening amplop digital (QRIS & Bank Transfer), serta kolom ucapan doa selamat (RSVP) yang terhubung ke database.",
    "architecture": [
      "Frontend modern dengan HTML5 Semantic, CSS Grid/Flexbox, dan JavaScript murni",
      "Animasi scroll reveal interaktif dan efek buka amplop digital",
      "Backend ringan berbasis PHP untuk menyimpan ucapan doa tamu dan status konfirmasi kehadiran",
      "Format data JSON untuk konfigurasi nama mempelai, jadwal akad/resepsi, dan nomor rekening",
      "Optimalisasi aset gambar dan audio untuk waktu buka kilat di jaringan mobile seluler"
    ],
    "stack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "JSON DB",
      "Google Maps API",
      "Web Audio"
    ],
    "highlights": [
      "Desain responsif sempurna dan mewah di semua ukuran layar smartphone tamu",
      "Buku tamu interaktif: ucapan dan doa selamat dari kerabat langsung tampil secara real-time",
      "Kemudahan navigasi lokasi resepsi dengan satu klik menuju aplikasi Google Maps / Waze"
    ],
    "challenges": "Memastikan musik latar undangan dapat berputar otomatis dengan mulus dengan tetap mematuhi kebijakan autoplay policy browser modern.",
    "role": "Frontend Creative Developer",
    "githubUrl": "https://github.com/Asobirin29/Undangan_Online",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/Undangan_Online/01_public_landing_cover.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Type",
        "value": "Digital Invitation"
      },
      {
        "label": "Features",
        "value": "Audio & RSVP Live"
      },
      {
        "label": "Mobile Friendly",
        "value": "100% Responsive"
      }
    ],
    "images": [
      "/projects/screenshots/Undangan_Online/01_public_landing_cover.png",
      "/projects/screenshots/Undangan_Online/03_public_template_interaktif_cover.png",
      "/projects/screenshots/Undangan_Online/04_public_template_interaktif_full.png"
    ]
  },
  {
    "id": "proyek-riezz",
    "title": "Riezz Kitchen",
    "subtitle": "Sistem E-Commerce Produksi Makanan & POS Pemesanan Katering",
    "category": "fullstack",
    "summary": "Platform pemesanan kuliner dan manajemen produksi makanan katering: kontrol stok bahan baku, kalkulasi biaya pokok produksi, dan invoice pesanan.",
    "description": "Aplikasi pengelolaan bisnis kuliner dan katering yang mengintegrasikan etalase pemesanan makanan online untuk pelanggan dengan dashboard kontrol produksi di dapur. Membantu pemilik bisnis memantau stok bahan mentah, menghitung kebutuhan bahan untuk pesanan skala besar, memproses transaksi kasir, serta mencatat laporan laba penjualan harian.",
    "architecture": [
      "Frontend etalase berbasis HTML5, CSS kustom, dan antarmuka katalog responsif",
      "Backend pemrosesan pesanan berbasis PHP dan basis data transaksional MySQL",
      "Modul manajemen resep dan pemotongan stok bahan baku otomatis saat pesanan dibuat",
      "Dashboard admin terpisah untuk staf dapur dan pemilik usaha kuliner",
      "Struktur data riezz.sql yang rapi mencakup tabel menu, bahan, transaksi, dan akun"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "POS Architecture"
    ],
    "highlights": [
      "Mengurangi risiko kehabisan bahan katering saat menangani pesanan partai besar",
      "Pencatatan nota transaksi otomatis mengeliminasi bon manual di meja kasir",
      "Desain katalog makanan yang menggugah selera dengan foto produk resolusi tinggi"
    ],
    "challenges": "Menghubungkan kalkulasi pengurangan gramatur bahan baku dapur secara akurat berdasarkan setiap menu makanan yang terjual.",
    "role": "Full-Stack Web Developer",
    "githubUrl": "https://github.com/Asobirin29/proyek-riezz",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/Riezz_Kitchen/03_admin_dashboard.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Domain",
        "value": "Food & Catering"
      },
      {
        "label": "Core Engine",
        "value": "Stock & Recipe Sync"
      },
      {
        "label": "Channel",
        "value": "Web POS & Catalog"
      }
    ],
    "images": [
      "/projects/screenshots/Riezz_Kitchen/03_admin_dashboard.png",
      "/projects/screenshots/Riezz_Kitchen/01_public_landing_etalase.png",
      "/projects/screenshots/Riezz_Kitchen/04_admin_daftar_bahan.png",
      "/projects/screenshots/Riezz_Kitchen/06_admin_daftar_produk.png",
      "/projects/screenshots/Riezz_Kitchen/07_admin_form_produksi.png",
      "/projects/screenshots/Riezz_Kitchen/08_admin_riwayat_transaksi.png",
      "/projects/screenshots/Riezz_Kitchen/02_public_login.png",
      "/projects/screenshots/Riezz_Kitchen/05_admin_tambah_bahan.png",
      "/projects/screenshots/Riezz_Kitchen/09_admin_jual_produk.png",
      "/projects/screenshots/Riezz_Kitchen/10_admin_beli_bahan.png"
    ]
  },
  {
    "id": "alisa-bbspjis",
    "title": "ALISA BBSPJIS",
    "subtitle": "Sistem Informasi Manajemen Arsip & Digitalisasi Dokumen Balai Selulosa",
    "category": "fullstack",
    "summary": "Platform pengelolaan arsip digital, retensi dokumen, dan pelacakan warkat dinas internal Balai Besar Standardisasi Industri Selulosa.",
    "description": "Aplikasi manajemen kearsipan digital (ALISA) yang dibangun untuk mentransformasikan ribuan berkas fisik dan surat dinas BBSPJIS ke dalam format digital terstruktur. Dilengkapi fitur kalender retensi berkas, klasifikasi kategori arsip dinamis, pencarian metadata dokumen instan, serta kontrol hak akses berbasis peran administrator dan pengelola arsip balai.",
    "architecture": [
      "Backend modular PHP MVC dengan integrasi database relasional MySQL",
      "Sistem klasifikasi multi-level untuk kategori warkat, kode arsip dinas, dan nomor surat",
      "Kalender jadwal retensi arsip digital untuk otomasi pengingat masa simpan dokumen",
      "Panel kontrol administrasi berkas dengan audit log akses dokumen sensitif",
      "Antarmuka responsif ramah pengguna untuk pencarian cepat dokumen balai"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap 5",
      "JavaScript",
      "Document Archiving",
      "MVC Architecture"
    ],
    "highlights": [
      "Digitalisasi penuh ribuan berkas warkat dan arsip fisik balai selulosa",
      "Kalender retensi berkas untuk memastikan kepatuhan jadwal pemusnahan & retensi dokumen negara",
      "Pencarian instan dokumen dinas memangkas waktu temu kembali dari jam menjadi detik"
    ],
    "challenges": "Merancang skema metadata berkas fleksibel yang dapat menampung beragam format dokumen dinas dari berbagai dekade.",
    "role": "Full-Stack System Developer",
    "githubUrl": "https://github.com/Asobirin29/ALISA",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/ALISA_BBSPJIS/01_public_login.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Agency",
        "value": "BBSPJIS Kemenperin"
      },
      {
        "label": "Domain",
        "value": "Digital Archive"
      },
      {
        "label": "Lifecycle",
        "value": "Retention Calendar"
      }
    ],
    "images": [
      "/projects/screenshots/ALISA_BBSPJIS/01_public_login.png",
      "/projects/alisa-calendar.png",
      "/projects/alisa-admin.png"
    ]
  },
  {
    "id": "finvas-finance",
    "title": "Finvas",
    "subtitle": "Platform Manajemen Pembukuan Keuangan, Klien, & Kearsipan Fiskal",
    "category": "fullstack",
    "summary": "Sistem pembukuan keuangan dan arsip transaksi komprehensif dengan analitik arus kas, manajemen invoice klien, dan kepatuhan audit.",
    "description": "Sistem informasi keuangan dan kearsipan fiskal (Finvas) yang menyatukan alur pencatatan buku besar, manajemen klien, penerbitan invoice, dan statistik keuangan live. Memungkinkan tim akuntansi dan manajemen memantau kesehatan kas, jadwal pembayaran termin, serta kepatuhan dokumen transaksi secara real-time.",
    "architecture": [
      "Arsitektur modular PHP MVC yang teroptimasi untuk integritas transaksi keuangan",
      "Database MySQL dengan perancangan tabel relasi buku besar, jurnal, dan akun klien",
      "Modul kalender keuangan untuk jatuh tempo tagihan, rekonsiliasi bank, dan pajak",
      "Dashboard analitik statistik kas masuk dan keluar dengan visualisasi interaktif",
      "Manajemen dokumen pendukung invoice untuk mempermudah audit keuangan"
    ],
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap 5",
      "Chart.js",
      "Financial Ledger",
      "MVC Architecture"
    ],
    "highlights": [
      "Otomasi pencatatan arus kas dan rekonsiliasi buku besar multi-klien",
      "Visualisasi statistik keuangan real-time untuk pengambilan keputusan strategis",
      "Kalender jatuh tempo invoice untuk meminimalisir piutang macet"
    ],
    "challenges": "Memastikan integritas saldo buku besar dengan validasi ketat transaksi debit dan kredit agar tidak terjadi selisih matematis.",
    "role": "Full-Stack Financial Systems Developer",
    "githubUrl": "https://github.com/Asobirin29/Finvas",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/Finvas/01_public_login.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Category",
        "value": "Financial ERP"
      },
      {
        "label": "Modules",
        "value": "Ledger & Clients"
      },
      {
        "label": "Reporting",
        "value": "Real-time Stats"
      }
    ],
    "images": [
      "/projects/screenshots/Finvas/01_public_login.png",
      "/projects/finvas-calendar.png",
      "/projects/finvas-stats.png"
    ]
  },
  {
    "id": "temu-coffe",
    "title": "Temu Coffe",
    "subtitle": "Swiss Minimalist Coffeeshop Landing Page & Local-First Admin CMS",
    "category": "fullstack",
    "summary": "Platform web kedai kopi bergaya editorial Swiss Minimalist dengan katalog menu dinamis, arsip cerita historis, dan Admin CMS tersembunyi berbasis PIN.",
    "description": "Platform web terpadu untuk Temu-Coffeeshop yang menggabungkan pengalaman landing page bergaya Swiss Minimalist Archive (kontras tipografi tajam, layout grid editorial) dengan Admin CMS Workspace yang dapat diakses secara discreet melalui pintasan rahasia dan autentikasi PIN. Admin dapat mengelola katalog menu lengkap dengan multi-foto carousel dan status Available/Sold Out instan, menulis bab cerita historis kedai, serta mengatur jam operasional dan status buka/tutup secara real-time.",
    "architecture": [
      "Single-Page Application reaktif menggunakan React 18 dan Vite dengan desain Swiss Minimalist Archive",
      "Katalog menu interaktif dengan filter kategori instan (Signature, Espresso, Manual Brew, Non-Coffee, Pastry)",
      "Admin CMS Workspace tersembunyi dengan gerbang autentikasi PIN dan floating CMS bar untuk akses cepat",
      "CRUD lengkap Katalog Menu, Cerita Historis, dan Info Operasional Kedai dengan dukungan upload multi-foto carousel",
      "Persistensi data local-first berbasis localStorage lengkap dengan fitur ekspor CSV dan reset ke data seed default"
    ],
    "stack": [
      "React 18",
      "Vite",
      "JavaScript",
      "CSS3 Swiss Grid",
      "Lucide Icons",
      "LocalStorage CMS"
    ],
    "highlights": [
      "Identitas visual Swiss Minimalist yang editorial, kontras tinggi, dan instan tanpa animasi berlebih",
      "Admin CMS lengkap (Katalog Menu, Cerita Historis, Status & Info Kedai) langsung di browser tanpa backend berat",
      "Toggle ketersediaan menu (Tersedia / Sold Out) dan status kedai (Buka / Tutup) dalam satu klik"
    ],
    "challenges": "Merancang antarmuka publik yang sangat bersih tanpa elemen admin yang mengganggu pengunjung, namun tetap menyediakan jalur akses CMS yang cepat dan intuitif bagi pengelola kedai.",
    "role": "Frontend & UI/UX Engineer",
    "githubUrl": "https://github.com/Asobirin29/Temu_Coffe",
    "isPrivateRepo": true,
    "imageUrl": "/projects/screenshots/Temu_Coffe/02_public_hero_viewport.png",
    "imageFit": "cover",
    "featured": false,
    "metrics": [
      {
        "label": "Design System",
        "value": "Swiss Minimalist"
      },
      {
        "label": "CMS Modules",
        "value": "Menu, Story & Info"
      },
      {
        "label": "Rendering",
        "value": "React 18 + Vite"
      }
    ],
    "images": [
      "/projects/screenshots/Temu_Coffe/02_public_hero_viewport.png",
      "/projects/screenshots/Temu_Coffe/03_public_menu_catalog.png",
      "/projects/screenshots/Temu_Coffe/05_admin_katalog_menu.png",
      "/projects/screenshots/Temu_Coffe/06_admin_cerita_historis.png",
      "/projects/screenshots/Temu_Coffe/07_admin_status_info_kedai.png",
      "/projects/screenshots/Temu_Coffe/01_public_landing_full.png",
      "/projects/screenshots/Temu_Coffe/04_public_admin_pin_modal.png"
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    "id": "edu-widyat",
    "period": "2021 - 2025",
    "role": "S1 SISTEM INFORMASI",
    "organization": "UNIVERSITAS KOMPUTER INDONESIA",
    "badge": "Pendidikan Formal",
    "category": "education",
    "description": "Menempuh studi sarjana Teknik Informatika dengan pendalaman fundamental ilmu komputer, struktur data, algoritma, rekayasa perangkat lunak, dan mengambil penjurusan spesialisasi Database / Data Analyst.",
    "highlights": [
      "Penjurusan Database & Data Analyst",
      "Pemodelan Data Relasional & Optimasi Query SQL",
      "Fundamental Rekayasa Perangkat Lunak & Algoritma"
    ],
    "tech": [
      "Database Systems",
      "Data Analysis",
      "SQL",
      "Algorithms",
      "Software Engineering",
      "System Design"
    ]
  },
  {
    "id": "exp-1798426950321",
    "period": "mei 2023 - november 2023",
    "role": "Data Entry ",
    "organization": "CV Diraksa Insani ",
    "badge": "memperbarui, dan memverifikasi data  mentah ke dalam sistem digital",
    "category": "project",
    "description": "untuk pekerjaan memasukkan, memperbarui, dan memverifikasi data dari dokumen fisik atau mentah ke dalam sistem digital",
    "highlights": [
      "Inisiatif yang berhasil dijalankan",
      "Sistem digital",
      "digitalisasi"
    ],
    "tech": [
      "php",
      "sql",
      "data"
    ]
  },
  {
    "id": "exp-1798425726329",
    "period": "maret 2024 - agustus 2024",
    "role": "UI/UX",
    "organization": "MAXY ACADEMY",
    "badge": "Merdeka Belajar Kampus Merdeka (MBKM)",
    "category": "bootcamp",
    "description": "mengikuti program mbkm pengganti kelas kuliah seperti biasa agar merasakan industri setara nyara ",
    "highlights": [
      "Pencapaian utama",
      "Inisiatif yang berhasil dijalankan",
      "UI",
      "UX",
      "DESIGN ANALYS",
      "SEO"
    ],
    "tech": [
      "FIGMA",
      "elementor",
      "wordpress"
    ]
  },
  {
    "id": "exp-dicoding-dbs",
    "period": "2025 - Juni 2026",
    "role": "Penyajian data dan Informasi IT",
    "organization": "Balai Besar Standarisasi Dan Pelayanan Jasa Industri Selulosa",
    "badge": "Contract",
    "category": "project",
    "description": "Pekerjaan pertama after fresh graduate disini berkesempatan untuk terjun langsung untuk secara nyata mengolah data di kantor jadi barisan code yang memudahkan kebutuhan kantor ",
    "highlights": [
      "Lulusan Jalur Fullstack Developer",
      "Integrasi REST API, State Management & Cloud DB",
      "Kolaborasi Tim Capstone Project kalorinAI"
    ],
    "tech": [
      "React",
      "TypeScript",
      "Node.js",
      "Supabase",
      "Prisma ORM",
      "Tailwind CSS",
      "REST API"
    ]
  },
  {
    "id": "exp-cimart-mbkm",
    "period": "maret 2026 - Sekarang",
    "role": "Full-Stack Developer",
    "organization": "NXTG",
    "badge": "Freelance ",
    "category": "project",
    "description": "melakukan berbagai pekerjaan berbasis project web,aplikasi dan data analis ",
    "highlights": [
      "Mandat Resmi Pimpinan Kampus & Perangkat Desa",
      "Development Arsitektur End-to-End",
      "Integrasi Payment Gateway Midtrans & WebSockets"
    ],
    "tech": [
      "Laravel",
      "Inertia.js",
      "React",
      "MySQL",
      "Docker",
      "WebSockets",
      "Midtrans",
      "Leaflet"
    ]
  }
];
