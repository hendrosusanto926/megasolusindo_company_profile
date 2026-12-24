'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { site } from '@/data/site';

type HeroSlide = {
  src: string;
  alt: string;
  title: string;
  description: string;
  objectPosition: string;
};

const heroSlides: readonly HeroSlide[] = [
  {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=80',
    alt: 'Struktur baja dan pekerjaan konstruksi bangunan',
    title: 'Building Construction',
    description: 'Pekerjaan struktur, sipil, dan konstruksi bangunan yang rapi dan terukur.',
    objectPosition: 'center 45%'
  },
  {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=80',
    alt: 'Infrastruktur digital dan jaringan telekomunikasi',
    title: 'Telecom Infrastructure',
    description: 'Koneksi jaringan, fiber optic, dan implementasi infrastruktur telekomunikasi.',
    objectPosition: 'center 42%'
  },
  {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2200&q=80',
    alt: 'Perangkat IT dan jaringan di ruang kerja modern',
    title: 'IT Procurement',
    description: 'Pengadaan perangkat IT, jaringan, dan solusi operasional berbasis kebutuhan proyek.',
    objectPosition: 'center 48%'
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=80',
    alt: 'Arsitektur modern dan struktur bangunan',
    title: 'Planning & Engineering',
    description: 'Survey, planning, dan engineering untuk menjaga presisi sejak awal pelaksanaan.',
    objectPosition: 'center 35%'
  },
  {
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=80',
    alt: 'Tim lapangan dengan dokumen dan koordinasi proyek',
    title: 'Commissioning & Delivery',
    description: 'Instalasi, commissioning, dan serah terima yang disiplin sampai tahap akhir.',
    objectPosition: 'center 50%'
  }
] as const;

const autoplayInterval = 4800;

const heroPartners = [
  'PT Bukit Asam Tbk',
  'Bank Indonesia',
  'PT PLN (Persero)',
  'PT Aplikanusa Lintasarta',
  'Institut Teknologi Sumatera (ITERA)'
] as const;

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function preloadSlides() {
      await Promise.all(
        heroSlides.map(
          (slide) =>
            new Promise<void>((resolve) => {
              const image = new window.Image();
              image.src = slide.src;
              image.onload = () => resolve();
              image.onerror = () => resolve();
            })
        )
      );

      if (!cancelled) {
        setIsPreloaded(true);
      }
    }

    preloadSlides();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !isPreloaded) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, autoplayInterval);

    return () => window.clearInterval(timer);
  }, [isPreloaded, reducedMotion]);

  function goToSlide(nextIndex: number) {
    setActiveIndex((current) => {
      if (nextIndex < 0) {
        return heroSlides.length - 1;
      }

      if (nextIndex >= heroSlides.length) {
        return 0;
      }

      return nextIndex;
    });
  }

  return (
    <section id="beranda" data-nav-theme="dark" className="relative isolate overflow-hidden bg-[#d9dee4] text-ink">
      <div className="relative min-h-[100svh] w-full overflow-hidden bg-[#d9dee4]">
        {heroSlides.map((slide, slideIndex) => {
          const active = slideIndex === activeIndex;

          return (
            <motion.div
              key={slide.src}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.04 }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: active ? 2 : 1, pointerEvents: active ? 'auto' : 'none', willChange: 'opacity, transform' }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={slideIndex === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: slide.objectPosition }}
              />
            </motion.div>
          );
        })}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_18%,rgba(23,43,77,0.12)_58%,rgba(23,43,77,0.72)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(255,255,255,0.84)_0%,rgba(255,255,255,0.12)_56%,transparent_100%)]" />

        <div className="absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/14 text-paper backdrop-blur-md transition hover:border-white/60 hover:bg-white/24 focus:outline-none focus:ring-2 focus:ring-white/40 sm:h-12 sm:w-12"
            aria-label="Slide sebelumnya"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/14 text-paper backdrop-blur-md transition hover:border-white/60 hover:bg-white/24 focus:outline-none focus:ring-2 focus:ring-white/40 sm:h-12 sm:w-12"
            aria-label="Slide berikutnya"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent">
          <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-16 sm:px-10 lg:px-14 lg:pb-10 lg:pt-24">
            <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
              <div className="max-w-4xl text-paper drop-shadow-[0_8px_24px_rgba(23,43,77,0.45)]">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.36em] text-mint/78 sm:text-[0.72rem]">
                  2026 / NATIONAL PARTNERS
                </p>
                <h1 className="mt-4 whitespace-nowrap font-display text-[clamp(1.9rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.04em] text-paper sm:text-[clamp(2.4rem,5.6vw,6.2rem)]">
                  MEGASOLUSINDO
                </h1>
                <p className="mt-4 max-w-3xl text-[clamp(1.02rem,1.7vw,1.5rem)] leading-[1.18] font-medium text-paper/94 sm:leading-[1.12]">
                  {site.tagline}
                </p>
                <p className="mt-5 max-w-3xl text-sm leading-8 text-paper/78 sm:text-base">
                  Sepanjang tahun 2026, Megasolusindo terus membuktikan komitmen dan kualitas kerjanya dengan dipercaya oleh berbagai institusi terkemuka di Indonesia. Kami bangga menjadi bagian dari kemajuan infrastruktur fisik dan jaringan fiber optik bersama mitra strategis kami:
                </p>
                <p className="mt-5 max-w-3xl text-sm leading-8 text-paper/84 sm:text-base">
                  Dari fondasi gedung yang kokoh hingga konektivitas jaringan berkecepatan tinggi, kami hadir memberikan standar presisi tertinggi untuk setiap proyek Anda.
                </p>
              </div>

              <div className="max-w-xl rounded-[1.45rem] border border-white/12 bg-white/[0.08] p-5 text-paper shadow-[0_22px_60px_rgba(0,0,0,0.16)] backdrop-blur-md lg:ml-auto">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-mint/80">Dipercaya oleh institusi nasional</p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-paper/88 sm:text-base">
                  {heroPartners.map((partner) => (
                    <li key={partner} className="flex items-start gap-3">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      <span>{partner}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
