// =========================================================================
// PENGATURAN LINK & KONTAK RESMI Skzo Store ID (Cukup ubah di bagian ini)
// =========================================================================
export const WHATSAPP_NUMBER = '6285148095221'; // Nomor WhatsApp Business (format 628xxx)
export const WHATSAPP_DISPLAY = '+62 851-4809-5221'; // Format tampilan nomor WA di kartu kontak

export const TIKTOK_URL = 'https://www.tiktok.com/@skzostore.id';
export const TIKTOK_HANDLE = '@skzostore.id';

export const INSTAGRAM_URL = 'https://www.instagram.com/skzostore.id';
export const INSTAGRAM_HANDLE = '@skzostore.id';

export const FACEBOOK_OWNER_URL = 'https://www.facebook.com/skzostore.id';
export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/E7oUk1GbNFh8sF4yfrEKwP';
export const FACEBOOK_GROUP_URL = 'https://facebook.com/groups/LINK_GRUP_FB_ANDA';
// =========================================================================

export const LOGO_PATH = '/assets/aistudio/image_736a58bc_208317be.jpg';
export const NAVBAR_LOGO_PATH = '/assets/aistudio/image_d37186d1_e6f69498.jpg';

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface BuilderPackage {
  id: string;
  name: string;
  subtitle: string;
  isPopular?: boolean;
  cityHall: string;
  duration: string;
  cartCapacity: string;
  vipLevel: string;
  gemsEstimate: string;
  highlights: string[];
  ctaLabel: string;
  waMessage: string;
}

export const BUILDER_PACKAGES: BuilderPackage[] = [
  {
    id: 'ch11',
    name: 'Paket Builder CH 11',
    subtitle: 'Starter Farm',
    cityHall: 'CH Level 11',
    duration: 'Cepat & Praktis',
    cartCapacity: '±10K Gerobak',
    vipLevel: 'VIP 3',
    gemsEstimate: '±3.000 Gems',
    highlights: [
      'City Hall Level 11 siap suplai dasar (spek fleksibel sesuai negosiasi)',
      'Kapasitas gerobak ±10K untuk kirim RSS awal',
      'Sudah mencapai VIP 3 dan ±3.000 Gems',
      '100% dikerjakan manual langsung oleh admin (stok/slot terbatas)',
      'Email Outlook baru bersih + Lilith Pass (bisa unbind ke email Google)',
    ],
    ctaLabel: 'Tanya Harga & Slot CH 11',
    waMessage:
      'Halo Admin Skzo Store ID, saya mau tanya harga, cek stok/slot terbatas, dan negosiasi spek untuk Paket Builder CH 11 (Starter Farm).',
  },
  {
    id: 'ch13',
    name: 'Paket Builder CH 13',
    subtitle: 'Farm Siap Panen',
    isPopular: true,
    cityHall: 'CH Level 13',
    duration: '6–7 Hari',
    cartCapacity: '35K Gerobak',
    vipLevel: 'VIP 3–4',
    gemsEstimate: '±3.000 Gems',
    highlights: [
      'Estimasi pengerjaan 6–7 hari (spek dapat disesuaikan via negosiasi)',
      'Kapasitas gerobak 35K, VIP 3–4, serta ±3.000 Gems',
      'Bonus stok RSS 20–35M Mix langsung di dalam akun',
      '4 Commander Gathering sudah jadi (Level 30 / 25 / 25 / 25)',
      'Email Outlook baru bersih + Lilith Pass (bisa unbind jika pakai Google email)',
    ],
    ctaLabel: 'Order Paket CH 13 via WhatsApp',
    waMessage:
      'Halo Admin Skzo Store ID, saya tertarik order Paket Builder CH 13 (Best Seller) beserta bonus RSS & 4 Commander Gathering. Mohon info harga, stok slot, dan opsi rekber.',
  },
  {
    id: 'ch17',
    name: 'Paket Builder CH 17',
    subtitle: 'Pro Farm',
    cityHall: 'CH Level 17',
    duration: '±14 Hari',
    cartCapacity: '4 Marches Aktif',
    vipLevel: 'Siap Tambang Tinggi',
    gemsEstimate: 'Manual Penuh',
    highlights: [
      'Estimasi pengerjaan ±14 hari hingga CH Level 17 (spek bisa dinegosiasikan)',
      'Terbuka 4 baris pasukan (4 Marches) siap gali tambang level tinggi',
      'Produksi resources harian jauh lebih maksimal untuk kebutuhan perang',
      '100% dikerjakan manual sendiri oleh admin, aman dari risiko ban',
      'Email Outlook baru bersih + Lilith Pass penuh (mendukung unbind ke Google)',
    ],
    ctaLabel: 'Tanya Harga & Slot CH 17',
    waMessage:
      'Halo Admin Skzo Store ID, saya ingin konsultasi harga, ketersediaan slot, dan negosiasi spek untuk Paket Builder CH 17 (Pro Farm 4 Marches).',
  },
];

