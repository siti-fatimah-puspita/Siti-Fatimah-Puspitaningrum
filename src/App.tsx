import React, { useState, useRef } from 'react';
import {
  Award,
  Layers,
  Users,
  ShieldCheck,
  Check,
  Star,
  Instagram,
  Youtube,
  Menu,
  X,
  MapPin,
  Navigation,
  ExternalLink,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trophy,
  Calendar,
} from 'lucide-react';
import {
  DIPA_IMAGES,
  DIPA_ADVANTAGES,
  DIPA_VISION_MISSION,
  DIPA_PROGRAMS,
  DIPA_BRANCHES,
  DIPA_TESTIMONIALS,
  DIPA_ARTICLES,
  DIPA_EVENTS,
  DIPA_ACHIEVEMENTS,
  DIPA_FAQS,
  DipaArticle,
} from './data/dipaData';
import {
  DipaLogoMark,
  PillActionButton,
  ConcentricArcs,
  YellowSquiggleLeft,
  YellowSquiggleRight,
  SparkleDoodle,
  HeartOutlineDoodle,
  SafeImage,
  AvatarBadge,
} from './components/DipaDecorations';
import {
  ContactBranchesModal,
  TrialBookingModal,
  ProgramsModal,
  ArticleModal,
  TestimonialsModal,
  LegalModal,
} from './components/DipaModals';

const HERO_PHOTOS = [
  {
    id: 'photo-1',
    image: DIPA_IMAGES.sempoa,
    alt: 'Siswa berlatih berhitung dengan sempoa di Dipa Learning Center',
    rotateClass: '-rotate-6 translate-y-2',
    frameClass: 'border-[3px] border-[#eda724]',
    zIndex: 'z-10',
  },
  {
    id: 'photo-2',
    image: DIPA_IMAGES.english,
    alt: 'Anak-anak membaca buku Bahasa Inggris di ruang belajar Dipa',
    rotateClass: '-rotate-2 -translate-y-1',
    frameClass: 'border-[3px] border-[#df0f31]',
    zIndex: 'z-20',
  },
  {
    id: 'photo-3',
    image: DIPA_IMAGES.classroom,
    alt: 'Suasana belajar interaktif di kelas Dipa Learning Center',
    rotateClass: 'rotate-0 -translate-y-2',
    frameClass: 'border-[3px] border-[#494c97]',
    zIndex: 'z-30',
  },
  {
    id: 'photo-4',
    image: DIPA_IMAGES.splash,
    alt: 'Kegiatan renang anak di kolam Splash Dipa Sawojajar',
    rotateClass: 'rotate-2 -translate-y-1',
    frameClass: 'border-[3px] border-[#f3f149]',
    zIndex: 'z-20',
  },
  {
    id: 'photo-5',
    image: DIPA_IMAGES.rainbowArt,
    alt: 'Siswa menunjukkan hasil lukisan warna-warni di kelas Rainbow Art',
    rotateClass: 'rotate-6 translate-y-2',
    frameClass: 'border-[3px] border-[#eda724]',
    zIndex: 'z-10',
  },
];

const FEATURE_TILT_CLASSES = [
  '-rotate-3 lg:translate-y-2',
  'rotate-2 lg:-translate-y-2',
  '-rotate-2 lg:translate-y-2',
  'rotate-2 lg:-translate-y-1',
  '-rotate-2 lg:translate-y-2',
  'rotate-2 lg:-translate-y-2',
  '-rotate-1 lg:translate-y-1',
];

const PROGRAM_FRAME_COLORS = [
  'border-[3px] border-[#eda724]',
  'border-[3px] border-[#df0f31]/85',
  'border-[3px] border-[#494c97]/85',
  'border-[3px] border-[#f3f149]',
];

const HIGHLIGHT_BADGE_COLORS = [
  { bg: '#df0f31', text: '#FFFFFF', border: 'border-t-4 border-t-[#df0f31]' },
  { bg: '#f3f149', text: '#272A5E', border: 'border-t-4 border-t-[#f3f149]' },
  { bg: '#494c97', text: '#FFFFFF', border: 'border-t-4 border-t-[#494c97]' },
];

const EVENT_TOP_COLORS = [
  'border-t-4 border-t-[#df0f31]',
  'border-t-4 border-t-[#f3f149]',
  'border-t-4 border-t-[#494c97]',
];

const ADVANTAGE_ICON_COLORS = ['#494c97', '#df0f31', '#eda724', '#494c97'];

