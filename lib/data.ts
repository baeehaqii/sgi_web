export type Pillar = {
  slug: string;
  label: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  brands: { name: string; note: string }[];
  image: string;
  accent: string;
};

export const COMPANY = {
  name: "Sapphire Graha Investama",
  short: "SGI",
  tagline: "Delivering More Virtue across Indonesia",
  description:
    "PT Sapphire Graha Investama adalah perusahaan induk yang menaungi sebuah ekosistem bisnis multi-sektor — properti, hospitality, kecantikan, dan manufaktur — dengan satu komitmen: menghadirkan nilai lebih bagi keluarga Indonesia.",
  founded: 2006,
  headquarters: "Purwokerto, Jawa Tengah",
  email: "halo@sgi.co.id",
  phone: "+62 281 000 0000",
  address: "Jl. Jenderal Sudirman, Purwokerto, Jawa Tengah, Indonesia",
};

export const STATS = [
  { value: "19+", label: "Tahun perjalanan" },
  { value: "4", label: "Pilar bisnis" },
  { value: "20+", label: "Brand & cabang" },
  { value: "9", label: "Kota beroperasi" },
];

export const PILLARS: Pillar[] = [
  {
    slug: "property",
    label: "01 — Property",
    title: "Sapphire Grup",
    tagline: "Hunian modern, lokasi strategis, investasi yang tumbuh.",
    description:
      "Pilar utama SGI yang mengembangkan kawasan hunian premium dan ramah keluarga di Jawa Tengah dan Jawa Barat. Lebih dari 20 proyek selesai sejak 2006.",
    highlights: [
      "Beroperasi di Purwokerto, Bumiayu, Purbalingga, Banjarnegara, Tegal, Indramayu, Cirebon",
      "Indonesia Most Trusted Award 2024",
      "Lima sub-brand untuk berbagai segmen pasar",
    ],
    brands: [
      { name: "Sapphire Graha", note: "Hunian modern bernilai investasi" },
      { name: "Sapphire Griya", note: "Perumahan keluarga terjangkau" },
      { name: "Sapphire Griya Modern", note: "Modern minimalist series" },
      { name: "Samara Graha", note: "Segmen premium" },
      { name: "Samara Griya", note: "Segmen menengah" },
    ],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    accent: "#0f766e",
  },
  {
    slug: "fnb",
    label: "02 — Hospitality",
    title: "Taman Langit",
    tagline: "Cita rasa dan pemandangan terbaik di Purwokerto.",
    description:
      "Sebuah destinasi kuliner di ketinggian Purwokerto yang menyatukan pengalaman bersantap, panorama, dan keramahan khas Jawa Tengah dalam satu tempat.",
    highlights: [
      "Lokasi ikonik dengan view kota Purwokerto",
      "Menu lokal dan internasional",
      "Venue untuk gathering, family time, dan corporate event",
    ],
    brands: [{ name: "Taman Langit Purwokerto", note: "Restoran & view dining" }],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    accent: "#c9a96e",
  },
  {
    slug: "beauty",
    label: "03 — Beauty Care",
    title: "Yuskin Clinic",
    tagline: "Klinik kecantikan terpercaya untuk kulit yang sehat dan bercahaya.",
    description:
      "Yuskin menghadirkan layanan dermatologi estetik yang aman, terjangkau, dan berbasis ilmu pengetahuan. Dipimpin oleh dokter berpengalaman dengan teknologi terkini.",
    highlights: [
      "Empat cabang utama di Jawa Tengah",
      "Dokter berlisensi dan tenaga medis bersertifikat",
      "Teknologi laser dan skincare modern",
    ],
    brands: [
      { name: "Yuskin Purwokerto", note: "Cabang utama" },
      { name: "Yuskin Slawi", note: "Cabang Slawi" },
      { name: "Yuskin Pemalang", note: "Cabang Pemalang" },
      { name: "Yuskin Purbalingga", note: "Cabang Purbalingga" },
    ],
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
    accent: "#0369a1",
  },
  {
    slug: "manufacturing",
    label: "04 — Manufacturing",
    title: "Berdikari",
    tagline: "Pabrik beton dan kayu untuk infrastruktur Indonesia.",
    description:
      "Unit manufaktur SGI yang memproduksi beton pracetak dan produk kayu berkualitas — menjadi tulang punggung pembangunan kawasan grup dan mitra konstruksi nasional.",
    highlights: [
      "Beton pracetak untuk perumahan dan infrastruktur",
      "Produk kayu konstruksi & furnishing",
      "Standar mutu industri & ramah lingkungan",
    ],
    brands: [
      { name: "Berdikari Concrete", note: "Beton pracetak & ready mix" },
      { name: "Berdikari Wood", note: "Kayu konstruksi & furnishing" },
    ],
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=80",
    accent: "#1c3340",
  },
];

export const TIMELINE = [
  { year: "2006", title: "Sapphire Grup berdiri", body: "Cikal bakal SGI lahir di Purwokerto." },
  { year: "2007", title: "Sapphire Regency KS Tubun", body: "Proyek perumahan perdana selesai." },
  { year: "2012", title: "Ekspansi regional", body: "Memasuki Tegal, Indramayu, dan Cirebon." },
  { year: "2018", title: "Diversifikasi pertama", body: "Berdikari memperkuat rantai nilai konstruksi." },
  { year: "2020", title: "Yuskin Clinic dibuka", body: "Memasuki industri beauty & wellness." },
  { year: "2022", title: "Taman Langit Purwokerto", body: "Pilar hospitality lahir." },
  { year: "2024", title: "Indonesia Most Trusted Award", body: "Pengakuan nasional untuk konsistensi grup." },
  { year: "2025", title: "Milad ke-19 Sapphire Grup", body: "Babak baru sebagai SGI Holding." },
];

export const VALUES = [
  {
    title: "Delivering More Virtue",
    body: "Setiap produk dan layanan dirancang untuk memberi manfaat lebih dari yang diharapkan.",
  },
  {
    title: "Long-term Stewardship",
    body: "Kami membangun untuk generasi, bukan hanya untuk transaksi hari ini.",
  },
  {
    title: "Disciplined Diversification",
    body: "Setiap pilar bisnis dipilih dengan hati-hati untuk saling menguatkan ekosistem grup.",
  },
  {
    title: "Local Roots, National Reach",
    body: "Berakar di Jawa Tengah, melayani Indonesia dengan standar nasional.",
  },
];
