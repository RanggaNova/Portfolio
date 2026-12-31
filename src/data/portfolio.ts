export type ProjectCategory = 'ui-ux' | 'full-stack' | 'front-end' | 'visual'

export interface ScreenItem {
  src: string
  title: string
}

export interface ScreenGroup {
  groupTitle: string
  layout?: 'mobile' | 'desktop'
  framed?: boolean
  screens: ScreenItem[]
}

export interface ProjectFlowStep {
  title: string
  detail: string
}

export interface ProjectItem {
  slug: string
  title: string
  tagline: string
  category: ProjectCategory
  year: string
  summary: string
  role: string
  timeline: string
  scope: string
  toolsText: string
  coverImage?: string
  artworkId?: 'isms' | 'laingroup' | 'dribbble-ui' | 'react-handoff' | 'firasat'
  links: {
    live?: string
    dribbble?: string
  }
  background: string
  approach: string
  flowSteps: ProjectFlowStep[]
  learnings: string[]
  screenGroups?: ScreenGroup[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  companyMark: string
  period: string
  type: string
  location: string
  bullets: string[]
  links?: Array<{
    label: string
    href: string
  }>
}

export interface PortfolioData {
  profile: {
    brandName: string
    name: string
    monogram: string
    headline: string
    bioParagraphs: Array<Array<{ text: string; strong?: boolean }>>
    location: string
    timezone: string
    availabilityLabel: string
    available: boolean
    email: string
    phoneDisplay: string
    whatsappUrl: string
    dribbbleUrl: string
    dribbbleHandle: string
  }
  projects: ProjectItem[]
  experiences: ExperienceItem[]
}

export const portfolioData: PortfolioData = {
  profile: {
    brandName: 'Rangga',
    name: 'Rangga Novalino Safitrah',
    monogram: 'rn',
    headline: 'UI/UX Designer · Software Engineering',
    bioParagraphs: [
      [
        { text: 'Mahasiswa ' },
        { text: 'Informatika UPN "Veteran" Jawa Timur', strong: true },
        { text: ' yang aktif ngerjain proyek desain dan web. Dari pengalaman magang serta berbagai kolaborasi, saya terbiasa merancang sampai membangun ' },
        { text: 'aplikasi web maupun mobile', strong: true },
        { text: '—beberapa karya pilihannya bisa dilihat di bawah.' },
      ],
      [
        { text: 'Sekarang lagi fokus berkembang di ' },
        { text: 'UI/UX Design & Software Engineering', strong: true },
        { text: '. Suka nyederhanain alur yang ribet, nyoba hal baru, dan bikin produk yang simpel tapi enak dipakai.' },
      ],
    ],
    location: 'Surabaya, Jawa Timur',
    timezone: 'UTC+7 · WIB',
    availabilityLabel: 'Available',
    available: true,
    email: 'rangganovalinos@gmail.com',
    phoneDisplay: '0881-0267-11738',
    whatsappUrl: 'https://wa.me/62881026711738',
    dribbbleUrl: 'https://dribbble.com/RanggaNova',
    dribbbleHandle: 'dribbble.com/RanggaNova',
  },

  projects: [
    {
      slug: 'rentcare',
      title: 'RentCare (KunciKos)',
      tagline: 'Aplikasi web full-stack manajemen kos, penagihan otomatis & verifikasi bukti bayar AI',
      category: 'full-stack',
      year: '2026',
      summary:
        'Sistem manajemen kos owner-first berbasis Next.js, PostgreSQL (Prisma), dan worker bot WhatsApp untuk penagihan otomatis, magic link tagihan penyewa, serta pra-cek bukti transfer dengan Gemini AI & OCR.',
      role: 'Full-Stack Developer & UI/UX Designer',
      timeline: '2026',
      scope: 'Web App Full-Stack · Owner Console, API & WhatsApp Bot Worker',
      toolsText: 'Next.js 16, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Zod, Baileys WA, Gemini AI, Tesseract OCR',
      coverImage: '/projects/rentcare/thumbnail.webp',
      links: {},
      background:
        'Pemilik kos skala kecil hingga menengah sering kerepotan mencatat tanggal jatuh tempo tiap kamar, menagih sewa satu per satu lewat WhatsApp, dan mengecek tangkapan layar bukti transfer secara manual tanpa biaya langganan payment gateway.',
      approach:
        'RentCare (dengan nama produk KunciKos) dibangun secara end-to-end dengan arsitektur vertical slice: konsol web Next.js + API tervalidasi Zod, database PostgreSQL lewat Prisma, serta layanan terpisah wa-worker untuk pengiriman pengingat terjadwal (jeda aman anti-spam 20–60 detik) dan penyaringan bukti bayar berbasis Gemini AI + fallback OCR lokal. Penyewa tidak perlu membuat akun dan cukup mengakses tagihan melalui WhatsApp serta magic link.',
      flowSteps: [
        {
          title: 'Kelola Properti, Kamar & Penyewa',
          detail:
            'Pemilik mengatur beberapa rumah kos, menambahkan kamar beserta tarif bulanan, lalu mengisi penyewa langsung dari menu Kamar dengan perhitungan jatuh tempo bulanan otomatis.',
        },
        {
          title: 'Penagihan Terjadwal & Bot WhatsApp',
          detail:
            'Cron harian otomatis membuat tagihan dan mengirim pengingat H-3 hingga H+3 lewat antrean Baileys berjeda acak, lengkap dengan magic link halaman tagihan tanpa login bagi penyewa.',
        },
        {
          title: 'Pra-Cek Bukti Transfer AI & Konfirmasi 1-Klik',
          detail:
            'Foto bukti transfer dari WhatsApp disaring AI untuk membaca nominal dan bank, lalu pemilik tetap memegang kendali akhir untuk memverifikasi pelunasan sehingga status sewa otomatis diperpanjang.',
        },
        {
          title: 'Pantau Pemasukan & Pengaturan QRIS Statis',
          detail:
            'Setiap pembayaran lunas tercatat otomatis ke grafik tren pemasukan 6 bulan, sementara QRIS statis, nomor rekening, dan jadwal pengingat dapat disesuaikan per properti.',
        },
      ],
      learnings: [
        'Memisahkan worker WhatsApp dari aplikasi web dan berkomunikasi lewat internal API menjaga proses cron serta pembacaan bukti bayar tetap terisolasi dari database utama.',
        'Prinsip human-in-the-loop memastikan hasil pembacaan AI hanya memberi perbandingan nominal dan status tunggu verifikasi, bukan melunaskan tagihan secara otomatis.',
      ],
      screenGroups: [
        {
          groupTitle: 'Akses & Manajemen Properti',
          layout: 'desktop',
          screens: [
            { src: '/projects/rentcare/login.webp', title: 'Login Pemilik' },
            { src: '/projects/rentcare/dashboard.webp', title: 'Ringkasan Dashboard' },
            { src: '/projects/rentcare/properties.webp', title: 'Properti Kos' },
            { src: '/projects/rentcare/rooms.webp', title: 'Manajemen Kamar' },
            { src: '/projects/rentcare/tenants.webp', title: 'Daftar Penyewa' },
            { src: '/projects/rentcare/settings.webp', title: 'Pengaturan Akun & WA Pemilik' },
          ],
        },
        {
          groupTitle: 'Penagihan Otomatis, Penyewa & Laporan',
          layout: 'desktop',
          screens: [
            { src: '/projects/rentcare/settings-payment.webp', title: 'Pengaturan QRIS & Jadwal Pengingat' },
            { src: '/projects/rentcare/invoices.webp', title: 'Tagihan & Tunggakan' },
            { src: '/projects/rentcare/whatsapp.webp', title: 'Bot WhatsApp & Antrean Pengingat' },
            { src: '/projects/rentcare/pay-magic-link.webp', title: 'Magic Link Tagihan Penyewa' },
            { src: '/projects/rentcare/invoice-verify.webp', title: 'Verifikasi Bukti Transfer (AI)' },
            { src: '/projects/rentcare/reports.webp', title: 'Laporan Pemasukan' },
          ],
        },
      ],
    },
    {
      slug: 'woodcraft',
      title: 'WOODCRAFT',
      tagline: 'Website e-commerce furnitur modern berbasis React dengan alur belanja hingga checkout lengkap',
      category: 'front-end',
      year: '2025',
      summary:
        'Etalase web furnitur bergaya editorial menggunakan React, Vite, dan React Router—mencakup katalog filter material, pemilihan varian warna, keranjang real-time, kode promo, hingga konfirmasi dan riwayat pesanan.',
      role: 'Front-End Developer & UI Designer',
      timeline: '2025',
      scope: 'Web E-Commerce Furnitur · Katalog hingga Checkout',
      toolsText: 'React, Vite, React Router, CSS Custom Properties, Local Persistence & Express API',
      coverImage: '/projects/woodcraft/thumbnail.webp',
      links: {},
      background:
        'Proyek toko furnitur ini berawal sebagai eksplorasi landing page React yang semula belum selesai pada sisi tata letak dan belum memiliki alur transaksi utuh. Tujuannya adalah merapikan seluruh antarmuka sekaligus menuntaskan pengalaman belanja sampai tahap checkout dan pelacakan pesanan.',
      approach:
        'Saya menata ulang komposisi hero editorial, tipografi, konsistensi bahasa Inggris di seluruh halaman, serta membangun lapisan penyimpanan hibrida yang otomatis terhubung ke API Express atau fallback ke localStorage. Formulir checkout dirancang rapi dengan dukungan autofill alamat, pilihan pengiriman, kode promo (WOOD10), dan metode pembayaran.',
      flowSteps: [
        {
          title: 'Eksplorasi Hero & Katalog Koleksi',
          detail:
            'Pengunjung disambut tampilan hero furnitur ikonik, marquee koleksi, halaman About Us, serta katalog produk dengan filter kategori material (Stainless-Steel, Polyester, Metal, Accessories).',
        },
        {
          title: 'Detail Produk & Pilihan Varian',
          detail:
            'Setiap halaman produk menampilkan galeri multi-sudut, pemilihan varian warna, pengaturan jumlah unit, dan tombol Add to Cart maupun Buy Now yang langsung memperbarui indikator keranjang di navbar.',
        },
        {
          title: 'Keranjang Belanja & Checkout Terstruktur',
          detail:
            'Halaman Shopping Bag dan Checkout mendukung perubahan jumlah item, penyimpanan alamat pengiriman, penerapan kode promo, opsi pengiriman Standard/Express, serta pembayaran Kartu, QRIS, maupun COD.',
        },
        {
          title: 'Konfirmasi & Riwayat Pesanan',
          detail:
            'Setelah transaksi dikonfirmasi, pengguna langsung diarahkan ke halaman status pesanan (Processing, Shipped, Delivered) lengkap dengan ringkasan alamat dan arsip Order History.',
        },
      ],
      learnings: [
        'Menjaga struktur formulir checkout tetap bersih dengan label eksplisit, token autocomplete standar, dan validasi pasca-interaksi membuat proses transaksi panjang terasa jauh lebih ringan.',
        'Membangun store hibrida (API + localStorage fallback) memastikan alur keranjang, checkout, hingga riwayat pesanan tetap berjalan mulus baik dalam mode demonstrasi statis maupun saat backend aktif.',
      ],
      screenGroups: [
        {
          groupTitle: 'Etalase & Katalog',
          layout: 'desktop',
          screens: [
            { src: '/projects/woodcraft/home.webp', title: 'Beranda Hero' },
            { src: '/projects/woodcraft/about.webp', title: 'Tentang Kami' },
            { src: '/projects/woodcraft/collection.webp', title: 'Koleksi Produk' },
          ],
        },
        {
          groupTitle: 'Alur Belanja & Checkout',
          layout: 'desktop',
          screens: [
            { src: '/projects/woodcraft/product-detail.webp', title: 'Detail Produk' },
            { src: '/projects/woodcraft/cart.webp', title: 'Keranjang Belanja' },
            { src: '/projects/woodcraft/checkout.webp', title: 'Checkout & Promo' },
            { src: '/projects/woodcraft/order-detail.webp', title: 'Konfirmasi Pesanan' },
            { src: '/projects/woodcraft/order-history.webp', title: 'Riwayat Pesanan' },
            { src: '/projects/woodcraft/login.webp', title: 'Masuk Akun' },
          ],
        },
      ],
    },
    {
      slug: 'labhub',
      title: 'LabHub',
      tagline: 'Desain web reservasi laboratorium FASILKOM UPN "Veteran" Jawa Timur',
      category: 'ui-ux',
      year: '2026',
      summary:
        'Proyek kolaborasi perancangan antarmuka sistem reservasi laboratorium komputer FASILKOM UPNVJT untuk sisi pengguna (mahasiswa & dosen) serta panel admin operasional lab.',
      role: 'UI/UX Designer (Proyek Kolaborasi)',
      timeline: '2026',
      scope: 'Proyek Kolaborasi · Website Reservasi Lab FASILKOM UPNVJT',
      toolsText: 'Figma, User Flow, Wireframing, UI Design',
      coverImage: '/projects/labhub/thumbnail.webp',
      links: {
        live: 'https://sistem-reservasi-ruangan.freedev.app/',
      },
      background:
        'Proses peminjaman laboratorium komputer di FASILKOM UPN "Veteran" Jawa Timur sebelumnya masih dilakukan secara manual dengan pengecekan langsung ke pengelola lab, sehingga menyulitkan pemantauan ketersediaan ruangan secara real-time dan rawan bentrok jadwal.',
      approach:
        'Proyek ini dikerjakan secara kolaboratif bersama tim, dengan fokus saya pada perancangan desain antarmuka untuk dua peran utama—pengguna (mahasiswa/dosen) dan admin laboratorium. Desain menekankan kejelasan katalog spesifikasi lab, pemilihan tanggal serta 3 sesi waktu harian (07:00–15:30 WIB), pemantauan status persetujuan beserta kode pengambilan kunci, dan panel operasional admin. Hasil implementasi websitenya sudah aktif dan dapat diakses langsung melalui tautan website di halaman ini.',
      flowSteps: [
        {
          title: 'Eksplorasi Katalog & Detail Laboratorium',
          detail:
            'Pengguna dapat melihat daftar 7 lab FASILKOM beserta status ketersediaan (Tersedia, Perbaikan, Non-aktif), kapasitas, luas, lokasi gedung, dan fasilitas sebelum mengajukan peminjaman.',
        },
        {
          title: 'Cek Jadwal & Form Reservasi Berbasis Sesi',
          detail:
            'Pemilihan lab, kalender tanggal, dan 3 slot sesi harian ditampilkan berdampingan bersama input dosen penanggung jawab, keperluan, serta lampiran berkas agar mencegah bentrok jadwal.',
        },
        {
          title: 'Pemantauan Status & Riwayat Reservasi',
          detail:
            'Pengguna melacak perkembangan permohonan (Pending, Disetujui, Ditolak, Selesai), membatalkan pengajuan, serta melihat kode reservasi untuk pengambilan kunci laboratorium.',
        },
        {
          title: 'Panel Admin Persetujuan & Operasional Lab',
          detail:
            'Admin memantau statistik permohonan, menyetujui atau menolak pengajuan, mengarsipkan riwayat reservasi, serta menambah maupun memperbarui status operasional laboratorium.',
        },
      ],
      learnings: [
        'Penggunaan kode warna status yang konsisten (hijau untuk tersedia/disetujui, kuning untuk perbaikan/pending, merah untuk ditolak/non-aktif) mempercepat pemindaian jadwal di sisi pengguna maupun tabel admin.',
        'Pemisahan navigasi antar peran menjaga alur mahasiswa tetap ringan saat mencari jadwal sementara admin tetap fokus pada antrean persetujuan dan pengelolaan ruangan.',
      ],
      screenGroups: [
        {
          groupTitle: 'Antarmuka Pengguna & Publik',
          layout: 'desktop',
          screens: [
            { src: '/projects/labhub/beranda.webp', title: 'Beranda' },
            { src: '/projects/labhub/tentang-kami.webp', title: 'Tentang Kami' },
            { src: '/projects/labhub/informasi-lab.webp', title: 'Informasi Lab' },
            { src: '/projects/labhub/detail-lab.webp', title: 'Detail Laboratorium' },
            { src: '/projects/labhub/jadwal-lab.webp', title: 'Jadwal Lab' },
            { src: '/projects/labhub/register.webp', title: 'Daftar Akun' },
            { src: '/projects/labhub/login.webp', title: 'Masuk' },
            { src: '/projects/labhub/form-reservasi.webp', title: 'Form Reservasi' },
            { src: '/projects/labhub/riwayat-reservasi.webp', title: 'Riwayat Reservasi' },
          ],
        },
        {
          groupTitle: 'Panel Admin Laboratorium',
          layout: 'desktop',
          screens: [
            { src: '/projects/labhub/admin-dashboard.webp', title: 'Dashboard Admin' },
            { src: '/projects/labhub/admin-kelola-permohonan.webp', title: 'Kelola Permohonan' },
            { src: '/projects/labhub/admin-riwayat-permohonan.webp', title: 'Riwayat Permohonan' },
            { src: '/projects/labhub/admin-riwayat-reservasi.webp', title: 'Riwayat Reservasi' },
            { src: '/projects/labhub/admin-manajemen-operasional.webp', title: 'Manajemen Operasional Lab' },
            { src: '/projects/labhub/admin-tambah-lab.webp', title: 'Modal Tambah Lab' },
          ],
        },
      ],
    },
    {
      slug: 'nyampus',
      title: 'Nyampus',
      tagline: 'Aplikasi pesan-antar jajanan UMKM sekitar UPNVJT dengan driver mahasiswa',
      category: 'ui-ux',
      year: '2025',
      summary:
        'Desain aplikasi mobile khusus area UPN "Veteran" Jawa Timur yang menghubungkan mahasiswa dengan jajanan UMKM non-aplikasi besar, dilengkapi fitur daftar UMKM dan driver mahasiswa.',
      role: 'UI/UX Designer',
      timeline: '2025',
      scope: 'Aplikasi Mobile Kampus · Area UPNVJT',
      toolsText: 'Figma, Auto Layout, Prototyping, User Flow',
      coverImage: '/projects/nyampus/thumbnail.webp',
      links: {},
      background:
        'Mahasiswa di sekitar UPN "Veteran" Jawa Timur sering kesulitan mencari dan memesan jajanan UMKM lokal—seperti pentol gerobak atau warung kaki lima—karena sebagian besar belum terdaftar di platform besar seperti GoFood maupun ShopeeFood.',
      approach:
        'Nyampus dirancang sebagai ekosistem hyperlocal khusus sekitar kampus UPNVJT. Selain memudahkan mahasiswa memesan makanan hingga titik gedung kampus, aplikasi ini menyediakan jalur pendaftaran langsung bagi UMKM sekitar serta membuka kesempatan mahasiswa menjadi driver pengantar.',
      flowSteps: [
        {
          title: 'Eksplorasi UMKM sekitar kampus',
          detail:
            'Beranda langsung menampilkan jajanan terdekat di area Rungkut & UPNVJT lengkap dengan kategori cepat, estimasi waktu tiba, dan harga ramah mahasiswa.',
        },
        {
          title: 'Pesan dan antar ke titik gedung',
          detail:
            'Alur checkout dua langkah mendukung pemilihan lokasi gedung kampus (seperti FIK-II), peta dengan Edit Pin, rincian ongkir ringan, serta pembayaran QRIS atau transfer bank.',
        },
        {
          title: 'Pendaftaran UMKM & Driver mahasiswa',
          detail:
            'Dari halaman profil, pengguna dapat langsung mendaftarkan warung/gerobak UMKM baru maupun mendaftar sebagai kurir mahasiswa.',
        },
      ],
      learnings: [
        'Menjaga jarak langkah dari membuka aplikasi hingga memilih menu tetap singkat agar cocok dengan kebiasaan mahasiswa yang serba cepat di jam istirahat.',
        'Memisahkan pengaturan sekunder dari profil utama membuat tombol aksi komunitas (Daftar Driver & Tambahkan UMKM) jauh lebih mudah ditemukan.',
      ],
      screenGroups: [
        {
          groupTitle: '',
          screens: [
            { src: '/projects/nyampus/login.webp', title: 'Login' },
            { src: '/projects/nyampus/beranda.webp', title: 'Beranda' },
            { src: '/projects/nyampus/warung.webp', title: 'Menu UMKM' },
            { src: '/projects/nyampus/checkout.webp', title: 'Checkout' },
            { src: '/projects/nyampus/checkout-peta.webp', title: 'Peta & Bayar' },
            { src: '/projects/nyampus/pesanan.webp', title: 'Pesanan & Lacak' },
            { src: '/projects/nyampus/profil.webp', title: 'Profil · Driver & UMKM' },
          ],
        },
      ],
    },
    {
      slug: 'pemira',
      title: 'PEMIRA',
      tagline: 'Aplikasi E-Voting kampus dengan pemisahan peran Pemilih (User) dan Panitia (Admin)',
      category: 'ui-ux',
      year: '2026',
      summary:
        'Perancangan antarmuka sistem pemilihan raya mahasiswa berbasis dua peran utama: alur pemilih dari eksplorasi kandidat dan verifikasi KTM saat voting hingga hasil suara real-time, serta panel admin untuk pengelolaan pemilihan.',
      role: 'UI/UX Designer',
      timeline: '2026',
      scope: 'Aplikasi Mobile E-Voting Kampus · 2 Role (User & Admin)',
      toolsText: 'Figma, Auto Layout, Prototyping, User Flow',
      coverImage: '/projects/pemira/thumbnail.webp',
      links: {},
      background:
        'Pemilihan raya organisasi mahasiswa (BEM hingga himpunan) memerlukan alur voting yang mudah dipahami oleh seluruh mahasiswa sebagai pemilih, sekaligus alat kontrol yang tertib bagi panitia untuk mengelola daftar pemilih, kandidat, dan rekapitulasi suara.',
      approach:
        'Saya memisahkan struktur antarmuka menjadi dua pengalaman yang jelas: sisi User yang ringkas agar mahasiswa dapat masuk dengan akun UPN, meninjau visi misi kandidat, lalu menyelesaikan verifikasi KTM & wajah tepat saat akan memberikan suara; serta sisi Admin yang memuat dashboard partisipasi, pengelolaan pemilihan, pengumuman, data pemilih, hingga rekapitulasi hasil.',
      flowSteps: [
        {
          title: 'Login akun UPN & eksplorasi kandidat (User)',
          detail:
            'Pemilih masuk menggunakan akun kampus ke beranda status pemilihan, memilih kategori pemilihan aktif, lalu meninjau daftar pasangan calon beserta visi & misinya.',
        },
        {
          title: 'Verifikasi KTM saat voting & hasil real-time (User)',
          detail:
            'Saat akan memberikan suara, pengguna diminta mengunggah foto KTM dan foto wajah memegang KTM sebagai validasi hak suara, kemudian dapat memantau perolehan suara secara langsung di tab Hasil.',
        },
        {
          title: 'Kontrol pemilihan & rekapitulasi (Admin)',
          detail:
            'Panitia memantau total pemilih dan suara masuk di dashboard, mengelola periode pemilihan & kandidat, mengirim pengumuman terjadwal, memverifikasi daftar pemilih, serta meninjau rekapitulasi hasil.',
        },
      ],
      learnings: [
        'Memisahkan navigasi dan hierarki informasi antara User dan Admin menjaga tampilan pemilih tetap ringan sementara panitia tetap punya kontrol lengkap.',
        'Menempatkan verifikasi KTM tepat sebelum konfirmasi suara membuat mahasiswa tetap leluasa mengeksplorasi visi misi kandidat terlebih dahulu tanpa terhambat di awal.',
      ],
      screenGroups: [
        {
          groupTitle: 'Alur Pemilih (User)',
          framed: true,
          screens: [
            { src: '/projects/pemira/user-01-login.webp', title: 'Login Akun UPN' },
            { src: '/projects/pemira/user-02-beranda.webp', title: 'Beranda Pemilih' },
            { src: '/projects/pemira/user-03-pemilihan.webp', title: 'Daftar Pemilihan' },
            { src: '/projects/pemira/user-04-kandidat.webp', title: 'Daftar Kandidat' },
            { src: '/projects/pemira/user-05-visi-misi.webp', title: 'Visi & Misi Kandidat' },
            { src: '/projects/pemira/user-06-verifikasi-ktm.webp', title: 'Verifikasi KTM (Saat Vote)' },
            { src: '/projects/pemira/user-07-daftar-hasil.webp', title: 'Daftar Hasil Voting' },
            { src: '/projects/pemira/user-08-detail-hasil.webp', title: 'Hasil Perolehan Suara' },
            { src: '/projects/pemira/user-09-notifikasi.webp', title: 'Notifikasi' },
            { src: '/projects/pemira/user-10-profil.webp', title: 'Profil Mahasiswa' },
          ],
        },
        {
          groupTitle: 'Panel Panitia (Admin)',
          framed: true,
          screens: [
            { src: '/projects/pemira/admin-01-dashboard.webp', title: 'Dashboard Admin' },
            { src: '/projects/pemira/admin-02-pemilihan.webp', title: 'Kelola Pemilihan' },
            { src: '/projects/pemira/admin-03-detail-pemilihan.webp', title: 'Detail Pemilihan' },
            { src: '/projects/pemira/admin-04-kandidat.webp', title: 'Kelola Kandidat' },
            { src: '/projects/pemira/admin-05-pengumuman.webp', title: 'Pengumuman' },
            { src: '/projects/pemira/admin-06-kirim-notifikasi.webp', title: 'Kirim Notifikasi' },
            { src: '/projects/pemira/admin-07-pemilih.webp', title: 'Kelola Pemilih' },
            { src: '/projects/pemira/admin-08-detail-pemilih.webp', title: 'Status & Daftar Pemilih' },
            { src: '/projects/pemira/admin-09-detail-hasil.webp', title: 'Detail Perolehan Suara' },
            { src: '/projects/pemira/admin-10-akun.webp', title: 'Akun & Manajemen Admin' },
          ],
        },
      ],
    },
    {
      slug: 'lynet',
      title: 'Lynet',
      tagline: 'Aplikasi mobile belajar pemrograman interaktif dengan sistem misi, level, dan papan peringkat',
      category: 'ui-ux',
      year: '2025',
      summary:
        'Desain aplikasi belajar koding berbasis mobile untuk pemula (HTML, JavaScript, Python) dengan latihan kode interaktif, kurikulum bertahap per level, misi harian, dan pelacakan progres.',
      role: 'UI/UX Designer',
      timeline: '2025',
      scope: 'Aplikasi Mobile Edukasi Pemrograman',
      toolsText: 'Figma, Auto Layout, Prototyping, Design System',
      coverImage: '/projects/lynet/thumbnail.webp',
      links: {},
      background:
        'Banyak pemula merasa belajar pemrograman terasa berat karena materi terlalu teoritis dan hanya bisa dicoba lewat perangkat desktop, sehingga minat belajar sering terhenti di tengah jalan.',
      approach:
        'Lynet dirancang agar siapa saja bisa belajar dasar HTML, JavaScript, hingga Python langsung dari ponsel melalui sesi latihan singkat berdurasi beberapa menit, dipadukan dengan elemen gamifikasi untuk menjaga konsistensi belajar harian.',
      flowSteps: [
        {
          title: 'Kurikulum terarah per level',
          detail:
            'Materi dibagi menjadi level bertahap mulai dari dasar HTML hingga membangun halaman web, lengkap dengan estimasi durasi tiap sesi.',
        },
        {
          title: 'Latihan kode & umpan balik instan',
          detail:
            'Pengguna menjawab kuis pemrograman langsung dengan pratinjau struktur kode, indikator energi, serta penjelasan saat jawaban belum tepat.',
        },
        {
          title: 'Misi harian, streak & peringkat',
          detail:
            'Misi harian dan mingguan, pelacakan hari beruntun, papan peringkat, serta rincian progres bahasa pemrograman mendorong kebiasaan belajar rutin.',
        },
      ],
      learnings: [
        'Memecah materi koding menjadi latihan singkat 2 menit menurunkan hambatan pengguna untuk memulai sesi belajar.',
        'Antarmuka gelap dengan aksen biru membantu blok kode dan status progres tetap nyaman dibaca saat belajar di ponsel.',
      ],
      screenGroups: [
        {
          groupTitle: 'Onboarding & Beranda',
          screens: [
            { src: '/projects/lynet/01-welcome.webp', title: 'Selamat Datang' },
            { src: '/projects/lynet/02-onboarding.webp', title: 'Pengenalan Koding' },
            { src: '/projects/lynet/03-login.webp', title: 'Masuk Akun' },
            { src: '/projects/lynet/04-target-belajar.webp', title: 'Target Belajar' },
            { src: '/projects/lynet/05-beranda.webp', title: 'Beranda Kursus' },
          ],
        },
        {
          groupTitle: 'Kurikulum & Latihan Kode',
          screens: [
            { src: '/projects/lynet/06-roadmap.webp', title: 'Peta Belajar' },
            { src: '/projects/lynet/07-latihan-kode.webp', title: 'Latihan Kode' },
            { src: '/projects/lynet/08-jawaban-benar.webp', title: 'Umpan Balik Benar' },
            { src: '/projects/lynet/09-penjelasan.webp', title: 'Penjelasan Materi' },
            { src: '/projects/lynet/10-selesai-latihan.webp', title: 'Selesai Latihan' },
          ],
        },
        {
          groupTitle: 'Gamifikasi, Peringkat & Profil',
          screens: [
            { src: '/projects/lynet/11-streak.webp', title: 'Streak Belajar' },
            { src: '/projects/lynet/12-misi.webp', title: 'Misi Harian & Mingguan' },
            { src: '/projects/lynet/13-leaderboard.webp', title: 'Papan Peringkat' },
            { src: '/projects/lynet/14-pencapaian.webp', title: 'Pencapaian (Badges)' },
            { src: '/projects/lynet/15-profil.webp', title: 'Profil & Progres Skill' },
          ],
        },
      ],
    },
    {
      slug: 'cheertify',
      title: 'Cheertify',
      tagline: 'Aplikasi kesehatan mental interaktif untuk cek mood, jurnal harian, dan konsultasi',
      category: 'ui-ux',
      year: '2024',
      summary:
        'Desain aplikasi mobile kesehatan mental yang membantu pengguna mengenali kondisi emosi lewat cek mood interaktif, catatan harian (Happy Note), pelacak mood mingguan, dan sesi konsultasi.',
      role: 'UI/UX Designer',
      timeline: '2024',
      scope: 'Aplikasi Mobile Kesehatan Mental',
      toolsText: 'Figma, Auto Layout, Prototyping, Illustration Integration',
      coverImage: '/projects/chertify/thumbnail.webp',
      links: {},
      background:
        'Banyak orang kesulitan mengenali pola emosi mereka sehari-hari atau merasa canggung saat ingin mulai mencatat keluh kesah dan mencari dukungan psikologis.',
      approach:
        'Cheertify dirancang dengan pendekatan visual yang hangat melalui karakter maskot ekspresif dan warna cerah yang menenangkan, menggabungkan cek suasana hati interaktif, ruang menulis bebas (Catatanku), grafik pelacak mingguan, hingga alur konsultasi dokter.',
      flowSteps: [
        {
          title: 'Cek mood interaktif bersama maskot',
          detail:
            'Pengguna menjawab pertanyaan singkat menggunakan slider skala perasaan yang memicu ekspresi maskot serta saran refleksi yang sesuai.',
        },
        {
          title: 'Jurnal keseharian & pelacak mood',
          detail:
            'Beranda menampilkan ringkasan proporsi emosi harian, akses ke Catatanku untuk menulis keluh kesah, serta grafik Mood Tracker mingguan di profil.',
        },
        {
          title: 'Penjadwalan & chat konsultasi',
          detail:
            'Pengguna dapat melihat jadwal dokter yang tersedia, memilih jam sesi, dan berkonsultasi langsung lewat chat maupun panggilan video.',
        },
      ],
      learnings: [
        'Penggunaan ilustrasi maskot yang merespons input perasaan membuat proses refleksi diri terasa lebih ramah dan tidak kaku.',
        'Menyatukan ringkasan mood harian dengan pintasan jurnal serta konsultasi di halaman beranda membantu pengguna menemukan bantuan sesuai kondisi emosinya.',
      ],
      screenGroups: [
        {
          groupTitle: 'Beranda, Cek Mood & Jurnal',
          screens: [
            { src: '/projects/chertify/01-welcome.webp', title: 'Selamat Datang' },
            { src: '/projects/chertify/02-beranda.webp', title: 'Beranda & Ringkasan' },
            { src: '/projects/chertify/03-mood-check.webp', title: 'Cek Suasana Hati' },
            { src: '/projects/chertify/04-refleksi.webp', title: 'Refleksi Maskot' },
            { src: '/projects/chertify/05-hasil-mood.webp', title: 'Hasil Suasana Hati' },
            { src: '/projects/chertify/06-catatanku.webp', title: 'Catatanku' },
          ],
        },
        {
          groupTitle: 'Detail Catatan, Konsultasi & Profil',
          screens: [
            { src: '/projects/chertify/07-detail-catatan.webp', title: 'Detail Catatan' },
            { src: '/projects/chertify/08-buat-catatan.webp', title: 'Buat Catatan Cepat' },
            { src: '/projects/chertify/09-jadwal-konsultasi.webp', title: 'Jadwal Konsultasi' },
            { src: '/projects/chertify/10-chat-dokter.webp', title: 'Chat Konsultasi' },
            { src: '/projects/chertify/11-profil.webp', title: 'Profil & Mood Tracker' },
            { src: '/projects/chertify/12-lencana.webp', title: 'Lencana Pencapaian' },
          ],
        },
      ],
    },
  ],

  experiences: [
    {
      id: 'inosoft',
      role: 'Full-Stack Developer & Business Analyst — Portal ISMS',
      company: 'PT Inosoft Trans Sistem',
      companyMark: 'IT',
      period: 'Agu – Des 2026',
      type: 'Magang',
      location: 'ISO/IEC 27001:2022',
      bullets: [
        'Membangun aplikasi web Portal ISMS berbasis standar ISO/IEC 27001:2022 sebagai Full-Stack Developer.',
        'Berperan sebagai Business Analyst dalam menganalisis kebutuhan aplikasi, pemetaan alur pengguna lintas peran, serta alur persetujuan dokumen.',
      ],
    },
    {
      id: 'laingroup',
      role: 'UI/UX Designer',
      company: 'PT Lain Group Digital',
      companyMark: 'LG',
      period: 'Sep – Des 2023',
      type: 'Magang',
      location: 'Web & Brand',
      bullets: [
        'Mendesain website proyek klien internasional & website brand menggunakan Figma.',
        'Menyusun wireframe, komponen responsif, dan prototipe animasi.',
        'Mengembangkan profil Dribbble perusahaan melalui publikasi eksplorasi desain UI/UX.',
      ],
      links: [
        {
          label: 'dribbble.com/lain-uiux',
          href: 'https://dribbble.com/lain-uiux',
        },
      ],
    },
    {
      id: 'firasat',
      role: 'Animator 2D · Konten Kreator · Desainer',
      company: 'Firasat Studio',
      companyMark: 'FS',
      period: 'Apr – Jul 2023',
      type: 'Magang',
      location: 'Visual & Motion',
      bullets: [
        'Mendesain poster & materi media sosial (Photoshop, Illustrator, CorelDRAW).',
        'Membuat animasi 2D & video editing untuk YouTube "Serial Rena Nene" dan "GoDuploTv".',
      ],
      links: [
        {
          label: 'YouTube · GoDuplo TV',
          href: 'https://www.youtube.com/@GoDuploTV',
        },
        {
          label: 'YouTube · Serial Rena Nene',
          href: 'https://www.youtube.com/@serialrenanene',
        },
      ],
    },
  ],
}
