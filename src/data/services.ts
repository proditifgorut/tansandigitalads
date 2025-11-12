export interface PricingTier {
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  fullDescription: string;
  pricingTiers: PricingTier[];
}

export const services: Service[] = [
  {
    id: "ads-digital-marketing",
    title: "Ads Digital Marketing",
    icon: "📱",
    description: "Tingkatkan brand awareness dan penjualan dengan strategi iklan digital yang efektif",
    fullDescription: "Layanan iklan digital profesional untuk meningkatkan visibilitas brand dan penjualan Anda di platform digital seperti Google Ads, Facebook Ads, Instagram Ads, dan TikTok Ads.",
    pricingTiers: [
      {
        name: "Paket Starter",
        price: 300000,
        features: [
          "Setup kampanye dasar",
          "1 platform (pilihan: Facebook/Instagram/Google)",
          "Budget iklan minimal Rp 500.000",
          "Laporan mingguan",
          "Konsultasi 2x sebulan"
        ]
      },
      {
        name: "Paket Professional",
        price: 750000,
        recommended: true,
        features: [
          "Setup kampanye advanced",
          "2-3 platform digital",
          "Budget iklan minimal Rp 1.500.000",
          "A/B Testing kampanye",
          "Laporan detail mingguan",
          "Konsultasi unlimited",
          "Creative design 5 konten/bulan"
        ]
      },
      {
        name: "Paket Enterprise",
        price: 1500000,
        features: [
          "Full digital marketing strategy",
          "Semua platform digital",
          "Budget iklan minimal Rp 5.000.000",
          "Advanced analytics & reporting",
          "Dedicated account manager",
          "Creative design unlimited",
          "Monthly strategy review"
        ]
      }
    ]
  },
  {
    id: "edukasi",
    title: "Edukasi",
    icon: "🎓",
    description: "Program pelatihan dan workshop untuk meningkatkan skill digital marketing",
    fullDescription: "Program pelatihan dan workshop komprehensif untuk meningkatkan kemampuan digital marketing Anda, dari basic hingga advanced level.",
    pricingTiers: [
      {
        name: "Workshop Basic",
        price: 300000,
        features: [
          "Durasi 4 jam (1 hari)",
          "Materi fundamental digital marketing",
          "E-certificate",
          "Modul PDF",
          "Grup diskusi online 1 bulan"
        ]
      },
      {
        name: "Training Intensif",
        price: 850000,
        recommended: true,
        features: [
          "Durasi 3 hari (total 12 jam)",
          "Materi advanced digital marketing",
          "Praktik langsung kampanye",
          "E-certificate professional",
          "Video recording materi",
          "Konsultasi 1 bulan",
          "Template & tools"
        ]
      },
      {
        name: "Mentoring Program",
        price: 2000000,
        features: [
          "Durasi 3 bulan",
          "Personal mentoring 1-on-1",
          "Custom learning path",
          "Project-based learning",
          "Full access resources",
          "Career guidance",
          "Portfolio development"
        ]
      }
    ]
  },
  {
    id: "jasa-website-umkm",
    title: "Jasa Website UMKM",
    icon: "💻",
    description: "Solusi website profesional untuk mengembangkan bisnis UMKM Anda",
    fullDescription: "Pembuatan website profesional yang responsive dan SEO-friendly untuk membantu UMKM meningkatkan kehadiran online dan penjualan.",
    pricingTiers: [
      {
        name: "Landing Page",
        price: 300000,
        features: [
          "1 halaman landing page",
          "Responsive design",
          "Domain & hosting 1 tahun",
          "Form kontak terintegrasi WhatsApp",
          "Google Maps integration",
          "Gratis revisi 2x"
        ]
      },
      {
        name: "Company Profile",
        price: 1200000,
        recommended: true,
        features: [
          "5-7 halaman website",
          "Responsive & SEO optimized",
          "Domain & hosting 1 tahun",
          "Katalog produk",
          "Admin panel sederhana",
          "Integrasi social media",
          "Gratis revisi 5x",
          "Free maintenance 3 bulan"
        ]
      },
      {
        name: "E-Commerce",
        price: 3500000,
        features: [
          "Full e-commerce website",
          "Unlimited produk",
          "Payment gateway integration",
          "Sistem manajemen pesanan",
          "Multi user/admin",
          "Advanced SEO",
          "Domain & hosting 1 tahun",
          "Free maintenance 6 bulan",
          "Training penggunaan"
        ]
      }
    ]
  },
  {
    id: "proposal-skripsi-tesis",
    title: "Proposal/Skripsi/Tesis",
    icon: "📝",
    description: "Konsultasi dan bantuan penyusunan karya tulis ilmiah berkualitas",
    fullDescription: "Layanan konsultasi dan pendampingan penyusunan proposal, skripsi, tesis dengan standar akademik tinggi dan metodologi penelitian yang tepat.",
    pricingTiers: [
      {
        name: "Konsultasi",
        price: 300000,
        features: [
          "Konsultasi topic & outline",
          "Review struktur penulisan",
          "Feedback & saran perbaikan",
          "1x sesi konsultasi (2 jam)",
          "Follow-up via chat"
        ]
      },
      {
        name: "Bimbingan Penuh",
        price: 1500000,
        recommended: true,
        features: [
          "Pendampingan dari awal-akhir",
          "Penyusunan kerangka penelitian",
          "Review & revisi unlimited",
          "Bantuan metodologi penelitian",
          "Konsultasi statistik data",
          "Cek plagiarisme",
          "Durasi bimbingan 2-3 bulan"
        ]
      },
      {
        name: "Full Service",
        price: 4000000,
        features: [
          "Penyusunan lengkap proposal-sidang",
          "Riset & pengumpulan data",
          "Analisis data & pembahasan",
          "Cek plagiarisme premium",
          "Simulasi sidang",
          "Revisi unlimited",
          "Garansi ACC pembimbing",
          "Presentasi support"
        ]
      }
    ]
  },
  {
    id: "publikasi-jurnal-sinta",
    title: "Publikasi Jurnal Sinta",
    icon: "📚",
    description: "Layanan publikasi jurnal terakreditasi Sinta untuk penelitian Anda",
    fullDescription: "Pendampingan publikasi artikel ilmiah di jurnal terakreditasi Sinta (Sinta 1-6) sesuai dengan bidang penelitian Anda.",
    pricingTiers: [
      {
        name: "Sinta 5-6",
        price: 1500000,
        features: [
          "Publikasi jurnal Sinta 5 atau 6",
          "Proofreading & editing",
          "Pengecekan similarity",
          "Bantuan submit artikel",
          "Follow-up dengan editor",
          "Estimasi terbit 2-4 bulan"
        ]
      },
      {
        name: "Sinta 3-4",
        price: 3500000,
        recommended: true,
        features: [
          "Publikasi jurnal Sinta 3 atau 4",
          "Professional editing",
          "Pengecekan similarity premium",
          "Bantuan revisi reviewer",
          "Koordinasi dengan editor",
          "Garansi terbit",
          "Estimasi terbit 3-6 bulan"
        ]
      },
      {
        name: "Sinta 1-2",
        price: 6500000,
        features: [
          "Publikasi jurnal Sinta 1 atau 2",
          "Professional writing & editing",
          "Metodologi riset review",
          "Bantuan revisi mayor/minor",
          "Premium proofreading",
          "Full coordination",
          "Garansi terbit",
          "Estimasi terbit 4-8 bulan"
        ]
      }
    ]
  },
  {
    id: "publikasi-jurnal-scopus",
    title: "Publikasi Jurnal Scopus Q3/Q4",
    icon: "🌍",
    description: "Pendampingan publikasi jurnal internasional Scopus bereputasi",
    fullDescription: "Layanan pendampingan publikasi artikel ilmiah di jurnal internasional terindeks Scopus Q3/Q4 dengan tingkat keberhasilan tinggi.",
    pricingTiers: [
      {
        name: "Scopus Q4",
        price: 8000000,
        features: [
          "Publikasi jurnal Scopus Q4",
          "Professional English editing",
          "Journal recommendation",
          "Submission assistance",
          "Revision support",
          "Estimasi terbit 6-10 bulan"
        ]
      },
      {
        name: "Scopus Q3",
        price: 12000000,
        recommended: true,
        features: [
          "Publikasi jurnal Scopus Q3",
          "Native English proofreading",
          "Strategic journal selection",
          "Full submission handling",
          "Unlimited revision support",
          "Communication with editor",
          "Garansi terbit",
          "Estimasi terbit 8-12 bulan"
        ]
      },
      {
        name: "Premium Package",
        price: 18000000,
        features: [
          "Publikasi jurnal Scopus Q3 premium",
          "Professional manuscript development",
          "Multiple journal submission",
          "Statistik & metodologi review",
          "Native speaker editing",
          "Full project management",
          "Priority support",
          "Garansi terbit 100%"
        ]
      }
    ]
  }
];
