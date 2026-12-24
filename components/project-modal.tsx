'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { site, type Project } from '@/data/site';
import { cn } from '@/lib/utils';

type ProjectModalProps = {
  project: Project;
  open: boolean;
  onClose: () => void;
};

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const activeImage = gallery[activeIndex] ?? gallery[0] ?? project.image;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
    }
  }, [open, project.title]);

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

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/20 px-4 py-6 backdrop-blur-md"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-line bg-white text-ink shadow-[0_40px_140px_rgba(23,43,77,0.16)]"
            initial={reducedMotion ? false : { y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { y: 18, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-mint/35 hover:bg-surface"
              aria-label="Tutup detail portfolio"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid max-h-[92vh] overflow-y-auto lg:grid-cols-[1.08fr_0.92fr]">
              <div className="space-y-5 bg-surface p-6 sm:p-8 lg:p-10">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Project {String(project.index).padStart(2, '0')}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">{gallery.length} foto</p>
                </div>

                <div className="relative overflow-hidden rounded-[1.8rem] border border-line bg-ink shadow-[0_24px_70px_rgba(23,43,77,0.18)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={activeImage}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(23,43,77,0.12)_42%,rgba(23,43,77,0.72)_100%)]" />
                    <div className="absolute inset-0 bg-hero-grid bg-[length:54px_54px] opacity-[0.14]" />

                    <div className="absolute left-6 top-6 right-6 z-10 flex items-start justify-between gap-4">
                      <span className="rounded-full border border-white/18 bg-white/90 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-ink/72 shadow-[0_8px_24px_rgba(23,43,77,0.08)] backdrop-blur-md">
                        Dokumentasi visual
                      </span>
                      <span className="rounded-full border border-white/18 bg-white/90 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-mint shadow-[0_8px_24px_rgba(23,43,77,0.08)] backdrop-blur-md">
                        {String(activeIndex + 1).padStart(2, '0')}/{String(gallery.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-paper/80">Dokumentasi proyek</p>
                      <h3 id="project-modal-title" className="mt-3 max-w-xl font-display text-3xl leading-tight text-paper sm:text-4xl">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {gallery.length > 1 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {gallery.map((image, index) => (
                      <button
                        key={`${project.title}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Lihat foto ${index + 1} dari ${project.title}`}
                        className={cn(
                          'group relative overflow-hidden rounded-[1.1rem] border bg-white shadow-[0_8px_24px_rgba(23,43,77,0.08)] transition focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-surface',
                          index === activeIndex ? 'border-mint/60 ring-1 ring-mint/25' : 'border-line hover:-translate-y-0.5 hover:border-mint/30'
                        )}
                      >
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={image}
                            alt={`${project.title} foto ${index + 1}`}
                            fill
                            sizes="(max-width: 1024px) 33vw, 10vw"
                            className={cn('object-cover transition duration-500 group-hover:scale-105', index === activeIndex && 'scale-105')}
                          />
                          <div className={cn('absolute inset-0 bg-[linear-gradient(180deg,rgba(23,43,77,0.02)_0%,rgba(23,43,77,0.16)_100%)] transition', index === activeIndex && 'bg-[linear-gradient(180deg,rgba(23,43,77,0.08)_0%,rgba(23,43,77,0.24)_100%)]')} />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="space-y-8 p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Detail portfolio</p>
                  <h3 id="project-modal-title" className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
                    {project.title}
                  </h3>
                  <p id="project-modal-description" className="mt-4 text-sm leading-7 text-muted">
                    Ringkasan proyek berikut menampilkan pemberi kerja, nomor kontrak, periode, dan lokasi, disertai dokumentasi foto untuk memberi konteks visual.
                  </p>
                </div>

                <dl className="grid gap-4 sm:grid-cols-2">
                  <InfoItem label="Pemberi kerja" value={project.owner} />
                  <InfoItem label="No. kontrak" value={project.contractNumber} mono />
                  <InfoItem label="Periode" value={project.period} />
                  <InfoItem label="Lokasi proyek" value={project.location} />
                </dl>

                <div className="rounded-[1.35rem] border border-line bg-surface p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Catatan gallery</p>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Klik thumbnail untuk berpindah foto. Seluruh gambar dipakai sebagai dokumentasi visual ilustratif agar konteks pekerjaan lebih mudah dibaca.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-mint/35 hover:bg-surface"
                  >
                    Tutup
                  </button>
                  <a
                    href={`mailto:${site.email}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-paper transition hover:bg-corporate"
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
    </AnimatePresence>,
    document.body
  );
}

function InfoItem({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-[1.35rem] border border-line bg-white p-4 shadow-[0_10px_28px_rgba(23,43,77,0.05)]">
      <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-mint">{label}</dt>
      <dd className={cn('mt-3 text-sm leading-7 text-ink/84', mono && 'break-words font-mono text-[0.78rem]')}>{value}</dd>
    </div>
  );
}