export interface CredibilityPoint {
  index: string;
  title: string;
  description: string;
}

export const CREDIBILITY_POINTS: CredibilityPoint[] = [
  {
    index: '01',
    title: 'Dipercaya Komunitas Sejak November 2025',
    description:
      'Aktif melayani gubernur Rise of Kingdoms Indonesia secara konsisten dengan komunikasi langsung ke owner.',
  },
  {
    index: '02',
    title: '100% Manual Dikerjakan Admin Sendiri',
    description:
      'Tanpa bot atau script ilegal. Karena dikerjakan langsung oleh admin seorang diri, stok akun dan slot antrean terbatas demi menjaga keamanan.',
  },
  {
    index: '03',
    title: 'Email Outlook Bersih & Opsi Unbind Google',
    description:
      'Setiap akun dibuat menggunakan email Outlook baru via Lilith Pass. Jika Anda ingin menggunakan email Google (Gmail), proses unbind bisa dilakukan.',
  },
  {
    index: '04',
    title: 'Pembayaran Langsung atau Rekber Rekomendasi',
    description:
      'Pemesanan dan pembayaran dapat langsung chat owner, atau menggunakan jasa rekber (rekening bersama) rekomendasi resmi dari owner.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-safety',
    question: 'Apakah akun farm dari Skzo Store ID aman dari risiko ban?',
    answer:
      'Ya, 100% aman. Seluruh proses builder akun farm maupun joki Lohar dikerjakan secara manual langsung oleh admin/owner sendiri tanpa bot, macro, atau script pihak ketiga. Karena dikerjakan sendiri, ketersediaan stok dan slot terbatas setiap minggunya.',
  },
  {
    id: 'faq-lilith',
    question: 'Bagaimana sistem email Outlook, Lilith Pass, dan unbind Google?',
    answer:
      'Akun dibuat menggunakan email Outlook baru yang bersih dan terhubung ke Lilith Pass. Data email beserta akses penuh diserahkan seluruhnya kepada pembeli. Jika Anda memiliki email Google (Gmail) pribadi yang ingin dipakai, Anda juga dapat melakukan proses unbind sesuai panduan saat serah terima.',
  },
  {
    id: 'faq-payment',
    question: 'Bagaimana sistem pemesanan, negosiasi spek, dan pembayarannya?',
    answer:
      'Semua konsultasi harga, cek stok/slot, dan penyesuaian spesifikasi paket dilakukan lewat negosiasi langsung dengan admin via WhatsApp. Untuk pembayaran, Anda bisa transaksi langsung ke owner atau memakai rekber rekomendasi dari owner.',
  },
  {
    id: 'faq-rss',
    question: 'Apakah stok RSS (Food, Wood, Stone, Gold) untuk KvK sudah tersedia?',
    answer:
      'Saat ini layanan suplai logistik dan stok RSS KvK berstatus Coming Soon (segera hadir). Anda tetap dapat menghubungi admin melalui WhatsApp untuk menanyakan perkiraan jadwal ketersediaan stok.',
  },
  {
    id: 'faq-joki',
    question: 'Layanan joki apa saja yang saat ini dibuka?',
    answer:
      'Saat ini yang tersedia adalah Jasa Joki Event Lohar secara manual. Untuk joki Marauder, perawatan harian akun, dan jasa kumpul RSS belum tersedia saat ini. Jika ada kebutuhan jasa lainnya di luar daftar, silakan tanyakan langsung ke admin.',
  },
];