const TEACHER_AVATARS = [
  { bg: '#eda724', accent: '#272A5E', initials: 'DS' },
  { bg: '#df0f31', accent: '#FFFFFF', initials: 'AR' },
  { bg: '#494c97', accent: '#f3f149', initials: 'NP' },
  { bg: '#FFFFFF', accent: '#494c97', initials: 'TW' },
];

function AdvantageIcon({ iconKey }: { iconKey: 'coach' | 'onestop' | 'semiprivate' | 'facility' }) {
  switch (iconKey) {
    case 'coach':
      return <Award className="h-5 w-5" />;
    case 'onestop':
      return <Layers className="h-5 w-5" />;
    case 'semiprivate':
      return <Users className="h-5 w-5" />;
    case 'facility':
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialProgramId, setTrialProgramId] = useState('sempoa');
  const [programsOpen, setProgramsOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState('sempoa');
  const [activeArticle, setActiveArticle] = useState<DipaArticle | null>(null);
  const [testimonialsOpen, setTestimonialsOpen] = useState(false);
  const [legalType, setLegalType] = useState<'terms' | 'privacy' | null>(null);
  const [waPopoverOpen, setWaPopoverOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const sliderRef = useRef<HTMLDivElement>(null);

  const openTrialModal = (programId = 'sempoa') => {
    setTrialProgramId(programId);
    setTrialOpen(true);
  };

  const openProgramDetail = (programId = 'sempoa') => {
    setSelectedProgramId(programId);
    setProgramsOpen(true);
  };

  const scrollPrograms = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const distance = direction === 'left' ? -320 : 320;
    sliderRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const featuredArticle = DIPA_ARTICLES[0];
  const secondaryArticles = DIPA_ARTICLES.slice(1, 3);
  const topTestimonials = DIPA_TESTIMONIALS.slice(0, 3);

  return (
    <div id="beranda" className="min-h-screen bg-[#F9F6EE] text-[#494c97]">
      {/* Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200/70">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-3">
          {/* Zone 1: Official Dipa Logo only (no extra text) */}
          <a href="#beranda" aria-label="Dipa Learning Center Beranda" className="shrink-0">
            <DipaLogoMark className="h-12 sm:h-14 w-auto" />
          </a>

          {/* Zone 2: Concise single-line nav links including Program, Acara, Prestasi, Artikel, Cabang, FAQ */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-5 text-sm font-semibold text-[#494c97]/80"
          >
            <a
              href="#beranda"
              className="text-[#494c97] underline decoration-[#eda724] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#program-dipa"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              Program
            </a>
            <a
              href="#acara"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              Acara
            </a>
            <a
              href="#prestasi"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              Prestasi
            </a>
            <a
              href="#artikel"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              Artikel
            </a>
            <a
              href="#cabang"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              Cabang
            </a>
            <a
              href="#faq"
              className="hover:text-[#eda724] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer button */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <PillActionButton
                label="Hubungi Kami"
                onClick={() => setContactModalOpen(true)}
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#494c97] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-amber-100 bg-white px-6 py-4 space-y-3">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#494c97]/85">
              <a
                href="#beranda"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#494c97] font-bold"
              >
                Beranda
              </a>
              <a href="#program-dipa" onClick={() => setMobileMenuOpen(false)}>
                Program
              </a>
              <a href="#acara" onClick={() => setMobileMenuOpen(false)}>
                Acara
              </a>
              <a href="#prestasi" onClick={() => setMobileMenuOpen(false)}>
                Prestasi
              </a>
              <a href="#artikel" onClick={() => setMobileMenuOpen(false)}>
                Artikel
              </a>
              <a href="#cabang" onClick={() => setMobileMenuOpen(false)}>
                Cabang
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
            </nav>
            <div className="pt-2">
              <PillActionButton
                label="Hubungi Kami"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactModalOpen(true);
                }}
              />
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO SECTION (Warm ivory canvas + 5 bold Dipa colors) */}
        <section className="relative overflow-hidden bg-[#F9F6EE] pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="mx-auto max-w-[1200px] px-6 relative">
            {/* Playful warm doodles in all logo colors */}
            <SparkleDoodle
              color="#eda724"
              size={15}
              className="hidden md:block absolute left-[12%] top-6"
            />
            <SparkleDoodle
              color="#494c97"
              size={11}
              className="hidden md:block absolute left-[19%] top-16"
            />
            <YellowSquiggleLeft className="hidden sm:block absolute left-[8%] top-28" />
            <YellowSquiggleRight className="hidden sm:block absolute right-[9%] top-6" />
            <SparkleDoodle
              color="#df0f31"
              size={14}
              className="hidden md:block absolute right-[18%] top-28"
            />
            <SparkleDoodle
              color="#f3f149"
              size={18}
              className="hidden md:block absolute right-[24%] top-8"
            />

            <div className="mx-auto max-w-2xl text-center">
              <h1 className="font-display text-[38px] sm:text-[50px] md:text-[58px] font-bold tracking-[-0.02em] leading-[1.1] text-[#494c97] text-balance">
                One Stop Learning Course
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#494c97]/85 leading-relaxed max-w-xl mx-auto">
                Wadah kursus terpadu untuk anak usia 3–15 tahun di Kota Malang sejak 2015.
              </p>
              <div className="mt-7 flex justify-center">
                <PillActionButton
                  label="Free Trial Class"
                  variant="solid-primary"
                  onClick={() => openTrialModal('sempoa')}
                />
              </div>
            </div>

            {/* 5-Card Tilted Overlapping Hero Photo Collage (Pure Photos with 5-color borders) */}
            <div className="relative mt-12 md:mt-16">
              <SparkleDoodle
                color="#eda724"
                size={22}
                className="hidden md:block absolute right-[37%] -top-4 z-40"
              />
              <HeartOutlineDoodle className="hidden md:block absolute left-[22%] -top-4 z-40" />

              <div className="mx-auto flex max-w-[1060px] items-center justify-center px-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 items-center justify-items-center gap-3 md:gap-0 w-full">
                  {HERO_PHOTOS.map((photo, idx) => (
                    <div
                      key={photo.id}
                      className={`relative overflow-hidden rounded-[24px] bg-[#FFF9EB] shadow-[0_14px_34px_rgba(20,20,27,0.10)] w-full max-w-[215px] aspect-[3/4] ${
                        photo.frameClass
                      } ${photo.rotateClass} ${photo.zIndex} ${idx > 0 ? 'md:-ml-3' : ''} ${
                        idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                      }`}
                    >
                      <SafeImage
                        src={photo.image}
                        alt={photo.alt}
                        className="h-full w-full object-cover"
                        fallbackTitle="Dipa Learning Center"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WARM SUNNY ORANGE BANNER: KEUNGGULAN DIPA */}
        <section id="keunggulan-dipa" className="py-6 md:py-10">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="relative overflow-hidden rounded-[28px] bg-[#eda724] px-7 py-9 sm:px-10 sm:py-11 text-[#494c97] shadow-[0_14px_36px_rgba(237,167,36,0.22)]">
              <ConcentricArcs
                color="rgba(255,255,255,0.42)"
                className="pointer-events-none absolute top-0 left-0"
              />

              {/* 4 Keunggulan Dipa Pillars */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
                {DIPA_ADVANTAGES.map((adv, index) => (
                  <div
                    key={adv.id}
                    className={`${
                      index < DIPA_ADVANTAGES.length - 1
                        ? 'lg:pr-6 lg:border-r lg:border-[#272A5E]/15'
                        : ''
                    } ${index > 0 ? 'lg:pl-6' : ''}`}
                  >
                    <div
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-xs"
                      style={{
                        color: ADVANTAGE_ICON_COLORS[index % ADVANTAGE_ICON_COLORS.length],
                      }}
                    >
                      <AdvantageIcon iconKey={adv.iconKey} />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold leading-snug text-[#272A5E]">
                      {adv.title}
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#272A5E]/90 font-semibold">
                      {adv.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SPLIT FEATURE ("Cara Kami Membantu Anak Berkembang" - Ringkas & Spotlight) */}
        <section id="cara-membantu" className="py-12 md:py-16 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Clean Portrait with solid pure yellow (#f3f149) backdrop */}
              <div className="lg:col-span-5">
                <div className="relative max-w-[440px] w-full mx-auto lg:mx-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[28px] bg-[#f3f149] -rotate-3 translate-x-1 translate-y-2"
                  />
                  <div className="relative overflow-hidden rounded-[28px] bg-white border-[3px] border-white aspect-square shadow-[0_16px_40px_rgba(73,76,151,0.12)]">
                    <SafeImage
                      src={DIPA_IMAGES.mentor}
                      alt="Coach dan pembimbing akademik berpengalaman di Dipa Learning Center Malang"
                      className="h-full w-full object-cover"
                      fallbackTitle="Tim Coach Dipa"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Ringkas & Spotlight Latar Belakang + Visi & Misi + CTA */}
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-balance max-w-lg">
                  Cara Kami Membantu Anak Berkembang
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#494c97]/85 max-w-xl">
                  {DIPA_VISION_MISSION.backgroundSummary}
                </p>

                {/* Visi Spotlight — Solid Pure Yellow #f3f149 */}
                <div className="mt-5 rounded-2xl bg-[#f3f149] border-l-4 border-[#df0f31] px-5 py-4 shadow-[0_8px_24px_rgba(243,241,73,0.35)]">
                  <div className="font-display text-[11px] font-bold uppercase tracking-wider text-[#df0f31]">
                    Visi Dipa
                  </div>
                  <p className="mt-1 font-display text-base sm:text-[17px] font-bold text-[#494c97] leading-snug">
                    “{DIPA_VISION_MISSION.vision}”
                  </p>
                </div>

                {/* 3 Spotlight Misi Highlights cycling Red, Yellow, Blue-Gray */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {DIPA_VISION_MISSION.highlights.map((item, idx) => {
                    const accent = HIGHLIGHT_BADGE_COLORS[idx % HIGHLIGHT_BADGE_COLORS.length];
                    return (
                      <div
                        key={item.title}
                        className={`rounded-2xl bg-white border border-slate-200/80 ${accent.border} p-4 shadow-[0_4px_14px_rgba(20,20,27,0.04)]`}
                      >
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                          style={{ backgroundColor: accent.bg, color: accent.text }}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        <h3 className="mt-2.5 font-display text-sm font-bold text-[#494c97] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#494c97]/80">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7">
                  <PillActionButton
                    label="Free Trial Class"
                    variant="solid-primary"
                    onClick={() => openTrialModal('sempoa')}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TEMUKAN PROGRAM BELAJAR DI DIPA (7 Programs Horizontal Slider) */}
        <section id="program-dipa" className="py-12 md:py-16 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] max-w-md text-balance">
                Temukan Program Belajar di Dipa
              </h2>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollPrograms('left')}
                  aria-label="Geser daftar program ke kiri"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#494c97] hover:border-[#eda724] hover:bg-[#FFF9EB] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPrograms('right')}
                  aria-label="Geser daftar program ke kanan"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#494c97] hover:border-[#eda724] hover:bg-[#FFF9EB] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Scrollable 7 Programs Track */}
            <div
              ref={sliderRef}
              className="mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory py-6 px-2 no-scrollbar"
            >
              {DIPA_PROGRAMS.map((program, index) => (
                <div
                  key={program.id}
                  className="relative shrink-0 w-[250px] sm:w-[270px] snap-start flex"
                >
                  {index === 2 && (
                    <HeartOutlineDoodle className="hidden lg:block absolute -top-5 left-6 z-20" />
                  )}

                  <button
                    type="button"
                    onClick={() => openProgramDetail(program.id)}
                    aria-label={`Pelajari program ${program.name}`}
                    className={`group flex flex-col w-full overflow-hidden rounded-[26px] bg-white shadow-[0_12px_30px_rgba(20,20,27,0.08)] transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#eda724] ${
                      PROGRAM_FRAME_COLORS[index % PROGRAM_FRAME_COLORS.length]
                    } ${FEATURE_TILT_CLASSES[index % FEATURE_TILT_CLASSES.length]}`}
                  >
                    <div className="w-full aspect-[4/3.1] overflow-hidden bg-slate-100 shrink-0">
                      <SafeImage
                        src={program.image}
                        alt={program.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        style={{ objectPosition: program.objectPosition || 'center' }}
                        fallbackTitle={program.name}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 bg-white">
                      <div>
                        <div className="font-display text-[11px] font-bold uppercase tracking-wider text-[#df0f31]">
                          {program.ageRange}
                        </div>
                        <div className="mt-1 font-display text-[17px] font-bold leading-snug text-[#494c97]">
                          {program.name}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#494c97]/80">
                          {program.shortDesc}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 font-display text-xs font-bold text-[#eda724] group-hover:underline">
                        Lihat detail program →
                      </div>
                    </div>
                  </button>

                  {index === 0 && (
                    <ConcentricArcs
                      color="rgba(237,167,36,0.5)"
                      className="hidden lg:block pointer-events-none absolute -bottom-7 right-2 -z-10 rotate-180"
                    />
                  )}
                  {index === 3 && (
                    <SparkleDoodle
                      color="#df0f31"
                      size={16}
                      className="hidden lg:block absolute -bottom-3 left-3 z-20"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ACARA & LOMBA DIPA (Solid Vibrant Dipa Yellow #f3f149 + Crisp White Cards) */}
        <section id="acara" className="py-14 md:py-18 bg-[#f3f149]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-balance">
                  Acara &amp; Lomba Dipa
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#494c97]/90 max-w-xl">
                  Beragam ajang perlombaan dan kegiatan berkala untuk melatih mental juara serta
                  kepercayaan diri siswa.
                </p>
              </div>
              <PillActionButton
                label="Tanya Jadwal Acara"
                variant="solid-white"
                onClick={() => setContactModalOpen(true)}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {DIPA_EVENTS.map((evt, index) => (
                <article
                  key={evt.id}
                  className={`rounded-[24px] bg-white border border-white ${
                    EVENT_TOP_COLORS[index % EVENT_TOP_COLORS.length]
                  } overflow-hidden flex flex-col justify-between shadow-[0_12px_28px_rgba(73,76,151,0.10)]`}
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={evt.image}
                        alt={evt.imageAlt}
                        className="h-full w-full object-cover"
                        fallbackTitle={evt.category}
                      />
                    </div>
                    <div className="p-6 pb-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#df0f31]">
                        <span>{evt.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#494c97]/80">
                          <Calendar className="h-3.5 w-3.5" />
                          {evt.schedule}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#494c97]">
                        {evt.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#494c97]/85">
                        {evt.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-2 text-xs text-[#494c97]/80 border-t border-slate-100 mt-4">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-[#eda724] shrink-0" />
                      {evt.location}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRESTASI SISWA DIPA */}
        <section id="prestasi" className="py-12 md:py-16 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-balance">
                  Prestasi Siswa Dipa
                </h2>
                <p className="mt-2 text-sm text-[#494c97]/80 max-w-xl">
                  Pencapaian siswa-siswi Dipa Learning Center Malang di berbagai kompetisi
                  regional, kota, dan nasional.
                </p>
              </div>
              <PillActionButton
                label="Free Trial Class"
                variant="solid-primary"
                onClick={() => openTrialModal('sempoa')}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {DIPA_ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  className="rounded-[24px] bg-white border border-slate-200 border-t-4 p-7 flex flex-col justify-between shadow-[0_8px_22px_rgba(20,20,27,0.04)]"
                  style={{ borderTopColor: ach.highlightColor }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl shrink-0 shadow-xs"
                        style={{
                          backgroundColor: ach.highlightColor,
                          color:
                            ach.highlightColor === '#494c97' || ach.highlightColor === '#df0f31'
                              ? '#FFFFFF'
                              : '#272A5E',
                        }}
                      >
                        <Trophy className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold text-[#494c97]/85">
                        {ach.program} · {ach.level}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#494c97]">
                      {ach.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#494c97]/85">
                      {ach.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS ("Cerita Sukses dari Orang Tua") */}
        <section id="testimoni" className="py-12 md:py-16 bg-[#F9F6EE] border-t border-stone-200/70">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] max-w-md text-balance">
                Cerita Sukses dari Orang Tua
              </h2>

              <div>
                <PillActionButton
                  label="Lihat Testimoni"
                  onClick={() => setTestimonialsOpen(true)}
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {topTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[24px] bg-white border border-amber-200/70 p-7 flex flex-col justify-between shadow-[0_8px_24px_rgba(20,20,27,0.03)]"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <AvatarBadge
                        bg={item.avatarBg}
                        accent={item.avatarAccent}
                        initials={item.initials}
                        size={48}
                      />
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#494c97]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#494c97]/80">{item.role}</p>
                        <div className="mt-1 flex items-center gap-0.5 text-[#eda724]">
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-[13px] leading-[1.7] text-[#494c97]/85">{item.quote}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. 3 LOKASI BELAJAR DI KOTA MALANG */}
        <section id="cabang" className="py-14 md:py-20 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-center text-balance">
              3 Lokasi Belajar di Kota Malang
            </h2>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {DIPA_BRANCHES.map((branch) => (
                <article
                  key={branch.id}
                  className="rounded-[22px] bg-white border border-slate-200/80 border-t-4 p-6 flex flex-col justify-between shadow-[0_8px_24px_rgba(20,20,27,0.04)]"
                  style={{ borderTopColor: branch.badgeColor }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0"
                        style={{
                          backgroundColor: branch.badgeColor,
                          color: branch.badgeTextColor,
                        }}
                      >
                        <MapPin className="h-5 w-5" />
                      </div>

                      <a
                        href={branch.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display inline-flex items-center gap-1.5 rounded-full bg-[#FFF9EB] px-3 py-1.5 text-xs font-semibold text-[#494c97] hover:bg-[#eda724] transition-colors whitespace-nowrap"
                      >
                        <Navigation className="h-3 w-3 text-[#494c97]" />
                        <span>Rute Maps</span>
                      </a>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#494c97]">
                      {branch.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-[#494c97]">
                      {branch.shortAddress}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#494c97]/85">
                      {branch.mapsAreaLabel}
                    </p>
                    <p className="mt-2 text-xs text-[#494c97]/80">{branch.hours}</p>
                    {branch.note && (
                      <p className="mt-1 text-xs font-bold text-[#eda724]">{branch.note}</p>
                    )}

                    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-[#FFF9EB] h-[185px]">
                      <iframe
                        title={`Peta lokasi ${branch.name}`}
                        src={`https://maps.google.com/maps?q=${branch.mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <a
                      href={branch.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex items-center justify-center gap-2 rounded-full bg-[#eda724] px-4 py-2.5 text-xs font-bold text-[#272A5E] hover:bg-[#dc9616] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#494c97] hover:border-[#eda724] hover:bg-[#FFF9EB] transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. LATEST BLOG AND NEWS ("Artikel & Kegiatan Terbaru Kami" - Solid Vibrant Yellow #f3f149) */}
        <section id="artikel" className="py-14 md:py-18 bg-[#f3f149]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-center max-w-md mx-auto text-balance">
              Artikel &amp; Kegiatan Terbaru Kami
            </h2>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              {/* Featured Left Article in crisp White Card */}
              <article className="lg:col-span-6 rounded-[24px] bg-white p-6 flex flex-col justify-between shadow-[0_12px_30px_rgba(73,76,151,0.10)]">
                <div>
                  <div className="overflow-hidden rounded-[18px] bg-slate-100 border-2 border-[#eda724] aspect-[16/10]">
                    <SafeImage
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      className="h-full w-full object-cover"
                      fallbackTitle={featuredArticle.category}
                    />
                  </div>
                  <div className="mt-4 font-display text-xs font-bold uppercase tracking-wider text-[#df0f31]">
                    {featuredArticle.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-snug text-[#494c97]">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#494c97]/80">
                    {featuredArticle.excerpt}
                  </p>
                </div>
                <div className="mt-5">
                  <PillActionButton
                    label="Baca Artikel"
                    onClick={() => setActiveArticle(featuredArticle)}
                  />
                </div>
              </article>

              {/* Right 2 Stacked Articles in crisp White Cards */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                {secondaryArticles.map((article, idx) => (
                  <article
                    key={article.id}
                    className="rounded-[24px] bg-white p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center shadow-[0_12px_30px_rgba(73,76,151,0.10)]"
                  >
                    <div
                      className={`sm:col-span-5 overflow-hidden rounded-[18px] bg-slate-100 border-2 ${
                        idx === 0 ? 'border-[#df0f31]' : 'border-[#494c97]'
                      } aspect-[4/3.1]`}
                    >
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="h-full w-full object-cover"
                        fallbackTitle={article.category}
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <div className="font-display text-[11px] font-bold uppercase tracking-wider text-[#df0f31]">
                        {article.category}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#494c97]">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#494c97]/80">
                        {article.excerpt}
                      </p>
                      <div className="mt-4">
                        <PillActionButton
                          label="Baca Artikel"
                          onClick={() => setActiveArticle(article)}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. FAQ ("Pertanyaan yang Sering Ditanyakan") */}
        <section id="faq" className="py-12 md:py-16 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[920px] px-6">
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.16] text-[#494c97] text-balance">
                Pertanyaan yang Sering Ditanyakan
              </h2>
              <p className="mt-2.5 text-sm text-[#494c97]/80 max-w-xl mx-auto">
                Informasi lengkap seputar free trial class, sistem kelas semi private, usia siswa,
                laporan belajar, dan fasilitas cabang Dipa Learning Center.
              </p>
            </div>

            <div className="mt-9 space-y-3.5">
              {DIPA_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border-2 transition-colors ${
                      isOpen
                        ? 'border-[#eda724] bg-[#f3f149]'
                        : 'border-slate-200 bg-white hover:border-[#eda724]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-[17px] font-bold text-[#494c97] leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-[#eda724] text-[#272A5E] rotate-180'
                            : 'bg-[#f3f149] text-[#494c97]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm font-medium leading-relaxed text-[#494c97]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <PillActionButton
                label="Free Trial Class"
                variant="solid-primary"
                onClick={() => openTrialModal('sempoa')}
              />
              <PillActionButton
                label="Hubungi Kami"
                onClick={() => setContactModalOpen(true)}
              />
            </div>
          </div>
        </section>

        {/* 11. BOTTOM 3-COLUMN CTA BENTO COLLAGE */}
        <section className="py-10 md:py-16 bg-[#F9F6EE]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              {/* Left Wide Classroom Photo */}
              <div className="md:col-span-5 overflow-hidden rounded-[26px] bg-slate-100 min-h-[250px] md:h-[310px]">
                <SafeImage
                  src={DIPA_IMAGES.classroom}
                  alt="Siswa mengangkat tangan penuh semangat saat belajar bersama coach di Dipa Learning Center"
                  className="h-full w-full object-cover"
                  fallbackTitle="Kelas Interaktif Dipa"
                />
              </div>

              {/* Center Solid Pure Dipa Yellow (#f3f149) CTA Card */}
              <div className="md:col-span-4 relative overflow-hidden rounded-[26px] bg-[#f3f149] p-7 flex flex-col justify-between min-h-[250px] md:h-[310px] shadow-[0_12px_30px_rgba(243,241,73,0.35)]">
                <ConcentricArcs
                  color="rgba(255,255,255,0.65)"
                  className="pointer-events-none absolute top-0 right-0 rotate-90"
                />

                <div className="relative z-10">
                  <div className="flex items-center -space-x-2.5">
                    {TEACHER_AVATARS.map((av, index) => (
                      <AvatarBadge
                        key={index}
                        bg={av.bg}
                        accent={av.accent}
                        initials={av.initials}
                        size={38}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs font-bold text-[#494c97] max-w-[210px] leading-snug">
                    Didukung coach terlatih &amp; ramah anak di 3 cabang Malang
                  </p>
                </div>

                <div className="relative z-10 mt-5">
                  <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#494c97]">
                    Mulai Perjalanan Belajar Anak Anda Hari Ini!
                  </h2>
                  <div className="mt-5">
                    <PillActionButton
                      label="Hubungi Kami"
                      variant="solid-white"
                      onClick={() => setContactModalOpen(true)}
                    />
                  </div>
                </div>
              </div>

              {/* Right Tall Art Photo */}
              <div className="md:col-span-3 overflow-hidden rounded-[26px] bg-slate-100 min-h-[250px] md:h-[310px]">
                <SafeImage
                  src={DIPA_IMAGES.rainbowArt}
                  alt="Anak tersenyum memamerkan karya lukisan di kelas Rainbow Art Dipa Learning Center"
                  className="h-full w-full object-cover object-top"
                  fallbackTitle="Rainbow Art"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="pt-12 pb-10 bg-white border-t border-stone-200/70">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
            {/* Brand Column with official Dipa Logo only */}
            <div className="lg:col-span-3">
              <a href="#beranda" aria-label="Dipa Learning Center" className="inline-block">
                <DipaLogoMark className="h-16 w-auto" />
              </a>
              <p className="mt-3.5 text-xs leading-relaxed text-[#494c97]/80 max-w-[260px]">
                Bimbel untuk anak usia 3–15 tahun di Kota Malang sejak 2015. Terdaftar resmi di LKP
                Kota Malang.
              </p>
              <a
                href="mailto:dipalearningcenter@gmail.com"
                className="mt-3 inline-block text-xs font-semibold text-[#eda724] hover:underline"
              >
                dipalearningcenter@gmail.com
              </a>
            </div>

            {/* Links Col 1: All 7 Programs */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-[#494c97]">Program</h3>
              <ul className="mt-3.5 space-y-2 text-xs text-[#494c97]/80">
                {DIPA_PROGRAMS.map((program) => (
                  <li key={program.id}>
                    <button
                      type="button"
                      onClick={() => openProgramDetail(program.id)}
                      className="text-left hover:text-[#eda724] transition-colors cursor-pointer"
                    >
                      {program.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links Col 2: Cabang Malang (branch contacts only, no Free Trial Class link) */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-[#494c97]">Cabang Malang</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#494c97]/80">
                {DIPA_BRANCHES.map((branch) => (
                  <li key={branch.id}>
                    <a
                      href={branch.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#eda724] transition-colors tabular-nums"
                    >
                      {branch.whatsappDisplay} ({branch.name.replace('Cabang ', 'TC ')})
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links Col 3: Menu */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-[#494c97]">Menu</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#494c97]/80">
                <li>
                  <a href="#acara" className="hover:text-[#eda724] transition-colors">
                    Acara
                  </a>
                </li>
                <li>
                  <a href="#prestasi" className="hover:text-[#eda724] transition-colors">
                    Prestasi
                  </a>
                </li>
                <li>
                  <a href="#artikel" className="hover:text-[#eda724] transition-colors">
                    Artikel
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#eda724] transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#testimoni" className="hover:text-[#eda724] transition-colors">
                    Testimoni
                  </a>
                </li>
              </ul>
            </div>

            {/* Links Col 4: Ikuti Kami (TikTok, Instagram, YouTube) */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-[#494c97]">Ikuti Kami</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#494c97]/85">
                <li>
                  <a
                    href="https://www.tiktok.com/@dipalearningcenter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#eda724] transition-colors"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f3f149] text-[#494c97] shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.8a8.28 8.28 0 0 0 4.76 1.5V6.85a4.85 4.85 0 0 1-1-.16Z" />
                      </svg>
                    </span>
                    <span className="font-semibold">TikTok</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/dipalearningcenter/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#eda724] transition-colors"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#eda724] text-[#272A5E] shrink-0">
                      <Instagram className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold">Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@dipalearningcenter-s3j"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#eda724] transition-colors"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#df0f31] text-white shrink-0">
                      <Youtube className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold">YouTube</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#494c97]/80">
            <p>© 2026 Dipa Learning Center. Seluruh Hak Cipta Dilindungi.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalType('terms')}
                className="hover:text-[#494c97] transition-colors cursor-pointer"
              >
                Syarat &amp; Ketentuan
              </button>
              <button
                type="button"
                onClick={() => setLegalType('privacy')}
                className="hover:text-[#494c97] transition-colors cursor-pointer"
              >
                Kebijakan Privasi
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP WIDGET (Bottom-Right Corner) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {waPopoverOpen && (
          <div className="w-[300px] rounded-2xl bg-white p-4 shadow-[0_16px_44px_rgba(20,20,27,0.18)] border border-amber-200/80">
            <div className="flex items-center justify-between pb-2.5 border-b border-amber-100">
              <div>
                <div className="font-display text-sm font-bold text-[#494c97]">
                  WhatsApp Cabang Dipa
                </div>
                <div className="text-[11px] text-[#494c97]/80">
                  Pilih cabang untuk chat langsung
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWaPopoverOpen(false)}
                aria-label="Tutup daftar WhatsApp cabang"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {DIPA_BRANCHES.map((branch) => (
                <a
                  key={branch.id}
                  href={branch.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-[#FFFDF7] border border-amber-200/70 px-3 py-2.5 hover:border-[#25D366] hover:bg-[#25D366]/5 transition-colors"
                >
                  <div>
                    <div className="text-xs font-bold text-[#494c97]">
                      {branch.name.replace('Cabang ', 'TC ')}
                    </div>
                    <div className="text-[11px] font-semibold text-[#eda724] tabular-nums">
                      {branch.whatsappDisplay}
                    </div>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shrink-0">
                    <MessageCircle className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWaPopoverOpen((prev) => !prev)}
          aria-expanded={waPopoverOpen}
          aria-label="Chat WhatsApp per Cabang Dipa Learning Center"
          className="font-display inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] hover:bg-[#1FB858] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageCircle className="h-5 w-5 fill-current" />
          <span>WhatsApp</span>
        </button>
      </div>

      {/* Interactive Modals */}
      <ContactBranchesModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        onOpenTrial={() => openTrialModal('sempoa')}
      />
      <TrialBookingModal
        isOpen={trialOpen}
        initialProgramId={trialProgramId}
        onClose={() => setTrialOpen(false)}
      />
      <ProgramsModal
        isOpen={programsOpen}
        initialProgramId={selectedProgramId}
        onClose={() => setProgramsOpen(false)}
        onBookProgram={(progId) => openTrialModal(progId)}
      />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenTrial={() => openTrialModal('sempoa')}
      />
      <TestimonialsModal
        isOpen={testimonialsOpen}
        onClose={() => setTestimonialsOpen(false)}
      />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
