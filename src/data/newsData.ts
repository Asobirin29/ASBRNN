import type { NewsArticle } from '../types/news';

// Dinaikkan otomatis setiap kali artikel disimpan permanen ke kode (save-to-code).
// Dipakai agar perangkat lain ikut sinkron dengan artikel terbaru saat deployment dimuat.
export const newsRevision = 1798645963735;

export const newsArticlesData: NewsArticle[] = [
  {
    "id": "news-fullstack-mobile-lessons",
    "slug": "pelajaran-membangun-arsitektur-fullstack-dan-mobile-produksi",
    "title": "Dari Ide ke Produksi: Pelajaran Nyata Membangun Aplikasi Full-Stack & Mobile",
    "subtitle": "Hal-hal penting yang baru benar-benar terasa ketika sistem sudah dipakai pengguna nyata setiap hari.",
    "category": "pengalaman",
    "excerpt": "Membangun fitur cepat di lokal itu mudah, tapi menjaga API, database, dan klien web/mobile tetap sinkron di produksi butuh disiplin kontrak data dan observabilitas sejak hari pertama.",
    "content": "```ts\n// contoh kode\nconst halo = \"retro\";\n```\n```ts\n// contoh kode\nconst halo = \"retro\";\n```\n\n```ts\n// contoh kode\nconst halo = \"retro\";\n```\n## Kenapa Tahap Produksi Selalu Mengajarkan Lebih Banyak\n\nSaat masih di tahap prototipe, semua terasa mulus: data masih sedikit, jaringan kencang, dan hanya kita sendiri yang mengklik tombol. Begitu aplikasi masuk ke tangan pengguna nyata, skenario tak terduga mulai bermunculan—mulai dari koneksi seluler yang putus-nyambung hingga klik ganda pada form transaksi.\n\n> Arsitektur yang baik bukan yang paling rumit di diagram, melainkan yang paling mudah dipahami ulang saat kamu harus memperbaiki bug jam 11 malam.\n\n### 1. Mulai dari Kontrak Data yang Jelas\n\nKetika satu backend melayani **Web (React/Next.js)** sekaligus **Mobile (Flutter)**, hal pertama yang selalu aku rapikan adalah struktur respons API yang konsisten.\n\n```ts\nexport interface ApiResponse<T> {\n  success: boolean;\n  data?: T;\n  message?: string;\n  errorCode?: string;\n}\n```\n\nDengan pola sederhana seperti ini, baik klien TypeScript maupun Dart di Flutter tidak perlu menebak-nebak bentuk payload saat terjadi error validasi atau timeout.\n\n### 2. Jangan Tunda Penanganan State Kosong & Loading\n\nPengalaman pengguna yang terasa \"mahal\" sering datang dari detail kecil:\n\n- **Optimistic feedback** untuk aksi ringan (seperti menyalin teks atau menandai favorit)\n- **Disable tombol sementara** saat request submit berjalan agar tidak terjadi double-submit\n- **Pesan error yang membumi**, bukan kode mentah yang membuat pengguna bingung\n\n### 3. Catat Keputusan Teknis Sejak Awal\n\nSetiap kali memilih struktur database atau library baru, aku biasakan menulis catatan pendek: *masalah apa yang diselesaikan* dan *trade-off apa yang diterima*. Enam bulan kemudian, catatan ini menyelamatkan banyak waktu saat melakukan refactor.\n\n---\n\nKalau kamu sedang mengerjakan aplikasi web atau mobile pertamamu, mulailah dari alur inti yang paling krusial, uji dengan koneksi lambat, lalu iterasi pelan-pelan. Konsistensi kecil selalu menang dalam jangka panjang.\n#\n\n### seperti itulah\n\ntapi ya seperti itulahh",
    "tags": [
      "Full-Stack",
      "Mobile",
      "Arsitektur",
      "Produksi"
    ],
    "publishedAt": "2026-12-20",
    "readingTimeMinutes": 2,
    "featured": false,
    "status": "published",
    "coverImage": "/uploads/1798317640538-aa2fc3639a247a039b65e801a65c286d.jpg",
    "blocks": [
      {
        "id": "carousel-1798429827610-fa0f",
        "type": "carousel",
        "title": "",
        "slides": []
      },
      {
        "id": "legacy-text",
        "type": "text",
        "markdown": "```ts\n// contoh kode\nconst halo = \"retro\";\n```\n```ts\n// contoh kode\nconst halo = \"retro\";\n```\n\n```ts\n// contoh kode\nconst halo = \"retro\";\n```\n## Kenapa Tahap Produksi Selalu Mengajarkan Lebih Banyak\n\nSaat masih di tahap prototipe, semua terasa mulus: data masih sedikit, jaringan kencang, dan hanya kita sendiri yang mengklik tombol. Begitu aplikasi masuk ke tangan pengguna nyata, skenario tak terduga mulai bermunculan—mulai dari koneksi seluler yang putus-nyambung hingga klik ganda pada form transaksi.\n\n> Arsitektur yang baik bukan yang paling rumit di diagram, melainkan yang paling mudah dipahami ulang saat kamu harus memperbaiki bug jam 11 malam.\n\n### 1. Mulai dari Kontrak Data yang Jelas\n\nKetika satu backend melayani **Web (React/Next.js)** sekaligus **Mobile (Flutter)**, hal pertama yang selalu aku rapikan adalah struktur respons API yang konsisten.\n\n```ts\nexport interface ApiResponse<T> {\n  success: boolean;\n  data?: T;\n  message?: string;\n  errorCode?: string;\n}\n```\n\nDengan pola sederhana seperti ini, baik klien TypeScript maupun Dart di Flutter tidak perlu menebak-nebak bentuk payload saat terjadi error validasi atau timeout.\n\n### 2. Jangan Tunda Penanganan State Kosong & Loading\n\nPengalaman pengguna yang terasa \"mahal\" sering datang dari detail kecil:\n\n- **Optimistic feedback** untuk aksi ringan (seperti menyalin teks atau menandai favorit)\n- **Disable tombol sementara** saat request submit berjalan agar tidak terjadi double-submit\n- **Pesan error yang membumi**, bukan kode mentah yang membuat pengguna bingung\n\n### 3. Catat Keputusan Teknis Sejak Awal\n\nSetiap kali memilih struktur database atau library baru, aku biasakan menulis catatan pendek: *masalah apa yang diselesaikan* dan *trade-off apa yang diterima*. Enam bulan kemudian, catatan ini menyelamatkan banyak waktu saat melakukan refactor.\n\n---\n\nKalau kamu sedang mengerjakan aplikasi web atau mobile pertamamu, mulailah dari alur inti yang paling krusial, uji dengan koneksi lambat, lalu iterasi pelan-pelan. Konsistensi kecil selalu menang dalam jangka panjang.\n#\n"
      },
      {
        "id": "text-1798430386541-6hgg",
        "type": "text",
        "markdown": "### seperti itulah\n\ntapi ya seperti itulahh "
      }
    ]
  },
  {
    "id": "news-typescript-react-patterns",
    "slug": "5-pola-typescript-dan-react-agar-kode-frontend-lebih-rapi",
    "title": "5 Pola TypeScript & React yang Bikin Kode Frontend Jauh Lebih Rapi & Anti-Bug",
    "subtitle": "Kebiasaan kecil yang langsung terasa manfaatnya ketika jumlah komponen mulai berkembang.",
    "category": "tips",
    "excerpt": "Mulai dari discriminated union untuk state UI hingga pemisahan logic ke custom hook—ini lima pola praktis yang hampir selalu aku pakai di setiap proyek React modern.",
    "content": "## Masalah Klasik di Komponen React yang Tumbuh Besar\n\nPernah lihat satu komponen dengan `isLoading`, `isError`, `isSuccess`, dan `data` yang semuanya berdiri sendiri sebagai boolean terpisah? Cepat atau lambat pasti muncul kondisi mustahil seperti `isLoading === true` sekaligus `isError === true`.\n\n### 1. Gunakan Discriminated Union untuk Async State\n\nAlih-alih empat boolean terpisah, satukan menjadi satu tipe state yang tegas:\n\n```ts\ntype AsyncState<T> =\n  | { status: 'idle' }\n  | { status: 'loading' }\n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n```\n\nTypeScript otomatis mempersempit tipe di dalam setiap cabang `switch` atau `if`, sehingga kamu tidak mungkin lupa menangani kondisi error.\n\n### 2. Pisahkan Data Fetching & Event Listener ke Custom Hook\n\nJika sebuah komponen punya lebih dari dua `useEffect` untuk urusan yang tidak langsung terkait tampilan (misalnya keyboard shortcut, clipboard, atau scroll listener), pindahkan ke file hook tersendiri.\n\n### 3. Gunakan `as const` untuk Peta Konfigurasi\n\nDaripada menulis `if / else` panjang untuk warna badge atau label kategori, simpan metadata di satu objek konfigurasi:\n\n```ts\nconst CATEGORY_LABEL = {\n  pengalaman: 'Pengalaman',\n  cerita: 'Cerita',\n  tips: 'Tips & Trik',\n} as const;\n```\n\n### 4. Hindari Prop Drilling Berlebihan untuk State Global Ringan\n\nUntuk data yang dipakai lintas halaman (seperti profil atau daftar artikel), **React Context** yang terfokus sudah sangat cukup—tidak selalu harus langsung memasang state manager berat.\n\n### 5. Jaga Komponen Tetap Jujur pada Satu Tanggung Jawab\n\nSatu komponen tampilan sebaiknya fokus pada *bagaimana data ditampilkan*, sementara logika penyimpanan, format tanggal, atau parsing string berdiri di utilitas murni agar mudah diuji.\n\n> Kode yang rapi bukan untuk pamer kepintaran, tapi hadiah untuk dirimu sendiri di masa depan.",
    "tags": [
      "TypeScript",
      "React",
      "Clean Code",
      "Frontend"
    ],
    "publishedAt": "2026-12-16",
    "readingTimeMinutes": 2,
    "featured": false,
    "status": "published",
    "blocks": [
      {
        "id": "legacy-text",
        "type": "text",
        "markdown": "## Masalah Klasik di Komponen React yang Tumbuh Besar\n\nPernah lihat satu komponen dengan `isLoading`, `isError`, `isSuccess`, dan `data` yang semuanya berdiri sendiri sebagai boolean terpisah? Cepat atau lambat pasti muncul kondisi mustahil seperti `isLoading === true` sekaligus `isError === true`.\n\n### 1. Gunakan Discriminated Union untuk Async State\n\nAlih-alih empat boolean terpisah, satukan menjadi satu tipe state yang tegas:\n\n```ts\ntype AsyncState<T> =\n  | { status: 'idle' }\n  | { status: 'loading' }\n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n```\n\nTypeScript otomatis mempersempit tipe di dalam setiap cabang `switch` atau `if`, sehingga kamu tidak mungkin lupa menangani kondisi error.\n\n### 2. Pisahkan Data Fetching & Event Listener ke Custom Hook\n\nJika sebuah komponen punya lebih dari dua `useEffect` untuk urusan yang tidak langsung terkait tampilan (misalnya keyboard shortcut, clipboard, atau scroll listener), pindahkan ke file hook tersendiri.\n\n### 3. Gunakan `as const` untuk Peta Konfigurasi\n\nDaripada menulis `if / else` panjang untuk warna badge atau label kategori, simpan metadata di satu objek konfigurasi:\n\n```ts\nconst CATEGORY_LABEL = {\n  pengalaman: 'Pengalaman',\n  cerita: 'Cerita',\n  tips: 'Tips & Trik',\n} as const;\n```\n\n### 4. Hindari Prop Drilling Berlebihan untuk State Global Ringan\n\nUntuk data yang dipakai lintas halaman (seperti profil atau daftar artikel), **React Context** yang terfokus sudah sangat cukup—tidak selalu harus langsung memasang state manager berat.\n\n### 5. Jaga Komponen Tetap Jujur pada Satu Tanggung Jawab\n\nSatu komponen tampilan sebaiknya fokus pada *bagaimana data ditampilkan*, sementara logika penyimpanan, format tanggal, atau parsing string berdiri di utilitas murni agar mudah diuji.\n\n> Kode yang rapi bukan untuk pamer kepintaran, tapi hadiah untuk dirimu sendiri di masa depan."
      }
    ]
  },
  {
    "id": "news-why-retro-computing-aesthetics",
    "slug": "kenapa-aku-jatuh-cinta-lagi-dengan-estetika-komputer-retro",
    "title": "Kenapa Aku Jatuh Cinta Lagi dengan Estetika Komputer Retro di Era Web Modern",
    "subtitle": "Di balik layar CRT, disket 3.5 inci, dan jendela piksel tegas yang terasa begitu personal.",
    "category": "cerita",
    "excerpt": "Banyak website modern hari ini terlihat seragam. Mengambil inspirasi dari komputer klasik era 80-an dan 90-an justru memberi ruang bermain yang jujur, taktil, dan penuh karakter.",
    "content": "## Ketika Web Terasa Seperti Rumah Pribadi\n\nCoba perhatikan banyak halaman landing modern hari ini: gradien halus yang serupa, kartu serba bulat, dan teks generik yang terasa dingin. Semuanya rapi, tetapi kadang terasa kurang memiliki \"jiwa\" pemiliknya.\n\nKetika melihat kembali komputer meja klasik—seperti Macintosh generasi awal dengan bodi krem, disket 3.5 inci berlabel tulisan tangan, hingga antarmuka jendela tegas era 90-an—ada satu hal yang langsung terasa berbeda: **setiap tombol terlihat seperti benda nyata yang memang minta diklik.**\n\n### Tactile UI: Elemen yang Terasa Punya Bobot\n\nDi sistem retro, batas antara latar, jendela, tombol aktif, dan kolom baca dibuat dengan kontras tinggi yang jelas:\n\n- **Bingkai jendela** memberi rasa ruang yang teratur, seperti menata kertas di atas meja belajar.\n- **Lampu LED dan suara klik halus** memberi umpan balik instan bahwa sistem benar-benar merespons kita.\n- **Tipografi monospace & editorial** membuat teks terasa seperti dokumen penting yang memang disiapkan untuk dibaca dengan tenang.\n\n### Menggabungkan Nostalgia dengan Kenyamanan Modern\n\nTentu saja nostalgia tidak boleh mengorbankan kenyamanan. Itulah sebabnya di website ini aku memisahkan dua dunia dalam satu mesin yang sama:\n\n1. **Portfolio (`PORTFOLIO.EXE`)** tampil penuh energi sebagai desktop interaktif yang meriah.\n2. **News & Notes (`NEWS_JOURNAL.EXE`)** mengambil inspirasi komputer & majalah retro klasik dengan kontras baca yang lega, plus pilihan mode **Warm Paper** dan **Dark CRT** untuk baca malam hari.\n\n> Nostalgia terbaik adalah yang tetap enak digunakan hari ini—baik di monitor lebar maupun di layar ponsel.\n\nSemoga setiap kali kamu mampir ke meja komputer ini, ada rasa penasaran kecil seperti saat pertama kali menyalakan komputer di kamar dan memilih disket mana yang mau dijalankan.",
    "tags": [
      "Desain",
      "Retro OS",
      "UI/UX",
      "Cerita"
    ],
    "publishedAt": "2026-12-10",
    "readingTimeMinutes": 3,
    "featured": false,
    "status": "published"
  },
  {
    "id": "news-laragon-linux-vercel-workflow",
    "slug": "workflow-dev-lokal-dan-deploy-cepat-tanpa-ribet",
    "title": "Workflow Dev Lokal & Deploy ke Vercel agar Update Konten Tetap Cepat Tanpa Ribet",
    "subtitle": "Cara praktis mengelola situs statis yang tetap nyaman di-edit lewat dashboard lokal sebelum git push.",
    "category": "tips",
    "excerpt": "Tidak semua situs personal butuh backend server 24 jam. Dengan memanfaatkan Vite dev middleware di lokal dan sinkronisasi versi ke Git/Vercel, update konten jadi super ringan dan gratis.",
    "content": "## Kapan Situs Personal Belum Butuh Database Terpisah?\n\nUntuk portofolio atau jurnal pribadi yang dikelola sendiri, menyewa server database khusus kadang justru menambah beban perawatan (maintenance, cold start, migrasi, dan biaya bulanan).\n\nSalah satu trik favoritku adalah pola **Local CMS → Static Code → Git Push**:\n\n### Alur Kerjanya dalam 3 Langkah\n\n1. **Jalankan server dev lokal** (misalnya lewat Laragon atau terminal Linux/WSL dengan `npm run dev`).\n2. **Edit konten lewat Admin Dashboard lokal**—tulis artikel, unggah gambar cover, lalu tekan tombol **Simpan ke File Code**. Middleware Vite akan langsung menulis perubahan rapi ke file TypeScript di proyek.\n3. **Commit & Push ke GitHub**—Vercel otomatis membangun versi terbaru dalam hitungan detik dengan kecepatan CDN global.\n\n```bash\ngit add src/data/newsData.ts public/uploads\ngit commit -m \"docs: tambah artikel baru di News & Notes\"\ngit push origin main\n```\n\n### Kenapa Pola Ini Menyenangkan?\n\n- **Nol latency database** — seluruh artikel langsung ikut ter-bundle secara instan.\n- **Riwayat revisi otomatis di Git** — kalau salah edit, tinggal rollback satu commit.\n- **Tetap aman di publik** — pengunjung tidak bisa mengubah file sumber situs secara sembarangan.\n\n> Pilih arsitektur yang paling ringan untuk skala masalahmu hari ini, sambil tetap menjaga struktur datanya rapi kalau suatu saat ingin bermigrasi ke database cloud.",
    "tags": [
      "Workflow",
      "Vite",
      "Vercel",
      "Productivity"
    ],
    "publishedAt": "2026-12-05",
    "readingTimeMinutes": 3,
    "featured": false,
    "status": "published"
  }
];
