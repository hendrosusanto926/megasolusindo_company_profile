import type { StaticImageData } from 'next/image';

import brandPrimaryLogo from '../brand/logo-primary.jpeg';
import brandSymbolLogo from '../brand/logo-symbol.jpeg';
import biLogo from '../client logo/BI.png';
import ccciLogo from '../client logo/ccsi.jpg';
import bukitAsamLogo from '../client logo/bukit asam.png';
import fiberhomeLogo from '../client logo/fiberhome.jpg';
import hutamaKaryaLogo from '../client logo/Hutama Karya.png';
import iteraLogo from '../client logo/itera.png';
import lintasartaLogo from '../client logo/lintasarta.png';
import plnLogo from '../client logo/pln.png';

export type Service = {
  number: string;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  note: string;
  image: string;
  alt: string;
};

export type Project = {
  index: number;
  title: string;
  owner: string;
  contractNumber: string;
  period: string;
  location: string;
  image: string;
  alt: string;
  gallery?: readonly string[];
};

export type Client = {
  index: number;
  name: string;
  fullName: string;
  location: string;
  logo: StaticImageData;
  alt: string;
  summary: string;
  gallery: readonly string[];
};

export type LeadershipMember = {
  name: string;
  role: string;
  bio: string;
};

export type OrganizationGroup = {
  title: string;
  roles: string[];
};

const networkGallery = [
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1517363898874-73752b7f1b94?auto=format&fit=crop&w=1800&q=80'
] as const;

const digitalGallery = [
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80'
] as const;

const planningGallery = [
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80'
] as const;

const securityGallery = [
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80'
] as const;

function clientGallery(folder: string, count: number): readonly string[] {
  return Array.from({ length: count }, (_, index) => `/client-gallery/${folder}/${String(index + 1).padStart(2, '0')}.jpg`);
}

const plnGallery = clientGallery('pln', 7);

const bankIndonesiaGallery = clientGallery('bi', 5);

const bukitAsamGallery = clientGallery('bukit-asam', 12);

const lintasartaGallery = clientGallery('lintas-arta', 10);

const powerGallery = clientGallery('hk', 3);

const procurementGallery = clientGallery('itera', 4);

