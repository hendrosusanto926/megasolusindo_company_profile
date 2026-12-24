'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

import { Project } from '@/data/site';
import { cn } from '@/lib/utils';

type ProjectModalProps = {
  project: Project;
  open: boolean;
  onClose: () => void;
};

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/78 px-4 py-6 backdrop-blur-md"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-deep text-paper shadow-[0_40px_140px_rgba(0,0,0,0.5)]"
            initial={reducedMotion ? false : { y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { y: 18, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-paper transition hover:border-mint/35 hover:bg-white/[0.1]"
              aria-label="Tutup detail proyek"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid max-h-[92vh] overflow-y-auto lg:grid-cols-[0.96fr_1.04fr]">
              <div className="relative min-h-[360px] lg:min-h-full">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.06)_0%,rgba(8,19,15,0.58)_36%,rgba(8,19,15,0.94)_100%)]" />
                <div className="absolute inset-0 bg-hero-grid bg-[length:54px_54px] opacity-[0.14]" />

                <div className="absolute left-6 top-6 z-10 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-paper/72 backdrop-blur-md">
                  Project {String(project.index).padStart(2, '0')}
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-paper/58">Dokumentasi visual ilustratif</p>
                  <h3 className="mt-3 max-w-xl font-display text-3xl leading-tight text-paper sm:text-4xl">{project.title}</h3>
                </div>
              </div>

              <div className="space-y-8 p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint/70">Detail proyek</p>
                  <h3 id="project-modal-title" className="mt-3 font-display text-3xl tracking-tight text-paper sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-paper/72">
                    Detail proyek mencakup pemberi kerja, nomor kontrak, periode, dan lokasi.
                  </p>
                </div>

                <dl className="grid gap-4 sm:grid-cols-2">
                  <InfoItem label="Pemberi kerja" value={project.owner} />
                  <InfoItem label="No. kontrak" value={project.contractNumber} mono />
                  <InfoItem label="Periode" value={project.period} />
                  <InfoItem label="Lokasi proyek" value={project.location} />
                </dl>

                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/58">Visual ilustratif</p>
                  <p className="mt-3 text-sm leading-7 text-paper/72">
                    Gambar hanya untuk ilustrasi. Data proyek mengacu pada pemberi kerja, nomor kontrak, periode, dan lokasi.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-paper transition hover:border-mint/35 hover:bg-white/[0.1]"
                  >
                    Tutup
                  </button>
                  <a
                    href="#kontak"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
                  >
                    Diskusikan Proyek Serupa
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function InfoItem({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.05] p-4">
      <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-paper/56">{label}</dt>
      <dd className={cn('mt-3 text-sm leading-7 text-paper/88', mono && 'break-words font-mono text-[0.78rem]')}>{value}</dd>
    </div>
  );
}
