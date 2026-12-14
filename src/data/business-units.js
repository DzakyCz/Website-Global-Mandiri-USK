// Nama dan deskripsi disimpan per bahasa; id kategori/unit dipakai sebagai
// kunci yang stabil agar filter dan katalog tidak bergantung pada teks.
export const businessCategories = [
  { id: 'nilam', name: { id: 'Nilam', en: 'Patchouli' } },
  { id: 'kreatif', name: { id: 'Kreatif & Pemasaran', en: 'Creative & Marketing' } },
  { id: 'layanan', name: { id: 'Layanan & Jasa', en: 'Services' } },
];

export const businessUnits = [
  {
    id: 'perdagangan-minyak-nilam',
    categoryId: 'nilam',
    image: '/Images/bidang/nilam.jpeg',
    name: { id: 'Perdagangan Minyak Nilam', en: 'Patchouli Oil Trading' },
    // Unit ini memakai dialog khusus (globe jalur ekspor), bukan katalog PDF.
    dialog: 'nilam',
  },
  {
    id: 'produk-turunan-nilam',
    categoryId: 'nilam',
    image: '/Images/bidang/produk.png',
    name: { id: 'Produk Turunan Nilam', en: 'Patchouli Derivative Products' },
    catalog: {
      folder: 'produk-nilam',
      pages: 10,
      description: {
        id: 'Menghadirkan rangkaian parfum dan perawatan kulit berbasis minyak nilam dengan kualitas alami yang murni, aman, dan berstandar tinggi untuk menunjang kecantikan dan kepercayaan diri.',
        en: 'A range of patchouli-based perfumes and skincare with pure, safe, high-standard natural quality to support beauty and confidence.',
      },
    },
  },
  {
    id: 'digital-printing',
    categoryId: 'kreatif',
    image: '/Images/bidang/print.png',
    name: { id: 'Digital Printing', en: 'Digital Printing' },
    catalog: {
      folder: 'digital-printing',
      pages: 4,
      description: {
        id: 'Menyediakan layanan percetakan dan finishing produk cetak yang mendukung kebutuhan promosi, publikasi, dan administrasi, dengan hasil yang presisi, menarik, dan profesional.',
        en: 'Printing and finishing services for promotional, publication and administrative needs, delivered with precise, attractive and professional results.',
      },
    },
  },
  {
    id: 'layanan-konsultasi',
    categoryId: 'layanan',
    image: '/Images/bidang/layanan-konsultasi.jpg',
    name: { id: 'Layanan Konsultasi', en: 'Consulting Services' },
    catalog: {
      folder: 'layanan-konsultasi',
      pages: 3,
      description: {
        id: 'Panduan strategis untuk keputusan yang lebih tepat, membantu perusahaan memahami tantangan, mengidentifikasi peluang, dan menentukan langkah yang sesuai kebutuhan organisasi.',
        en: 'Strategic guidance for better decisions, helping companies understand their challenges, identify opportunities and choose the steps that fit the organisation.',
      },
    },
  },
  {
    id: 'event-organizer',
    categoryId: 'layanan',
    image: '/Images/bidang/event-organizer.jpg',
    name: { id: 'Event Organizer', en: 'Event Organiser' },
    catalog: {
      folder: 'event-organizer',
      pages: 3,
      description: {
        id: 'Mewujudkan acara yang terencana, terkoordinasi, dan berkesan, mulai dari perencanaan konsep dan program, koordinasi lokasi dan perlengkapan, hingga pengelolaan peserta dan pelaksanaan kegiatan.',
        en: 'Events that are well planned, well coordinated and memorable — from concept and programme planning through venue and equipment coordination to participant management and delivery on the day.',
      },
    },
  },
  {
    id: 'distribusi-internet-fwa',
    categoryId: 'layanan',
    image: '/Images/bidang/distribusi-internet-fwa.jpg',
    name: { id: 'Distribusi Internet FWA', en: 'FWA Internet Distribution' },
    catalog: {
      folder: 'distribusi-internet-fwa',
      pages: 3,
      description: {
        id: 'Solusi konektivitas internet nirkabel berbasis Fixed Wireless Access (FWA) yang menghubungkan lokasi pelanggan dengan jaringan penyedia layanan tanpa kabel fisik ke lokasi akhir.',
        en: 'Wireless internet connectivity based on Fixed Wireless Access (FWA), linking customer sites to the provider network without physical cabling to the final location.',
      },
    },
  },
  {
    id: 'convention-hall',
    categoryId: 'layanan',
    image: '/Images/bidang/convention-hall.jpg',
    name: { id: 'Convention Hall', en: 'Convention Hall' },
    catalog: {
      folder: 'convention-hall',
      pages: 4,
      description: {
        id: 'Ruang untuk bertemu, berbagi ide, dan merayakan momen penting, dengan pengaturan ruangan yang disesuaikan mulai dari pertemuan bisnis dan seminar hingga acara seremonial.',
        en: 'A space to meet, share ideas and mark important moments, with room layouts adapted to everything from business meetings and seminars to ceremonial events.',
      },
    },
  },
  {
    id: 'usk-travel',
    categoryId: 'layanan',
    image: '/Images/bidang/usk-travel.jpg',
    name: { id: 'USK Travel', en: 'USK Travel' },
    catalog: {
      folder: 'usk-travel',
      pages: 3,
      description: {
        id: 'Layanan manajemen wisata profesional dan terpercaya yang mengutamakan kenyamanan, keamanan, dan efisiensi perjalanan, dengan pendampingan 24/7 dan perencanaan yang terorganisir.',
        en: 'Professional, dependable travel management that puts comfort, safety and efficiency first, with 24/7 support and well-organised planning.',
      },
    },
  },
  {
    id: 'layanan-industri-usk',
    categoryId: 'layanan',
    image: '/Images/bidang/layanan-industri-usk.jpg',
    name: { id: 'Layanan Industri USK', en: 'USK Industrial Services' },
    catalog: {
      folder: 'layanan-industri-usk',
      pages: 7,
      description: {
        id: 'Penyedia intelijen teknis dan manajemen proyek terpadu, dengan solusi komprehensif untuk evaluasi, eksplorasi, dan eksekusi lapangan yang berpegang pada efisiensi, keselamatan, dan tata kelola berkelanjutan.',
        en: 'Technical intelligence and integrated project management, with end-to-end solutions for evaluation, exploration and field execution grounded in efficiency, safety and sustainable governance.',
      },
    },
  },
];

function pick(value, lang) {
  return value[lang] ?? value.id;
}

export function getBusinessData(lang) {
  const categories = businessCategories.map((category) => ({
    id: category.id,
    name: pick(category.name, lang),
  }));

  const categoryNames = Object.fromEntries(categories.map((category) => [category.id, category.name]));

  const units = businessUnits.map((unit) => ({
    id: unit.id,
    image: unit.image,
    name: pick(unit.name, lang),
    categoryId: unit.categoryId,
    category: categoryNames[unit.categoryId],
    dialog: unit.dialog ?? null,
    catalog: unit.catalog
      ? {
        folder: unit.catalog.folder,
        pages: unit.catalog.pages,
        description: pick(unit.catalog.description, lang),
      }
      : null,
  }));

  return { units, categories };
}
