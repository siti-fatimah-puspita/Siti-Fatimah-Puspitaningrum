import sempoaImg from '../assets/images/dipa_sempoa_kids_1796884706478.jpg';
import englishImg from '../assets/images/dipa_english_reading_1796884705759.jpg';
import rainbowArtImg from '../assets/images/dipa_rainbow_art_1796884706071.jpg';
import mentorImg from '../assets/images/dipa_mentor_portrait_1796884706933.jpg';
import classroomImg from '../assets/images/dipa_classroom_interactive_1796884708321.jpg';
import splashImg from '../assets/images/dipa_splash_swimming_1796884708294.jpg';

export interface DipaProgram {
  id: string;
  name: string;
  ageRange: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  branches: string[];
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface DipaAdvantageDetail {
  id: string;
  title: string;
  description: string;
  iconKey: 'coach' | 'onestop' | 'semiprivate' | 'facility';
}

export interface DipaBranch {
  id: string;
  name: string;
  shortAddress: string;
  mapsAreaLabel: string;
  hours: string;
  whatsappDisplay: string;
  whatsappLink: string;
  mapsQuery: string;
  mapsUrl: string;
  badgeColor: string;
  badgeTextColor: string;
  note?: string;
}

export interface DipaTestimonial {
  id: string;
  name: string;
  role: string;
  branch: string;
  rating: number;
  quote: string;
  avatarBg: string;
  avatarAccent: string;
  initials: string;
}

export interface DipaArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export const DIPA_IMAGES = {
  sempoa: sempoaImg,
  english: englishImg,
  rainbowArt: rainbowArtImg,
  mentor: mentorImg,
  classroom: classroomImg,
  splash: splashImg,
} as const;

export const DIPA_ADVANTAGES: DipaAdvantageDetail[] = [
  {
    id: 'coach',
    title: 'Coach & Kurikulum Berstandar',
    description:
      'Semua tenaga pendidik atau coach di Dipa Learning Center telah mengikuti training dari pusat secara rutin dan berkala untuk memastikan standar pembelajaran terbaik.',
    iconKey: 'coach',
  },
  {
    id: 'onestop',
    title: 'One Stop Learning Course for Kids',
    description:
      'Resmi terdaftar di LKP Kota Malang dengan fasilitas belajar terbaik. Tersedia berbagai pilihan kursus berkualitas untuk anak cukup di satu tempat saja.',
    iconKey: 'onestop',
  },
  {
    id: 'semiprivate',
    title: 'Sistem Pembelajaran Semi Private',
    description:
      'Kelas kecil maksimal 6 anak agar pendampingan lebih fokus dan personal. Tersedia juga pilihan kursus secara online bagi anak yang terkendala jarak.',
    iconKey: 'semiprivate',
  },
  {
    id: 'facility',
    title: 'Fasilitas Lengkap & CCTV',
    description:
      'Setiap cabang memiliki gedung pribadi dengan kelas nyaman, area bermain anak, kantin beragam menu, kebersihan terjamin, serta CCTV di semua ruangan dan sisi gedung.',
    iconKey: 'facility',
  },
];

export const DIPA_VISION_MISSION = {
  backgroundSummary:
    'Melatih fokus, ketekunan, cara berpikir, dan kreativitas anak usia 3–15 tahun sejak dini lewat metode belajar yang terarah dan suasana yang hangat.',
  vision: 'Mewujudkan wadah pembelajaran yang bermutu secara berkesinambungan.',
  highlights: [
    {
      title: 'Cerdas & Berbudi Pekerti',
      desc: 'Membentuk karakter luhur, sikap ilmiah, dan rasa percaya diri sejak dini.',
    },
    {
      title: 'Unggul & Berdaya Saing',
      desc: 'Meningkatkan mutu hasil belajar agar siswa siap bersaing di era digital.',
    },
    {
      title: 'Coach Terlatih & Sejahtera',
      desc: 'Didampingi tenaga kependidikan berstandar yang terus ditingkatkan kompetensinya.',
    },
  ],
};

export const DIPA_PROGRAMS: DipaProgram[] = [
  {
    id: 'sempoa',
    name: 'Sempoa SIP',
    ageRange: 'Usia 3–12 Tahun',
    shortDesc:
      'Sistem Edukasi Mengoptimalkan Potensi Otak Anak lewat 5 jenjang dari pengenalan angka hingga mental arithmetic.',
    fullDesc:
      'Sempoa SIP (Sistem Edukasi Mengoptimalkan Potensi Otak Anak) mengasah otak kanan dan kiri melalui 5 tahap bertahap: Junior, Foundation, Intermediate, Advance, hingga Graduate.',
    highlights: [
      'Tujuan: Mengoptimalkan otak kanan & kiri, konsentrasi, daya ingat, logika, koordinasi motorik, percaya diri, serta berhitung cepat & tepat.',
      'Materi (5 Jenjang): Pengenalan angka & operasi dasar (Junior–Foundation), perkalian-pembagian & visualisasi manik (Intermediate), hingga mental arithmetic kompleks mandiri (Advance–Graduate).',
      'Karakter: Melatih balance & coordination, focus & concentration, memory & logic, keberanian, serta kreativitas.',
      'Hasil Nyata: Anak mampu membayangkan gerakan sempoa tanpa alat bantu fisik, fokus terjaga, analitis, dan percaya diri menyelesaikan soal.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.sempoa,
    imageAlt: 'Siswa Dipa Learning Center berlatih berhitung dengan sempoa kayu di kelas',
    objectPosition: 'center center',
  },
  {
    id: 'english-eye-level',
    name: 'Eye Level English',
    ageRange: 'Usia 3–15 Tahun',
    shortDesc:
      'Membangun fondasi literasi Bahasa Inggris lewat phonics, vocabulary, reading comprehension, grammar, dan writing.',
    fullDesc:
      'Eye Level English membimbing anak usia 3–15 tahun membangun fondasi literasi Bahasa Inggris yang kuat agar mampu berkomunikasi efektif serta belajar secara mandiri.',
    highlights: [
      'Tujuan Utama: Membangun fondasi literasi Bahasa Inggris menyeluruh agar anak cakap berkomunikasi dan menjadi pembelajar mandiri.',
      'Materi: Phonics, vocabulary, reading comprehension (teks naratif & informasional), grammar, serta writing.',
      'Karakter: Melatih keberanian, meningkatkan rasa percaya diri, dan menumbuhkan kemandirian dalam belajar.',
      'Hasil Nyata: Anak memahami bacaan secara tepat serta meningkat kecepatan dan ketepatannya saat membaca kata Bahasa Inggris.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.english,
    imageAlt: 'Siswa belajar Eye Level English membaca buku Bahasa Inggris di kelas Dipa',
    objectPosition: 'center center',
  },
  {
    id: 'math-eye-level',
    name: 'Eye Level Matematika',
    ageRange: 'Usia 4–15 Tahun',
    shortDesc:
      'Basic Thinking & Critical Thinking Math untuk membentuk logika berhitung dan kemampuan problem solving.',
    fullDesc:
      'Eye Level Matematika mengembangkan kemampuan berpikir logis melalui kombinasi Basic Thinking Math dan Critical Thinking Math sehingga anak mampu memecahkan soal secara mandiri.',
    highlights: [
      'Tujuan Utama: Membentuk fondasi logika matematika, ketelitian berhitung, dan kemampuan memecahkan masalah secara mandiri.',
      'Materi: Kombinasi Basic Thinking Math (konsep dasar berhitung) dan Critical Thinking Math (penalaran & logika).',
      'Karakter: Menumbuhkan kemandirian, ketekunan, dan sikap ilmiah dalam menyelesaikan persoalan.',
      'Hasil Nyata: Anak memahami konsep matematika dari dasar hingga mampu menyelesaikan soal bertahap secara sistematis.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.classroom,
    imageAlt: 'Suasana belajar interaktif Eye Level Matematika di Dipa Learning Center',
    objectPosition: '65% center',
  },
  {
    id: 'smarter-english',
    name: 'Smarter English',
    ageRange: 'Usia 5–15 Tahun',
    shortDesc:
      'Menguasai reading, writing, listening, & speaking dengan buku Pearson (Junior) & ASTA Ilmu (Foundation).',
    fullDesc:
      'Smarter English mengembangkan empat keterampilan utama Bahasa Inggris secara seimbang untuk anak usia 5–15 tahun dengan materi terstruktur berstandar penerbit internasional.',
    highlights: [
      'Tujuan Utama: Mengembangkan kemampuan reading, writing, listening, dan speaking sekaligus menumbuhkan kepercayaan diri.',
      'Materi: Kosakata, tata bahasa, membaca, menulis, menyimak, dan berbicara memakai buku Pearson (Junior) & ASTA Ilmu Publishing (Foundation).',
      'Karakter: Melatih percaya diri, ketekunan, kemandirian, kreativitas, dan keberanian mempraktikkan Bahasa Inggris.',
      'Hasil Nyata: Anak memahami kosakata & kalimat sesuai level, menangkap instruksi sederhana, dan berani berkomunikasi.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.english,
    imageAlt: 'Siswa berlatih percakapan Bahasa Inggris di kelas Smarter English Dipa Learning Center',
    objectPosition: 'left center',
  },
  {
    id: 'calistung',
    name: 'Baca Tulis SIP',
    ageRange: 'Usia 4–6 Tahun',
    shortDesc:
      'Program Dasar & Mahir agar anak usia 4–6 tahun lancar membaca tanpa mengeja, menulis rapi, dan paham bacaan.',
    fullDesc:
      'Baca Tulis SIP mempersiapkan anak usia 4–6 tahun mampu membaca dan menulis Bahasa Indonesia dengan rapi, memahami isi bacaan, serta mengolah kata menjadi cerita.',
    highlights: [
      'Tujuan Utama: Membaca & menulis teks Bahasa Indonesia dengan benar & rapi (Dasar), serta melatih literasi dan merangkai cerita (Mahir).',
      'Materi: Vokal, konsonan+vokal, akhiran, bunyi -ng/ny-, huruf kapital, tanda baca & huruf sambung (Dasar); membaca soal & menjawab kalimat lengkap (Mahir).',
      'Karakter: Menanamkan sikap mandiri, disiplin, dan percaya pada proses belajar.',
      'Hasil Nyata: Anak mampu membaca tanpa mengeja, kaya kosakata, memahami isi bacaan, dan menjawab dengan kalimat lengkap.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.classroom,
    imageAlt: 'Anak-anak antusias mengikuti kelas Baca Tulis SIP',
    objectPosition: 'center center',
  },
  {
    id: 'rainbow-art',
    name: 'Rainbow Art',
    ageRange: 'Usia 3–12 Tahun',
    shortDesc:
      'Kelas Mewarnai dan Menggambar bertahap dari Pra-Junior (±3–5 th), Junior, Foundation, hingga Manga (komik 8 panel).',
    fullDesc:
      'Rainbow Art adalah kelas mewarnai dan menggambar bertahap sesuai usia dan kemampuan—dari mengenal warna dan bentuk dasar hingga berkreasi membuat ilustrasi dan komik mandiri.',
    highlights: [
      'Pra-Junior (±3–5 Th): Mengenal warna, tracing garis & bentuk dasar untuk melatih motorik halus, fokus, dan keberanian eksplorasi warna.',
      'Junior (TK–SD): Teknik gradasi, kerik, pensil kaca, serta mewarnai pemandangan darat dan air dengan hasil lebih rapi.',
      'Foundation (SD): Menggambar mandiri dengan proporsi tubuh manusia, ekspresi wajah, hewan, rumah, dan lingkungan sekitar.',
      'Manga (SD): Menggambar karakter manga/chibi, pose, latar indoor/outdoor, hingga menyusun komik 8 panel karya sendiri.',
    ],
    branches: ['TC Sawojajar', 'TC Dinoyo', 'TC Sukun'],
    image: DIPA_IMAGES.rainbowArt,
    imageAlt: 'Siswa Rainbow Art Dipa Learning Center tersenyum menunjukkan lukisan pelangi',
    objectPosition: 'center top',
  },
  {
    id: 'splash',
    name: 'Splash',
    ageRange: 'Usia 5–12 Tahun',
    shortDesc:
      'Kursus renang anak usia 5–12 tahun dengan materi Gaya Bebas, Gaya Dada, dan Gaya Punggung.',
    fullDesc:
      'Program renang Splash membekali anak usia 5–12 tahun keterampilan dasar berenang, kebugaran jasmani, keberanian di air, serta kesadaran keselamatan di kolam.',
    highlights: [
      'Tujuan Utama: Menguasai renang dasar, kebugaran jasmani, motorik & keseimbangan, keberanian air, serta keselamatan di kolam.',
      'Materi (3 Gaya): Pembelajaran bertahap teknik Gaya Bebas, Gaya Dada, dan Gaya Punggung.',
      'Karakter: Membentuk pribadi disiplin, mandiri, sabar, dan bertanggung jawab.',
      'Hasil Nyata: Anak mampu mengapung, meluncur, mengatur napas, dan berenang mandiri dengan daya tahan serta koordinasi gerak lebih baik.',
    ],
    branches: ['TC Sawojajar', 'TC Sukun'],
    image: DIPA_IMAGES.splash,
    imageAlt: 'Siswa Splash Dipa Learning Center berlatih renang di kolam khusus anak',
    objectPosition: 'center center',
  },
];

export const DIPA_BRANCHES: DipaBranch[] = [
  {
    id: 'sawojajar',
    name: 'Cabang Sawojajar',
    shortAddress: 'Jl. Selat Sunda I No. D2/22, Sawojajar, Kota Malang',
    mapsAreaLabel:
      'Area Google Maps: 2M94+96Q, Jl. Selat Sunda I No.D2/22, Lesanpuro, Kec. Kedungkandang, Kota Malang, Jawa Timur 65138',
    hours: 'Jam operasional: Senin–Sabtu, 09.00–17.30 WIB',
    whatsappDisplay: '0811-3646-869',
    whatsappLink: 'https://wa.me/628113646869',
    mapsQuery: 'Dipa+Learning+Center+Sawojajar+Malang+Jl+Selat+Sunda+I+D2',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Selat+Sunda+I+No.D2%2F22,+Lesanpuro,+Malang',
    badgeColor: '#f3f149',
    badgeTextColor: '#14141B',
    note: 'Tersedia fasilitas kolam renang Splash',
  },
  {
    id: 'dinoyo',
    name: 'Cabang Dinoyo',
    shortAddress: 'Ruko Dinoyo Megah Kav. 8, Dinoyo, Kota Malang',
    mapsAreaLabel:
      'Area Google Maps: Kav 8, Jl. MT. Haryono No.167 Ruko Dinoyo Megah, Dinoyo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65144',
    hours: 'Jam operasional: Senin–Sabtu, 09.00–17.30 WIB',
    whatsappDisplay: '0811-3656-869',
    whatsappLink: 'https://wa.me/628113656869',
    mapsQuery: 'Ruko+Dinoyo+Megah+Jl+MT+Haryono+No+167+Malang',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ruko+Dinoyo+Megah+Kav+8+Jl.+MT.+Haryono+No.167+Malang',
    badgeColor: '#eda724',
    badgeTextColor: '#14141B',
  },
  {
    id: 'sukun',
    name: 'Cabang Sukun',
    shortAddress: 'Jl. S. Supriadi No. 26, Sukun, Kota Malang',
    mapsAreaLabel:
      'Area Google Maps: Jl. S. Supriadi No.26, Sukun, Kec. Sukun, Kota Malang, Jawa Timur 65147',
    hours: 'Jam operasional: Senin–Sabtu, 09.00–17.30 WIB',
    whatsappDisplay: '0811-3786-879',
    whatsappLink: 'https://wa.me/628113786879',
    mapsQuery: 'Jl+S+Supriadi+No+26+Sukun+Malang',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+S.+Supriadi+No.26,+Sukun,+Malang',
    badgeColor: '#df0f31',
    badgeTextColor: '#FFFFFF',
  },
];

export const DIPA_TESTIMONIALS: DipaTestimonial[] = [
  {
    id: 't1',
    name: 'Ibu Ratna Puspita',
    role: 'Orang Tua Siswa · TC Sawojajar',
    branch: 'TC Sawojajar',
    rating: 5,
    quote:
      'Coach di Dipa selalu sabar membuat suasana kelas semi private terasa nyaman. Sejak ikut Sempoa SIP dan Calistung, fokus belajar anak kami meningkat pesat dan selalu semangat berangkat les.',
    avatarBg: '#eda724',
    avatarAccent: '#14141B',
    initials: 'RP',
  },
  {
    id: 't2',
    name: 'Bapak Hendra Wijaya',
    role: 'Orang Tua Siswa · TC Dinoyo',
    branch: 'TC Dinoyo',
    rating: 5,
    quote:
      'Komunikasi coach dengan orang tua sangat baik dan transparan. Kami rutin mendapat perkembangan belajar English Eye Level dan Matematika Eye Level anak setiap bulan.',
    avatarBg: '#df0f31',
    avatarAccent: '#FFFFFF',
    initials: 'HW',
  },
  {
    id: 't3',
    name: 'Ibu Dewi Anggraini',
    role: 'Orang Tua Siswa · TC Sukun',
    branch: 'TC Sukun',
    rating: 5,
    quote:
      'Fasilitas gedungnya bersih, aman dengan CCTV, dan anak saya betah di kelas Rainbow Art. Keberanian dan daya kreasi anak kami di sekolah berkembang jauh lebih baik.',
    avatarBg: '#f3f149',
    avatarAccent: '#14141B',
    initials: 'DA',
  },
  {
    id: 't4',
    name: 'Ibu Maya Kusuma',
    role: 'Orang Tua Siswa · TC Sawojajar',
    branch: 'TC Sawojajar',
    rating: 5,
    quote:
      'Konsep One Stop Learning sangat membantu kami. Dalam satu gedung di Sawojajar, anak bisa ikut English Eye Level sekaligus berlatih renang di kolam Splash yang bersih dan diawasi ketat.',
    avatarBg: '#eda724',
    avatarAccent: '#FFFFFF',
    initials: 'MK',
  },
];

export interface DipaEvent {
  id: string;
  title: string;
  schedule: string;
  location: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface DipaAchievement {
  id: string;
  title: string;
  level: string;
  program: string;
  description: string;
  highlightColor: string;
}

export const DIPA_ARTICLES: DipaArticle[] = [
  {
    id: 'art-1',
    title: 'Pentingnya Melatih Fokus dan Daya Juang Anak Sejak Usia Emas',
    excerpt:
      'Cara praktis membangun konsentrasi, ketekunan, serta kebiasaan belajar mandiri melalui kelas semi private maksimal 6 anak.',
    date: '14 November 2026',
    readTime: '4 menit baca',
    category: 'Tumbuh Kembang',
    image: DIPA_IMAGES.classroom,
    imageAlt: 'Suasana belajar interaktif coach dan siswa di ruang kelas Dipa Learning Center',
    paragraphs: [
      'Di era digital saat ini, daya juang, ketekunan, kemampuan berpikir, dan daya kreasi memainkan peran utama dalam perkembangan anak. Kemampuan tersebut perlu dipupuk sejak usia emas (3–15 tahun) secara terstruktur, disiplin, dan penuh kasih sayang.',
      'Melalui kelas semi private berkapasitas maksimal 6 siswa serta coach yang rutin mengikuti training pusat, Dipa Learning Center membantu setiap anak belajar sesuai ritmenya sendiri.',
      'Kombinasi program seperti Sempoa SIP, English Eye Level, dan Matematika Eye Level melatih otak secara sistematis sekaligus menumbuhkan rasa percaya diri anak.',
    ],
  },
  {
    id: 'art-2',
    title: 'Memahami Perbedaan English Eye Level & Matematika Eye Level',
    excerpt:
      'Bagaimana metode small-step membantu anak menguasai logika matematika dan pemahaman Bahasa Inggris secara mandiri.',
    date: '28 Oktober 2026',
    readTime: '3 menit baca',
    category: 'Kurikulum Eye Level',
    image: DIPA_IMAGES.sempoa,
    imageAlt: 'Anak-anak belajar berhitung menggunakan sempoa warna-warni bersama teman sekelas',
    paragraphs: [
      'Pendekatan Eye Level dirancang agar anak tidak sekadar menghafal materi, melainkan memahami konsep dasar langkah demi langkah dari sudut pandang kemampuan anak sendiri.',
      'Pada Matematika Eye Level, siswa dilatih melalui Basic Thinking Math dan Critical Thinking Math. Sementara pada English Eye Level, siswa dibimbing menguasai kosakata, struktur kalimat, dan pemahaman bacaan.',
      'Dengan kelompok belajar maksimal 6 anak dan opsi kelas online, orang tua dapat memilih jadwal paling nyaman di seluruh cabang Malang.',
    ],
  },
  {
    id: 'art-3',
    title: 'Keseimbangan Akademis & Kreativitas Lewat Rainbow Art dan Splash',
    excerpt:
      'Mengenal fasilitas gedung pribadi Dipa dengan area bermain, kantin sehat, CCTV, serta kolam renang khusus anak.',
    date: '9 Oktober 2026',
    readTime: '3 menit baca',
    category: 'Fasilitas & Seni',
    image: DIPA_IMAGES.rainbowArt,
    imageAlt: 'Siswa memegang hasil karya lukisan warna-warni di studio Rainbow Art',
    paragraphs: [
      'Konsep One Stop Learning Course for Kids hadir agar orang tua di Malang dapat memenuhi kebutuhan belajar akademis dan pengembangan bakat anak dalam satu lingkungan terpadu.',
      'Selain kelas berhitung dan bahasa, anak dapat menyalurkan daya kreasi lewat Rainbow Art (level Junior, Foundation, hingga Manga) serta melatih motorik di kelas Splash TC Sawojajar.',
      'Seluruh gedung pribadi Dipa dilengkapi kelas nyaman, area istirahat bermain, kantin beragam menu, serta CCTV di setiap ruangan dan sisi gedung demi keamanan siswa.',
    ],
  },
];

export const DIPA_EVENTS: DipaEvent[] = [
  {
    id: 'evt-1',
    title: 'TenTastic Celebration & Lomba Anak Malang',
    schedule: 'Event Tahunan DLC',
    location: 'Malang City Point / Transmart MX Mall',
    category: 'Festival & Lomba',
    description:
      'Ajang perlombaan akbar tahunan Dipa Learning Center yang menghadirkan lomba Sempoa SIP, mewarnai Rainbow Art, Calistung, Matematika, dan Bahasa Inggris untuk melatih mental juara anak.',
    image: DIPA_IMAGES.classroom,
    imageAlt: 'Kegiatan lomba tahunan siswa Dipa Learning Center di Kota Malang',
  },
  {
    id: 'evt-2',
    title: 'Mini Competition Rainbow Art',
    schedule: 'Agenda Berkala Cabang',
    location: 'TC Sawojajar, TC Dinoyo & TC Sukun',
    category: 'Kompetisi Seni',
    description:
      'Kompetisi menggambar dan mewarnai khusus siswa Rainbow Art (level Junior, Foundation, dan Manga) untuk mengasah kerapian, keberanian berkreasi, serta kepercayaan diri tampil di depan umum.',
    image: DIPA_IMAGES.rainbowArt,
    imageAlt: 'Siswa mengikuti kompetisi mewarnai dan menggambar Rainbow Art',
  },
  {
    id: 'evt-3',
    title: 'Kualifikasi Regional & Komsipnas Sempoa SIP',
    schedule: 'Kompetisi Berhitung',
    location: 'Regional Malang & Tingkat Nasional',
    category: 'Olimpiade Sempoa',
    description:
      'Ajang bergengsi Sempoa SIP bagi siswa dari seluruh cabang Dipa Learning Center untuk menguji kecepatan berhitung, konsentrasi, dan ketangguhan mental di tingkat regional hingga nasional.',
    image: DIPA_IMAGES.sempoa,
    imageAlt: 'Latihan persiapan lomba Sempoa SIP siswa Dipa Learning Center',
  },
];

export const DIPA_ACHIEVEMENTS: DipaAchievement[] = [
  {
    id: 'ach-1',
    title: 'Juara Kompetisi Sempoa SIP Regional & Nasional (Komsipnas)',
    level: 'Regional & Nasional',
    program: 'Sempoa SIP',
    description:
      'Siswa Sempoa SIP dari TC Sawojajar, TC Dinoyo, dan TC Sukun secara konsisten meraih piala kejuaraan pada ajang Kualifikasi Regional Malang hingga Kompetisi Nasional Sempoa SIP.',
    highlightColor: '#eda724',
  },
  {
    id: 'ach-2',
    title: 'Peraih Piala Lomba Mewarnai & Menggambar Kota Malang',
    level: 'Kota Malang (KB–TK & SD)',
    program: 'Rainbow Art',
    description:
      'Banyak peserta didik Rainbow Art berhasil menjuarai berbagai perlombaan seni rupa tingkat kota berkat pembiasaan teknik gradasi krayon, komposisi warna, dan motorik halus yang terarah.',
    highlightColor: '#df0f31',
  },
  {
    id: 'ach-3',
    title: 'Mental Juara & Kemandirian Akademis Berkelanjutan',
    level: 'Evaluasi Berkala',
    program: 'Eye Level & Calistung',
    description:
      'Siswa English Eye Level, Matematika Eye Level, dan Baca Tulis menunjukkan progres penguasaan materi secara mandiri melalui kelas semi private maksimal 6 anak dan coach tersertifikasi.',
    highlightColor: '#494c97',
  },
];

export interface DipaFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DIPA_FAQS: DipaFaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah anak bisa mengikuti free trial class sebelum mendaftar?',
    answer:
      'Bisa, orang tua dapat menjadwalkan sesi free trial class melalui tombol pendaftaran atau WhatsApp cabang terdekat.',
  },
  {
    id: 'faq-2',
    question: 'Berapa jumlah anak dalam satu kelas di Dipa Learning Center?',
    answer:
      'Dipa Learning Center menerapkan sistem pembelajaran semi private dengan kapasitas maksimal 6 anak per kelas agar pendampingan coach lebih fokus dan personal. Tersedia juga pilihan kursus secara online bagi siswa yang terkendala jarak.',
  },
  {
    id: 'faq-3',
    question: 'Usia berapa anak mulai bisa mengikuti kursus di Dipa?',
    answer:
      'Program belajar di Dipa Learning Center ditujukan untuk anak usia 3 hingga 15 tahun, disesuaikan dengan jenjang masing-masing program seperti Sempoa SIP & Rainbow Art (3–12 tahun), Baca Tulis SIP (4–6 tahun), Splash (5–12 tahun), Eye Level English (3–15 tahun), Eye Level Matematika (4–15 tahun), serta Smarter English (5–15 tahun).',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana orang tua mengetahui perkembangan belajar anak?',
    answer:
      'Coach Dipa Learning Center secara rutin memberikan laporan perkembangan belajar anak kepada orang tua serta berkomunikasi aktif mengenai progres penguasaan materi dan fokus siswa di kelas.',
  },
  {
    id: 'faq-5',
    question: 'Apakah cabang Dipa Learning Center dilengkapi CCTV dan terdaftar resmi?',
    answer:
      'Ya, Dipa Learning Center telah resmi terdaftar di LKP Kota Malang sejak tahun 2015. Setiap cabang memiliki gedung pribadi yang terjamin kebersihannya, dilengkapi area bermain, kantin, serta kamera CCTV di seluruh ruangan dan sisi gedung demi keamanan siswa.',
  },
];


