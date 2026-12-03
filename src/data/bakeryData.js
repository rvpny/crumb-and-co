export const HERO_PILLS = [
  {
    id: 'croissant',
    label: 'Croissant Mentega',
    offset: 'lg:mt-0',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'sourdough',
    label: 'Country Sourdough',
    offset: 'lg:mt-10',
    image:
      'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'cinnamon',
    label: 'Cardamom Knot',
    offset: 'lg:mt-2',
    image:
      'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'berry',
    label: 'Seasonal Danish',
    offset: 'lg:mt-12',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
  },
];

export const OVEN_SCHEDULE = [
  {
    id: '0700',
    time: '07:00',
    period: 'Pagi Pertama',
    title: 'Laminated Viennoiserie',
    temp: '215°C Deck Oven',
    items: [
      'French Cultured Butter Croissant',
      'Pain au Chocolat 70% Valrhona',
      'Kouign-Amann Gula Karamel',
    ],
    desc: 'Adonan dilipat 27 lapis dengan mentega Normandia selama 3 hari dingin sebelum dipanggang pagi buta.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '1000',
    time: '10:00',
    period: 'Mid-Morning',
    title: 'Wild Levain Sourdough',
    temp: '245°C Stone Hearth',
    items: [
      'Country Levain 850g',
      'Roasted Garlic & Rosemary Loaf',
      'Dark Rye & Sunflower Seed',
    ],
    desc: 'Fermentasi ragi alami 36 jam untuk kulit renyah berkaramel, rongga udara lembut, dan rasa asam seimbang.',
    image:
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '1400',
    time: '14:00',
    period: 'Sore Hangat',
    title: 'Brioche & Focaccia',
    temp: '205°C Convection',
    items: [
      'Sea Salt & Cherry Tomato Focaccia',
      'Truffle Brioche Loaf',
      'Olive & Thyme Fougasse',
    ],
    desc: 'Roti lembut kaya minyak zaitun extra virgin dan telur kampung, sempurna untuk teman makan sore atau sandwich.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '1630',
    time: '16:30',
    period: 'Batch Penutup',
    title: 'Sweet Buns & Tarts',
    temp: '190°C Pastry Oven',
    items: [
      'Pistachio Praline Escargot',
      'Strawberry Mascarpone Tartlet',
      'Brown Butter Madeleine',
    ],
    desc: 'Sajian manis sore hari menggunakan buah beri segar, krim mascarpone ringan, dan kacang pistachio panggang.',
    image:
      'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=80',
  },
];

export const PASTRY_CHOICES = [
  {
    id: 'p1',
    name: 'Cultured Butter Croissant',
    desc: '27 lapis renyah dengan mentega Normandia.',
    price: 34000,
    tag: 'Flaky Classic',
    color: 'bg-[#F4E9D7]',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p2',
    name: 'Pain au Chocolat',
    desc: 'Isian dua batang cokelat hitam 70%.',
    price: 38000,
    tag: '70% Dark Choc',
    color: 'bg-[#EADBCB]',
    image:
      'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p3',
    name: 'Pistachio Escargot',
    desc: 'Pastry gulung isi krim praline pistachio.',
    price: 44000,
    tag: 'Nutty Crème',
    color: 'bg-[#E3ECD9]',
    image:
      'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p4',
    name: 'Berry Almond Danish',
    desc: 'Krim almond lembut dengan beri segar.',
    price: 42000,
    tag: 'Fresh Berry',
    color: 'bg-[#F5DFDD]',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p5',
    name: 'Kouign-Amann',
    desc: 'Lapisan mentega & gula karamel krispi.',
    price: 36000,
    tag: 'Caramelized',
    color: 'bg-[#F4E9D7]',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p6',
    name: 'Matcha White Cruffin',
    desc: 'Krim matcha Uji dengan cokelat putih.',
    price: 45000,
    tag: 'Uji Matcha',
    color: 'bg-[#E3ECD9]',
    image:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80',
  },
];

export const BAKERY_FAQS = [
  {
    q: 'Bagaimana cara menyimpan sourdough & croissant agar tetap renyah?',
    a: 'Simpan sourdough utuh di suhu ruang dalam kantong kertas maksimal 2 hari, atau iris lalu bekukan hingga 1 bulan. Untuk croissant, panaskan di oven/air fryer 170°C selama 3–4 menit sebelum disantap.',
  },
  {
    q: 'Apakah adonan menggunakan ragi instan atau pengawet?',
    a: 'Tidak. Semua roti sourdough kami memakai ragi liar alami (wild levain) yang difermentasi dingin selama 36 jam, tanpa bahan pengawet maupun pelembut buatan.',
  },
  {
    q: 'Kapan waktu terbaik datang agar pilihan pastry masih lengkap?',
    a: 'Batch viennoiserie pagi keluar pukul 07:00 WIB dan country sourdough pukul 10:00 WIB. Untuk akhir pekan, kami sarankan datang sebelum pukul 11:00 WIB.',
  },
  {
    q: 'Apakah bisa pesan Custom Box atau hampers dalam jumlah banyak?',
    a: 'Bisa. Untuk pemesanan di atas 5 kotak atau hampers acara, silakan lakukan pre-order minimal H-1 agar kami bisa menyiapkan batch panggang khusus.',
  },
];
