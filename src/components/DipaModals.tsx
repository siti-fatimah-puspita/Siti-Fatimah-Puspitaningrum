import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  MapPin,
  Phone,
  ArrowUpRight,
  Star,
  Calendar,
  Clock,
  MessageCircle,
} from 'lucide-react';
import {
  DIPA_PROGRAMS,
  DIPA_BRANCHES,
  DIPA_TESTIMONIALS,
  DipaProgram,
  DipaArticle,
} from '../data/dipaData';
import { SafeImage, AvatarBadge } from './DipaDecorations';

interface ContactBranchesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTrial: () => void;
}

export function ContactBranchesModal({
  isOpen,
  onClose,
  onOpenTrial,
}: ContactBranchesModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-branches-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-amber-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup informasi kontak"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="contact-branches-title"
          className="font-display text-2xl font-bold tracking-tight text-[#494c97] pr-10"
        >
          Hubungi Cabang Dipa Learning Center
        </h2>
        <p className="mt-1.5 text-sm text-[#494c97]/80">
          Pilih cabang terdekat di Kota Malang untuk informasi jadwal kursus atau konsultasi
          langsung via WhatsApp.
        </p>

        <div className="mt-6 space-y-3.5">
          {DIPA_BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="rounded-2xl border border-amber-200/70 bg-[#FFFDF7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: branch.badgeColor }}
                  />
                  <h3 className="font-display text-base font-bold text-[#494c97]">
                    {branch.name.replace('Cabang ', 'TC ')}
                  </h3>
                </div>
                <div className="mt-1 font-display text-lg font-extrabold text-[#df0f31] tabular-nums">
                  {branch.whatsappDisplay}
                </div>
                <p className="mt-1 text-xs text-[#494c97]/80 flex items-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#eda724] shrink-0 mt-0.5" />
                  <span>{branch.shortAddress}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`tel:${branch.whatsappDisplay.replace(/-/g, '')}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#494c97] hover:border-[#eda724] hover:bg-[#FFF9EB] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Telepon</span>
                </a>
                <a
                  href={branch.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#eda724] px-4 py-2 text-xs font-bold text-[#494c97] hover:bg-[#dc9616] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-amber-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#494c97]/80">
            Atau langsung jadwalkan sesi percobaan gratis
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTrial();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#eda724] px-5 py-2 text-xs font-semibold text-[#272A5E] hover:bg-[#dc9616] transition-colors cursor-pointer"
          >
            <span>Daftar Free Trial Class</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface TrialBookingModalProps {
  isOpen: boolean;
  initialProgramId?: string;
  onClose: () => void;
}

interface TrialProgramOption {
  id: string;
  name: string;
  subtitle: string;
}

const TRIAL_PROGRAM_OPTIONS: TrialProgramOption[] = [
  { id: 'sempoa-sip', name: 'Sempoa SIP', subtitle: 'Usia 3–12 th' },
  { id: 'baca-tulis-sip', name: 'Baca Tulis SIP', subtitle: 'Usia 4–6 th' },
  { id: 'eye-level-matematika', name: 'Eye Level Matematika', subtitle: 'Usia 4–15 th' },
  { id: 'eye-level-english', name: 'Eye Level English', subtitle: 'Usia 3–15 th' },
  { id: 'smarter-english', name: 'Smarter English', subtitle: 'Usia 5–15 th' },
  { id: 'rainbow-art', name: 'Rainbow Art', subtitle: 'Usia 3–12 th' },
  { id: 'splash', name: 'Splash', subtitle: 'Usia 5–12 th · Sawojajar & Sukun' },
];

function mapInitialProgramToTrialId(programId?: string): string {
  switch (programId) {
    case 'calistung':
      return 'baca-tulis-sip';
    case 'math-eye-level':
      return 'eye-level-matematika';
    case 'english-eye-level':
      return 'eye-level-english';
    case 'smarter-english':
      return 'smarter-english';
    case 'rainbow-art':
      return 'rainbow-art';
    case 'splash':
      return 'splash';
    case 'sempoa':
    default:
      return 'sempoa-sip';
  }
}

export function TrialBookingModal({
  isOpen,
  initialProgramId = 'sempoa',
  onClose,
}: TrialBookingModalProps) {
  const [childName, setChildName] = useState('');
  const [gradeClass, setGradeClass] = useState('');
  const [childAge, setChildAge] = useState('6');
  const [schoolOrigin, setSchoolOrigin] = useState('');
  const [branchId, setBranchId] = useState('sawojajar');
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>(['sempoa-sip']);
  const [trialDate, setTrialDate] = useState('');
  const [trialTime, setTrialTime] = useState('15:00');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedPrograms([mapInitialProgramToTrialId(initialProgramId)]);
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialProgramId]);

  if (!isOpen) return null;

  const selectedBranch = DIPA_BRANCHES.find((b) => b.id === branchId) || DIPA_BRANCHES[0];

  const toggleProgram = (id: string) => {
    setError('');
    setSelectedPrograms((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const selectedProgramLabels = TRIAL_PROGRAM_OPTIONS.filter((opt) =>
    selectedPrograms.includes(opt.id)
  ).map((opt) => opt.name);

  const hasSplashSelected = selectedPrograms.includes('splash');
  const isDinoyoWithSplash = hasSplashSelected && branchId === 'dinoyo';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (childName.trim().length < 2) {
      setError('Mohon masukkan nama ananda.');
      return;
    }
    if (gradeClass.trim().length < 1) {
      setError('Mohon masukkan kelas ananda.');
      return;
    }
    if (schoolOrigin.trim().length < 2) {
      setError('Mohon masukkan asal sekolah ananda.');
      return;
    }
    if (selectedPrograms.length === 0) {
      setError('Mohon pilih minimal 1 program trial (maksimal 2 program).');
      return;
    }
    if (isDinoyoWithSplash) {
      setError('Program Splash hanya tersedia di Cabang Sawojajar dan Cabang Sukun.');
      return;
    }
    if (!trialDate) {
      setError('Mohon pilih hari/tanggal trial.');
      return;
    }
    if (!trialTime) {
      setError('Mohon pilih pukul trial.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Halo Dipa Learning Center (${selectedBranch.name}), saya ingin mendaftarkan Free Trial Class:\n` +
      `• Nama Anak: ${childName}\n` +
      `• Kelas / Usia: ${gradeClass} (${childAge} tahun)\n` +
      `• Asal Sekolah: ${schoolOrigin}\n` +
      `• Program Trial: ${selectedProgramLabels.join(' & ')}\n` +
      `• Jadwal Trial: ${trialDate} pukul ${trialTime} WIB`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-amber-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <h2
              id="trial-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#494c97] pr-10"
            >
              Daftar Free Trial Class
            </h2>
            <p className="mt-1.5 text-sm text-[#494c97]/80">
              Isi data berikut untuk menjadwalkan sesi free trial class (bisa pilih hingga 2
              program) bagi ananda.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="child-name"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Nama Anak
                  </label>
                  <input
                    id="child-name"
                    type="text"
                    placeholder="Contoh: Nadia Putri"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#494c97] placeholder:text-slate-400 focus:border-[#eda724] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="child-grade"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Kelas
                  </label>
                  <input
                    id="child-grade"
                    type="text"
                    placeholder="Contoh: TK B / SD Kelas 2"
                    value={gradeClass}
                    onChange={(e) => setGradeClass(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#494c97] placeholder:text-slate-400 focus:border-[#eda724] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="child-age"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Usia
                  </label>
                  <select
                    id="child-age"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#494c97] focus:border-[#eda724] focus:outline-none tabular-nums"
                  >
                    {Array.from({ length: 13 }, (_, idx) => idx + 3).map((age) => (
                      <option key={age} value={String(age)}>
                        {age} tahun
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="school-origin"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Asal Sekolah
                  </label>
                  <input
                    id="school-origin"
                    type="text"
                    placeholder="Contoh: SDN Sawojajar 1"
                    value={schoolOrigin}
                    onChange={(e) => setSchoolOrigin(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#494c97] placeholder:text-slate-400 focus:border-[#eda724] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="branch-select"
                  className="block text-xs font-bold text-[#494c97] mb-1.5"
                >
                  Cabang
                </label>
                <select
                  id="branch-select"
                  value={branchId}
                  onChange={(e) => {
                    setBranchId(e.target.value);
                    setError('');
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#494c97] focus:border-[#eda724] focus:outline-none"
                >
                  {DIPA_BRANCHES.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#494c97]">
                    Program Trial (Pilih maks. 2)
                  </span>
                  <span className="text-xs font-bold text-[#eda724] tabular-nums">
                    {selectedPrograms.length}/2 dipilih
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRIAL_PROGRAM_OPTIONS.map((prog) => {
                    const isSelected = selectedPrograms.includes(prog.id);
                    const isDisabled = !isSelected && selectedPrograms.length >= 2;

                    return (
                      <button
                        key={prog.id}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => toggleProgram(prog.id)}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#eda724] bg-[#FFF9EB] shadow-xs cursor-pointer'
                            : isDisabled
                              ? 'border-slate-200 bg-slate-50 opacity-55 cursor-not-allowed'
                              : 'border-slate-200 bg-white hover:border-[#eda724]/70 hover:bg-[#FFFDF7] cursor-pointer'
                        }`}
                      >
                        <div>
                          <div className="font-display text-sm font-bold text-[#494c97]">
                            {prog.name}
                          </div>
                          <div className="text-[11px] text-[#494c97]/75">{prog.subtitle}</div>
                        </div>
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#eda724] text-[#272A5E]'
                              : 'border border-slate-300 bg-white text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2 text-xs text-[#494c97]/80">
                  <span className="font-bold">Info:</span> Program Splash khusus tersedia di Cabang
                  Sawojajar dan Cabang Sukun.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="trial-date"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Hari/Tanggal Trial
                  </label>
                  <input
                    id="trial-date"
                    type="date"
                    value={trialDate}
                    onChange={(e) => setTrialDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#494c97] focus:border-[#eda724] focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="trial-time"
                    className="block text-xs font-bold text-[#494c97] mb-1.5"
                  >
                    Pukul Trial
                  </label>
                  <input
                    id="trial-time"
                    type="time"
                    value={trialTime}
                    onChange={(e) => setTrialTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#494c97] focus:border-[#eda724] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-[#df0f31] bg-[#df0f31]/10 border border-[#df0f31]/30 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#eda724] px-6 py-2.5 text-sm font-semibold text-[#272A5E] hover:bg-[#dc9616] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Daftar Free Trial Class</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f3f149] text-[#494c97]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-[#494c97]">
              Jadwal Free Trial Class Tercatat
            </h3>
            <p className="mt-2 text-sm text-[#494c97]/80 max-w-md mx-auto">
              Pendaftaran untuk ananda{' '}
              <span className="font-bold text-[#494c97]">
                {childName} ({gradeClass}, {childAge} tahun — {schoolOrigin})
              </span>{' '}
              pada program{' '}
              <span className="font-bold text-[#494c97]">{selectedProgramLabels.join(' & ')}</span>{' '}
              di <span className="font-bold text-[#494c97]">{selectedBranch.name}</span> tanggal{' '}
              <span className="tabular-nums font-semibold">{trialDate}</span> pukul{' '}
              <span className="tabular-nums font-semibold">{trialTime}</span> siap dikonfirmasi via
              WhatsApp admin cabang.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${selectedBranch.whatsappLink}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#eda724] px-5 py-2.5 text-sm font-bold text-[#272A5E] hover:bg-[#dc9616] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Kirim ke WhatsApp {selectedBranch.name}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#494c97] hover:border-[#eda724] transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ProgramsModalProps {
  isOpen: boolean;
  initialProgramId?: string;
  onClose: () => void;
  onBookProgram: (programId: string) => void;
}

export function ProgramsModal({
  isOpen,
  initialProgramId = 'sempoa',
  onClose,
  onBookProgram,
}: ProgramsModalProps) {
  const [activeId, setActiveId] = useState(initialProgramId);

  useEffect(() => {
    if (isOpen && initialProgramId) {
      setActiveId(initialProgramId);
    }
  }, [isOpen, initialProgramId]);

  if (!isOpen) return null;

  const activeProgram: DipaProgram =
    DIPA_PROGRAMS.find((p) => p.id === activeId) || DIPA_PROGRAMS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="programs-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup daftar program"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F9F6EE] text-[#494c97] hover:bg-[#eda724] hover:text-[#272A5E] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="programs-modal-title"
          className="font-display text-2xl font-bold tracking-tight text-[#494c97] pr-10"
        >
          7 Program Belajar Anak Terpadu
        </h2>
        <p className="mt-1.5 text-sm text-[#494c97]/80">
          Pilih program di bawah untuk melihat tujuan belajar, materi per jenjang, pembentukan
          karakter, dan hasil nyatanya.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {DIPA_PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => setActiveId(program.id)}
              className={`font-display px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeId === program.id
                  ? 'bg-[#eda724] text-[#272A5E] shadow-xs'
                  : 'bg-[#F9F6EE] text-[#494c97] hover:bg-[#f3f149]'
              }`}
            >
              {program.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-4 overflow-hidden rounded-2xl bg-[#F9F6EE] border-2 border-[#f3f149] min-h-[220px]">
            <SafeImage
              src={activeProgram.image}
              alt={activeProgram.imageAlt}
              className="h-full w-full object-cover"
              style={{ objectPosition: activeProgram.objectPosition || 'center' }}
              fallbackTitle={activeProgram.name}
            />
          </div>

          <div className="md:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-[#f3f149] px-2.5 py-0.5 text-[#494c97]">
                  {activeProgram.ageRange}
                </span>
                <span className="text-[#df0f31]">{activeProgram.branches.join(' · ')}</span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#494c97]">
                {activeProgram.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#494c97]/85">
                {activeProgram.fullDesc}
              </p>

              {/* 2x2 Scannable Curriculum Summary Grid */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProgram.highlights.map((item, idx) => {
                  const colonIdx = item.indexOf(':');
                  const label = colonIdx > 0 && colonIdx < 32 ? item.slice(0, colonIdx) : '';
                  const body = label ? item.slice(colonIdx + 1).trim() : item;
                  const topColors = ['#eda724', '#df0f31', '#494c97', '#f3f149'];
                  const topColor = topColors[idx % topColors.length];
                  return (
                    <div
                      key={item}
                      className="rounded-xl bg-[#F9F6EE] border border-stone-200/80 border-t-[3px] p-3.5"
                      style={{ borderTopColor: topColor }}
                    >
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          style={{ color: topColor === '#f3f149' ? '#eda724' : topColor }}
                        />
                        {label && (
                          <span className="font-display text-xs font-bold text-[#494c97]">
                            {label}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#494c97]/85">{body}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#494c97]/80">
                Kelas semi private maksimal 6 anak · Tersedia opsi online
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookProgram(activeProgram.id);
                }}
                className="font-display inline-flex items-center gap-2 rounded-full bg-[#eda724] px-5 py-2.5 text-sm font-bold text-[#272A5E] hover:bg-[#dc9616] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <span>Free Trial Class</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ArticleModalProps {
  article: DipaArticle | null;
  onClose: () => void;
  onOpenTrial: () => void;
}

export function ArticleModal({ article, onClose, onOpenTrial }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-amber-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-[#494c97]/80 pr-10">
          <span className="font-semibold text-[#df0f31]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {article.date}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <h2
          id="article-modal-title"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-[#494c97]"
        >
          {article.title}
        </h2>

        <div className="mt-5 overflow-hidden rounded-2xl aspect-[16/9] bg-[#FFF9EB]">
          <SafeImage
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover"
            fallbackTitle={article.category}
          />
        </div>

        <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#494c97]/85">
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-amber-100 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#494c97]/80">
            Ingin mencoba metode belajar Dipa Learning Center di Malang?
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTrial();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#eda724] px-5 py-2 text-xs font-semibold text-[#272A5E] hover:bg-[#dc9616] transition-colors cursor-pointer"
          >
            <span>Free Trial Class</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="testimonials-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-amber-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup testimoni"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="testimonials-modal-title"
          className="font-display text-2xl font-bold text-[#494c97] pr-10"
        >
          Cerita Sukses Orang Tua &amp; Siswa
        </h2>
        <p className="mt-1.5 text-sm text-[#494c97]/80">
          Pengalaman nyata keluarga di Kota Malang bersama Dipa Learning Center.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DIPA_TESTIMONIALS.map((item) => (
            <div key={item.id} className="rounded-2xl bg-[#FFF9EB] p-5">
              <div className="flex items-center gap-3">
                <AvatarBadge
                  bg={item.avatarBg}
                  accent={item.avatarAccent}
                  initials={item.initials}
                  size={44}
                />
                <div>
                  <div className="text-sm font-bold text-[#494c97]">{item.name}</div>
                  <div className="text-xs text-[#494c97]/80">{item.role}</div>
                  <div className="mt-1 flex items-center gap-0.5 text-[#eda724]">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-xs leading-relaxed text-[#494c97]/85">{item.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LegalModal({
  type,
  onClose,
}: {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}) {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-amber-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9EB] text-[#494c97] hover:bg-[#eda724] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-xl font-bold text-[#494c97]">
          {type === 'terms' ? 'Syarat & Ketentuan Pendaftaran' : 'Kebijakan Privasi Data Siswa'}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#494c97]/80">
          {type === 'terms' ? (
            <>
              <p>
                Pendaftaran Free Trial Class maupun kelas reguler di Dipa Learning Center berlaku
                untuk siswa usia 3–15 tahun di cabang TC Sawojajar, TC Dinoyo, TC Sukun, serta
                kelas online semi private.
              </p>
              <p>
                Jadwal kelas akan disesuaikan bersama koordinator masing-masing cabang agar siswa
                mendapatkan pendampingan optimal maksimal 6 anak per kelas.
              </p>
            </>
          ) : (
            <>
              <p>
                Data orang tua dan siswa yang dikirimkan melalui formulir konsultasi hanya
                digunakan untuk penjadwalan Free Trial Class, informasi kurikulum, dan laporan
                perkembangan belajar siswa.
              </p>
              <p>
                Dipa Learning Center menjaga kerahasiaan kontak keluarga dan tidak membagikan data
                kepada pihak ketiga tanpa izin orang tua.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
