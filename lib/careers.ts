export type JobType = "Full-time" | "Part-time" | "Contract";
export type JobLevel = "Junior" | "Mid" | "Senior" | "Lead";

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  level: JobLevel;
  salary?: string;
  postedAt: string;
  deadline: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const CAREERS: Career[] = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Teknologi",
    location: "Jakarta Selatan",
    type: "Full-time",
    level: "Mid",
    salary: "Rp 12.000.000 – 18.000.000",
    postedAt: "2026-04-20",
    deadline: "2026-05-30",
    description:
      "Kami mencari Full Stack Developer berpengalaman untuk bergabung dengan tim teknologi SGI. Anda akan bertanggung jawab membangun dan memelihara platform digital lintas sektor bisnis kami — mulai dari properti, hospitality, hingga manufaktur.",
    responsibilities: [
      "Mengembangkan fitur baru pada platform web internal dan eksternal menggunakan React/Next.js dan Node.js",
      "Merancang dan mengimplementasikan RESTful API serta integrasi sistem pihak ketiga",
      "Berkolaborasi dengan tim produk dan desain untuk memastikan pengalaman pengguna yang optimal",
      "Melakukan code review dan menjaga standar kualitas kode",
      "Mendokumentasikan arsitektur teknis dan API",
      "Memantau performa aplikasi dan melakukan optimasi secara berkala",
    ],
    requirements: [
      "Minimal 3 tahun pengalaman sebagai Full Stack Developer",
      "Menguasai React/Next.js, TypeScript, dan Node.js",
      "Familiar dengan PostgreSQL, Redis, dan arsitektur microservices",
      "Pengalaman dengan cloud platform (AWS/GCP/Azure)",
      "Mampu bekerja dalam tim agile dan memahami prinsip CI/CD",
      "Memiliki kemampuan komunikasi yang baik dalam Bahasa Indonesia dan Inggris",
    ],
    benefits: [
      "Asuransi kesehatan BPJS + swasta (untuk karyawan & keluarga)",
      "Tunjangan pengembangan profesional & sertifikasi",
      "Flexible working arrangement (hybrid)",
      "Laptop & perangkat kerja disediakan perusahaan",
      "Akses program Employee Wellness SGI",
      "Bonus kinerja tahunan",
    ],
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    department: "Keuangan",
    location: "Jakarta Pusat",
    type: "Full-time",
    level: "Mid",
    salary: "Rp 10.000.000 – 15.000.000",
    postedAt: "2026-04-25",
    deadline: "2026-06-01",
    description:
      "PT Sapphire Graha Investama membuka kesempatan bagi Financial Analyst untuk mendukung tim keuangan korporat dalam analisis investasi, perencanaan anggaran, dan pelaporan keuangan lintas anak perusahaan.",
    responsibilities: [
      "Menyusun laporan keuangan konsolidasi bulanan dan tahunan",
      "Melakukan analisis varians antara anggaran dan realisasi",
      "Mendukung proses perencanaan strategis dan evaluasi investasi baru",
      "Mempersiapkan presentasi keuangan untuk manajemen senior",
      "Memonitor arus kas dan likuiditas perusahaan",
      "Berkoordinasi dengan auditor eksternal dan internal",
    ],
    requirements: [
      "Sarjana Akuntansi, Keuangan, atau bidang terkait (S1 minimum)",
      "Minimal 2 tahun pengalaman di bidang keuangan korporat atau kantor akuntan publik",
      "Menguasai Excel tingkat lanjut dan familiar dengan SAP atau sistem ERP serupa",
      "Memahami PSAK dan standar pelaporan keuangan internasional",
      "Memiliki sertifikasi CPA/CFA menjadi nilai tambah",
      "Teliti, analitis, dan mampu bekerja di bawah tekanan",
    ],
    benefits: [
      "Asuransi kesehatan BPJS + swasta",
      "Dukungan sertifikasi profesional (CPA, CFA)",
      "Tunjangan transportasi dan makan",
      "Lingkungan kerja profesional dan kolaboratif",
      "Kesempatan rotasi lintas anak perusahaan",
      "Bonus kinerja tahunan",
    ],
  },
  {
    id: "property-sales-manager",
    title: "Property Sales Manager",
    department: "Properti",
    location: "Surabaya",
    type: "Full-time",
    level: "Senior",
    salary: "Rp 15.000.000 – 25.000.000 + Komisi",
    postedAt: "2026-04-18",
    deadline: "2026-05-25",
    description:
      "Sapphire Grup, divisi properti SGI, membutuhkan Property Sales Manager berpengalaman untuk memimpin tim penjualan proyek residensial dan komersial di wilayah Jawa Timur. Anda akan memainkan peran kunci dalam mencapai target penjualan dan memperluas jaringan klien.",
    responsibilities: [
      "Memimpin dan membimbing tim sales properti (5–10 orang)",
      "Menetapkan dan mencapai target penjualan bulanan serta tahunan",
      "Membangun dan menjaga hubungan dengan agen properti, bank, dan calon pembeli",
      "Mengembangkan strategi penjualan dan rencana pemasaran proyek",
      "Melakukan riset pasar dan analisis kompetitor secara rutin",
      "Menyusun laporan penjualan dan presentasi kepada manajemen",
    ],
    requirements: [
      "Minimal 5 tahun pengalaman di bidang penjualan properti",
      "Terbukti berhasil memimpin tim dan mencapai target",
      "Memiliki jaringan luas di industri properti Jawa Timur",
      "Memahami proses KPR, legalitas properti, dan perizinan",
      "Kemampuan negosiasi dan komunikasi yang sangat baik",
      "Memiliki SIM A dan bersedia melakukan perjalanan dinas",
    ],
    benefits: [
      "Gaji pokok kompetitif + skema komisi menarik",
      "Asuransi kesehatan komprehensif",
      "Tunjangan kendaraan operasional",
      "Pelatihan dan pengembangan kepemimpinan",
      "Kesempatan berkembang menjadi Regional Director",
      "Insentif performa tahunan",
    ],
  },
  {
    id: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    department: "Pemasaran",
    location: "Jakarta Selatan",
    type: "Full-time",
    level: "Mid",
    salary: "Rp 8.000.000 – 13.000.000",
    postedAt: "2026-04-28",
    deadline: "2026-06-05",
    description:
      "Kami mencari Digital Marketing Specialist yang kreatif dan berbasis data untuk mengembangkan presence digital SGI dan seluruh anak perusahaannya. Anda akan mengelola kampanye digital end-to-end dan membantu membangun brand awareness yang kuat.",
    responsibilities: [
      "Merancang dan mengeksekusi kampanye digital di Google Ads, Meta Ads, dan TikTok",
      "Mengelola konten media sosial dan kalender editorial lintas brand SGI",
      "Menganalisis performa kampanye dan menyajikan laporan berbasis data",
      "Berkoordinasi dengan tim kreatif untuk produksi konten",
      "Mengelola SEO/SEM dan meningkatkan organic traffic website",
      "Mengidentifikasi tren digital dan peluang pertumbuhan baru",
    ],
    requirements: [
      "Minimal 2 tahun pengalaman di bidang digital marketing",
      "Menguasai Google Analytics, Meta Business Suite, dan tools pemasaran digital",
      "Pengalaman mengelola iklan berbayar dengan budget signifikan",
      "Kemampuan copywriting dalam Bahasa Indonesia dan Inggris",
      "Memiliki sertifikasi Google Ads atau Meta Blueprint menjadi nilai tambah",
      "Kreatif, data-driven, dan mampu multitasking",
    ],
    benefits: [
      "Asuransi kesehatan BPJS + swasta",
      "Budget eksperimen digital marketing",
      "Akses platform tools premium (Canva Pro, SEMrush, dll.)",
      "Fleksibilitas kerja hybrid",
      "Pelatihan dan konferensi industri",
      "Lingkungan kerja dinamis dan inovatif",
    ],
  },
  {
    id: "hospitality-operations-manager",
    title: "Hospitality Operations Manager",
    department: "Operasional",
    location: "Bali",
    type: "Full-time",
    level: "Senior",
    salary: "Rp 18.000.000 – 28.000.000",
    postedAt: "2026-04-15",
    deadline: "2026-05-20",
    description:
      "Taman Langit, divisi hospitality SGI, membuka posisi Operations Manager untuk mengawasi operasional harian properti resort dan vila kami di Bali. Anda akan memastikan standar layanan premium terjaga dan tamu mendapat pengalaman yang luar biasa.",
    responsibilities: [
      "Mengawasi seluruh operasional harian resort meliputi F&B, housekeeping, dan front office",
      "Memimpin tim operasional (30+ staf) dan memastikan standar layanan premium",
      "Mengelola hubungan dengan vendor, supplier, dan mitra lokal",
      "Mengembangkan dan mengimplementasikan SOP operasional",
      "Memantau kepuasan tamu dan menangani eskalasi keluhan",
      "Mengelola anggaran operasional dan melaporkan kinerja kepada manajemen",
    ],
    requirements: [
      "Minimal 6 tahun pengalaman di industri hospitality, 2 tahun di posisi manajerial",
      "Pengalaman di hotel/resort bintang 4–5 sangat diutamakan",
      "Menguasai Property Management System (PMS) seperti Opera atau serupa",
      "Kemampuan kepemimpinan dan manajemen tim yang kuat",
      "Fasih berbahasa Inggris; kemampuan bahasa lain menjadi nilai tambah",
      "Bersedia berdomisili di Bali",
    ],
    benefits: [
      "Akomodasi staf di area resort",
      "Asuransi kesehatan komprehensif",
      "Tunjangan makan dan transportasi",
      "Pelatihan leadership internasional",
      "Bonus kinerja berbasis kepuasan tamu",
      "Kesempatan naik jabatan ke GM",
    ],
  },
  {
    id: "hr-business-partner",
    title: "HR Business Partner",
    department: "Sumber Daya Manusia",
    location: "Jakarta Pusat",
    type: "Full-time",
    level: "Mid",
    salary: "Rp 11.000.000 – 16.000.000",
    postedAt: "2026-05-01",
    deadline: "2026-06-10",
    description:
      "SGI mencari HR Business Partner yang berpengalaman untuk mendukung pertumbuhan organisasi melalui strategi SDM yang efektif. Anda akan menjadi mitra strategis bagi para pemimpin bisnis di lintas anak perusahaan dalam hal talent management, employee relations, dan pengembangan organisasi.",
    responsibilities: [
      "Menjadi mitra strategis bagi pemimpin bisnis dalam isu-isu SDM",
      "Memimpin proses rekrutmen dan seleksi untuk posisi mid-senior",
      "Mengembangkan dan mengimplementasikan program onboarding dan retensi karyawan",
      "Mengelola hubungan industrial dan memastikan kepatuhan terhadap regulasi ketenagakerjaan",
      "Mendukung proses performance management dan talent review",
      "Menganalisis data SDM dan menyajikan insight kepada manajemen",
    ],
    requirements: [
      "Sarjana Psikologi, Manajemen SDM, atau bidang terkait",
      "Minimal 3 tahun pengalaman sebagai HR Generalist atau HRBP",
      "Memahami UU Ketenagakerjaan Indonesia dan regulasi terkait",
      "Pengalaman menggunakan HRIS (SAP SuccessFactors, Workday, atau serupa)",
      "Kemampuan interpersonal, negosiasi, dan problem-solving yang baik",
      "Berpengalaman di lingkungan perusahaan holding atau multi-entity menjadi nilai tambah",
    ],
    benefits: [
      "Asuransi kesehatan BPJS + swasta",
      "Tunjangan pengembangan profesional (CHRP, SHRM)",
      "Lingkungan kerja inklusif dan supportif",
      "Program Employee Assistance (konseling, wellness)",
      "Fleksibilitas hybrid working",
      "Bonus kinerja tahunan",
    ],
  },
];

export function getCareerById(id: string): Career | undefined {
  return CAREERS.find((c) => c.id === id);
}

export function getRelatedCareers(id: string, count = 3): Career[] {
  return CAREERS.filter((c) => c.id !== id).slice(0, count);
}