export const site = {
  name: 'PT. Mitra Sukses Gemilang Solusi Indonesia',
  brand: 'MEGASOLUSINDO',
  brandPrimaryLogo,
  brandSymbolLogo,
  tagline: 'Mitra Strategis Konstruksi Bangunan Gedung & Infrastruktur Digital Terpercaya',
  shortDescription:
    'Perusahaan jasa konstruksi bangunan, infrastruktur telekomunikasi, dan pengadaan perangkat IT di Bandar Lampung yang berfokus pada survei, perencanaan, implementasi, instalasi, dan commissioning.',
  email: 'admin@megasolusindo.co.id',
  phone: '081228738935',
  established: '5 Juli 2017',
  navigation: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tentang Kami', href: '#tentang-kami' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Portofolio', href: '#portfolio' },
    { label: 'Kontak', href: '#kontak' },
  ],
  aboutParagraphs: [
    'PT. Mitra Sukses Gemilang Solusi Indonesia atau disingkat MEGASOLUSINDO adalah satu perusahaan swasta yang bergerak di bidang jasa konstruksi, didirikan pada tanggal 5 Juli 2017 dan berkedudukan di Bandar Lampung.',
    'Pendirian PT. MEGASOLUSINDO ini disahkan oleh Notaris Arbani, SH. M.Kn yang berkedudukan di Kabupaten Lampung Selatan.',
    'PT. MEGASOLUSINDO didukung oleh tenaga ahli yang berpengalaman dalam bidang pekerjaan konstruksi pembangunan gedung, konstruksi jaringan telekomunikasi, serta maintenance jaringan fiber optik.',
    'PT. MEGASOLUSINDO telah berkembang pesat dan menunjukkan kemampuan memberikan pelayanan jasa konstruksi yang meliputi survei, perencanaan, dan implementasi pekerjaan dengan menerapkan sistem kerja yang terstruktur mengacu pada time plan yang telah ditetapkan untuk mencapai target penyelesaian pekerjaan tepat waktu.'
  ],
  aboutHighlights: [
    'Pembangunan gedung',
    'Konstruksi jaringan telekomunikasi',
    'Maintenance jaringan fiber optik',
    'Survei, perencanaan, dan implementasi',
    'Tenaga ahli berpengalaman'
  ],
  services: [
    {
      number: '01',
      label: 'Arsitektur & RAB',
      title: 'Desain & Perencanaan',
      description: 'Tahap awal untuk menyusun konsep, dokumen teknis, dan estimasi biaya sebelum proyek berjalan.',
      bullets: ['Desain arsitektur dan interior.', 'Gambar kerja (DED) dan 3D.', 'RAB dan perencanaan teknis.'],
      note: 'Mendukung konsep hingga dokumen teknis siap eksekusi.',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80',
      alt: 'Tim menyusun gambar kerja dan perencanaan teknis di meja kerja'
    },
    {
      number: '02',
      label: 'Gedung & Struktur',
      title: 'Konstruksi & Pembangunan',
      description: 'Eksekusi pembangunan yang rapi untuk gedung dan infrastruktur bangunan.',
      bullets: ['Pembangunan gedung.', 'Pekerjaan sipil dan struktur.', 'Pekerjaan fasilitas bangunan.'],
      note: 'Dari pondasi hingga penyelesaian pekerjaan bangunan.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80',
      alt: 'Pekerjaan konstruksi bangunan pada struktur gedung'
    },
    {
      number: '03',
      label: 'Fiber Optik',
      title: 'Konstruksi & Maintenance Jaringan Fiber Optik',
      description: 'Pembangunan dan pemeliharaan jaringan fiber optik untuk kebutuhan konektivitas lapangan.',
      bullets: ['Konstruksi jaringan fiber optik.', 'Maintenance jaringan fiber optik.'],
      note: 'Mendukung instalasi dan pemeliharaan jaringan FO.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
      alt: 'Pekerjaan jaringan fiber optik dan infrastruktur telekomunikasi'
    },
    {
      number: '04',
      label: 'Renovasi & Perawatan',
      title: 'Renovasi & Pemeliharaan',
      description: 'Perbaikan dan perawatan area bangunan agar tetap aman, rapi, dan layak pakai.',
      bullets: ['Renovasi gedung dan kantor.', 'Perbaikan atap, plafon, lantai, dan dinding.', 'Pengecatan dan pemeliharaan bangunan.'],
      note: 'Menjaga aset bangunan tetap prima dan fungsional.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80',
      alt: 'Area bangunan modern yang sedang diperbarui dan dirawat'
    },
    {
      number: '05',
      label: 'Taman & Lanskap',
      title: 'Pertamanan & Lanskap',
      description: 'Penataan area hijau untuk memperkuat tampilan dan kenyamanan lingkungan.',
      bullets: ['Pembuatan dan desain taman.', 'Penanaman dan penghijauan.', 'Pemeliharaan area taman.'],
      note: 'Cocok untuk area kantor, gedung, dan fasilitas proyek.',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1800&q=80',
      alt: 'Area taman dan lanskap hijau yang tertata'
    },
    {
      number: '06',
      label: 'Kelistrikan',
      title: 'Instalasi Kelistrikan',
      description: 'Pekerjaan instalasi listrik untuk mendukung operasi bangunan dan fasilitas.',
      bullets: ['Instalasi listrik bangunan.', 'Panel dan jaringan listrik.', 'Penerangan dan kabel bawah tanah.'],
      note: 'Fokus pada keamanan dan keandalan sistem.',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1800&q=80',
      alt: 'Pekerjaan instalasi listrik dan jaringan utilitas'
    },
    {
      number: '07',
      label: 'Signage Bangunan',
      title: 'Signage & Identitas Bangunan',
      description: 'Pembuatan media identitas dan petunjuk visual untuk bangunan dan area usaha.',
      bullets: ['Huruf timbul dan logo gedung.', 'Papan nama dan petunjuk.', 'Neon box dan signage gedung.'],
      note: 'Menunjang identitas visual yang rapi dan mudah dikenali.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80',
      alt: 'Papan identitas bangunan dan perlengkapan signage'
    },
    {
      number: '08',
      label: 'Pekerjaan Ketinggian',
      title: 'Pekerjaan Khusus & Ketinggian',
      description: 'Pekerjaan teknis yang membutuhkan akses, peralatan, dan kontrol keselamatan tambahan.',
      bullets: ['Pekerjaan atap dan fasad.', 'Pemasangan signage di ketinggian.', 'Pekerjaan instalasi dan perbaikan area sulit dijangkau.'],
      note: 'Memerlukan pengalaman lapangan dan prosedur kerja yang disiplin.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80',
      alt: 'Tim lapangan melakukan pekerjaan pada area ketinggian'
    },
    {
      number: '09',
      label: 'Survei & Konsultasi',
      title: 'Survei & Konsultasi Teknis',
      description: 'Tahap awal untuk memastikan kebutuhan teknis, kondisi lapangan, dan arah pelaksanaan proyek.',
      bullets: ['Survei dan pengukuran lapangan.', 'Pemeriksaan kondisi bangunan.', 'Konsultasi dan pengawasan konstruksi.'],
      note: 'Membantu keputusan teknis yang lebih tepat sejak awal.',
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1800&q=80',
      alt: 'Tim melakukan survei dan diskusi teknis di lokasi proyek'
    }
  ],
  whyPartnerWithUs: [
    {
      number: '01',
      title: 'Profesional Berpengalaman',
      description: 'Didukung tenaga teknis berpengalaman di bidang konstruksi bangunan, jaringan telekomunikasi, dan infrastruktur pendukung.'
    },
    {
      number: '02',
      title: 'Pelaksanaan Terstruktur',
      description: 'Survei, perencanaan, dan implementasi dijalankan mengikuti rencana waktu yang telah ditetapkan untuk setiap jenis proyek.'
    },
    {
      number: '03',
      title: 'Komitmen Mutu',
      description: 'Kualitas menjadi fokus utama dalam setiap tahap pekerjaan dan serah terima hasil.'
    },
    {
      number: '04',
      title: 'Kemitraan Kolaboratif',
      description: 'Membangun hubungan kerja yang efektif dengan klien, pemilik proyek, dan mitra di sektor konstruksi maupun telekomunikasi.'
    },
    {
      number: '05',
      title: 'Inovasi Berkelanjutan',
      description: 'Mengikuti perkembangan teknologi dan meningkatkan kemampuan sumber daya manusia secara berkelanjutan agar layanan tetap relevan.'
    }
  ],
  vision:
    'Menjadi mitra terpercaya dalam konstruksi bangunan, infrastruktur telekomunikasi, dan pengadaan perangkat IT dengan mutu kerja yang profesional, tepat waktu, dan berkelanjutan.',
  missions: [
    'Menghasilkan pekerjaan yang berkualitas, profesional, dan sesuai spesifikasi serta tenggat yang disepakati.',
    'Menjalankan survei, perencanaan, implementasi, instalasi, dan commissioning secara terstruktur dan terukur.',
    'Mengembangkan kompetensi sumber daya manusia serta penerapan teknologi yang relevan untuk menjaga mutu layanan.'
  ],
  leadership: [
    {
      name: 'Sunardo',
      role: 'Direktur Utama',
      bio: 'Lahir di Kalianda, 11 April 1984. Alumni Universitas Lampung Tahun 2006 Program Studi Teknik Sipil.'
    },
    {
      name: 'Sutami',
      role: 'Komisaris',
      bio: 'Lahir di Cirebon, 21 Februari 1978.'
    },
    {
      name: 'Dadang Supriyatna',
      role: 'Komisaris',
      bio: 'Lahir di Tanjung Karang, 27 November 1982. Alumni Universitas Lampung Teknik Sipil.'
    }
  ] satisfies readonly LeadershipMember[],
  organizationGroups: [
    {
      title: 'Manajemen',
      roles: ['Direktur', 'Administrasi', 'Manager']
    },
    {
      title: 'Pelaksana Lapangan',
      roles: ['Engineer', 'Tim Leader', 'Jointer', 'CME']
    },
    {
      title: 'Engineering',
      roles: ['Engineering', 'Surveyor', 'Drafter']
    },
    {
      title: 'Quality & Support',
      roles: ['Quality Engineer', 'Quantity Engineer', 'Office Boy']
    }
  ] satisfies readonly OrganizationGroup[],
  legalInfo: {
    nib: '9120004713015',
    registrationDate: '31 Juli 2019',
    validity: 'Seumur Hidup',
    issuingInstitution: 'Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu'
  },
  addresses: [
    {
      label: 'Lokasi kantor',
      value: 'Jl. Letjen Ryacudu, No. 44, Lingkungan 1, Kelurahan Way Dadi, Kec. Sukarame, Kota Bandar Lampung, Provinsi Lampung'
    }
  ],
  projects: [
    {
      index: 1,
      title: 'Turnkey Project of GPON FTTH Network',
      owner: 'PT. FiberHome Technologies Indonesia',
      contractNumber: 'FH-ID-TA-CPE-030-OS',
      period: 'FEB-APR 2021',
      location: 'Semarang-Jawa Tengah',
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi pekerjaan jaringan telekomunikasi dan koordinasi proyek',
      gallery: networkGallery
    },
    {
      index: 2,
      title: 'Penambahan Daya PLN pada Rest Area KM 116',
      owner: 'PT. PERUSAHAAN PERSEROAN (PERSERO) PT. HUTAMA KARYA',
      contractNumber: 'SPK : BAKTER/YS.SPK.UJL.RA.03/IV/2021',
      period: 'Periode 17 April s/d 23 April 2021',
      location: 'Jalan Tol Bakauheni-Terbanggi Besar, Provinsi Lampung',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi pekerjaan infrastruktur kelistrikan pada area rest area',
      gallery: powerGallery
    },
    {
      index: 3,
      title: 'Pengadaan BHP Praktikum Teknik Sistem Energi',
      owner: 'Institut Teknologi Itera',
      contractNumber: 'No.1836/IT9.PP/BR/Spe/2019',
      period: '3 Desember s/d 9 Desember 2019',
      location: 'Institut Teknologi Itera',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi pengadaan perangkat teknis dan koordinasi kerja',
      gallery: procurementGallery
    },
    {
      index: 4,
      title: 'Program Kampung Digital Pulau Tegal',
      owner: 'PT. Bukit Asam , Tbk',
      contractNumber: 'BA/25500/KU.02.01/X/2022',
      period: '23 Juli - 27 September 2022',
      location: 'PULAU TEGAL, DESA GEBANG KECAMATAN TELUK PANDAN KABUPATEN PESAWARAN PROVINSI LAMPUNG',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi jaringan digital dan infrastruktur telekomunikasi',
      gallery: digitalGallery
    },
    {
      index: 5,
      title: 'Installasi jaringan LAN dan CCTV lokasi kantor pembibitan dan K3LPLS di PT Bukit Asam Tbk',
      owner: 'PT. Bukit Asam , Tbk',
      contractNumber: 'SPPH.NO642/EKS-1465/LG.02.02/XII/2022',
      period: 'Periode 25 Januari 2023 s.d 9 Februari 2023',
      location: 'PT. Bukit Asam, Pelabuhan Tarahan',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi instalasi jaringan LAN dan sistem CCTV',
      gallery: securityGallery
    },
    {
      index: 6,
      title:
        'Jasa Pelaksana Installasi jaringan kabel Feeder dan distribusi di Area Kawasan super block Lampung city mall',
      owner: 'PT. Fasilitas Telekom Nusantara',
      contractNumber: 'PA.FTN-L00032',
      period: 'Periode 7 januari 2022 sampai dengan 7 Maret 2022',
      location: 'Lampung City Mall Bandar lampung',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi jaringan kabel feeder pada area super block dan pusat perbelanjaan',
      gallery: networkGallery
    },
    {
      index: 7,
      title: 'NODE-B 1 LOKASI WITEL LAMPUNG',
      owner: 'PT. Pacific Mora Tama',
      contractNumber: ': 11797/HK.820/TA-370000/07-2021, Tanggal 21 Juli 2021',
      period: 'Periode 7 Februari 2021 s.d 10 Juli 2022',
      location: 'Propinsi Lampung',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi tim perencanaan dan pengelolaan proyek jaringan',
      gallery: planningGallery
    },
    {
      index: 8,
      title: 'FTTH Telkom akses',
      owner: 'PT.FiberHome Technologies Indonesia',
      contractNumber: 'BAST/05454/HK-800/TA-400501/10-2021',
      period: 'Periode Oktober 2021 s.d 7 Juni 2022',
      location: 'Semarang - Jawa Tengah',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi perangkat dan infrastruktur jaringan FTTH',
      gallery: networkGallery
    },
    {
      index: 9,
      title: 'Pengadaan Pembangunan Jaringan FTTH 2022 ICON+ Paket 3 RSBS',
      owner: 'PT. CHINA COMSERVICE INDONESIA (CCSI)',
      contractNumber: '202301050007',
      period: 'Periode 4 Mei 2022 s.d 10 Oktober 2022',
      location: 'Bengkulu',
      image: 'https://images.unsplash.com/photo-1517363898874-73752b7f1b94?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi pembangunan jaringan fiber optic dan perangkat telekomunikasi',
      gallery: digitalGallery
    },
    {
      index: 10,
      title: 'PT1 Migration and PSB',
      owner: 'PT.FiberHome Technologies Indonesia',
      contractNumber: 'NTP-MSGSI-2020060901',
      period: '3 Februari 2020 s.d 7 Januari 2021',
      location: 'Witel Lampung',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi ruang kerja profesional dan koordinasi migrasi jaringan',
      gallery: planningGallery
    },
    {
      index: 11,
      title: 'Mesin Acces Control Door ( Finger Print, Include Electrik lock - software Installation & Training User )',
      owner: 'PT.Bukit Asam',
      contractNumber: 'No. SPPH 3130/EKS-1465/LG.02.02/XII/2023',
      period: 'Februari 2023',
      location: 'PT.Bukit Asam, Tarahan',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80',
      alt: 'Ilustrasi sistem access control door dengan teknologi keamanan pintu',
      gallery: securityGallery
    }
  ] satisfies readonly Project[],
  clients: [
    {
      index: 1,
      name: 'PLN',
      fullName: 'PT PLN (Persero)',
      location: 'Palembang, Sumatera Selatan',
      logo: plnLogo,
      alt: 'Logo PLN',
      summary: 'Dokumentasi pekerjaan infrastruktur kelistrikan dan instalasi lapangan.',
      gallery: plnGallery
    },
    {
      index: 2,
      name: 'Bank Indonesia',
      fullName: 'Bank Indonesia',
      location: 'Jakarta Pusat, DKI Jakarta',
      logo: biLogo,
      alt: 'Logo Bank Indonesia',
      summary: 'Dokumentasi pekerjaan dan implementasi infrastruktur untuk kebutuhan operasional.',
      gallery: bankIndonesiaGallery
    },
    {
      index: 3,
      name: 'Bukit Asam',
      fullName: 'PT Bukit Asam Tbk',
      location: 'Tanjung Enim, Sumatera Selatan',
      logo: bukitAsamLogo,
      alt: 'Logo Bukit Asam',
      summary: 'Dokumentasi pekerjaan jaringan, instalasi, dan pengadaan lapangan.',
      gallery: bukitAsamGallery
    },
    {
      index: 4,
      name: 'Lintasarta',
      fullName: 'PT Aplikanusa Lintasarta',
      location: 'Jakarta Pusat, DKI Jakarta',
      logo: lintasartaLogo,
      alt: 'Logo Lintasarta',
      summary: 'Dokumentasi solusi jaringan dan infrastruktur digital.',
      gallery: lintasartaGallery
    },
    {
      index: 5,
      name: 'Hutama Karya',
      fullName: 'PT Hutama Karya (Persero)',
      location: 'Jakarta Selatan, DKI Jakarta',
      logo: hutamaKaryaLogo,
      alt: 'Logo Hutama Karya',
      summary: 'Dokumentasi pekerjaan infrastruktur jalan tol dan utilitas lapangan.',
      gallery: powerGallery
    },
    {
      index: 6,
      name: 'Itera',
      fullName: 'Institut Teknologi Sumatera (ITERA)',
      location: 'Lampung Selatan, Lampung',
      logo: iteraLogo,
      alt: 'Logo Itera',
      summary: 'Dokumentasi pengadaan dan layanan pendukung untuk lingkungan akademik.',
      gallery: procurementGallery
    },
    {
      index: 7,
      name: 'FiberHome',
      fullName: 'PT FiberHome Technologies Indonesia',
      location: 'Semarang, Jawa Tengah',
      logo: fiberhomeLogo,
      alt: 'Logo FiberHome',
      summary: 'Dokumentasi pekerjaan jaringan FTTH dan infrastruktur telekomunikasi.',
      gallery: networkGallery
    },
    {
      index: 8,
      name: 'China Comservice Indonesia',
      fullName: 'PT China Comservice Indonesia (CCSI)',
      location: 'Bengkulu',
      logo: ccciLogo,
      alt: 'Logo China Comservice Indonesia',
      summary: 'Dokumentasi pekerjaan jaringan fiber optic dan implementasi lapangan.',
      gallery: digitalGallery
    }
  ] satisfies readonly Client[]
} as const;

export type SiteProject = (typeof site.projects)[number];
export type SiteClient = (typeof site.clients)[number];
