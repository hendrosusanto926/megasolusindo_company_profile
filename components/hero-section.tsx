'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Building2, ChevronDown, Layers3, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

import { containerClass } from '@/components/styles';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

const heroImage = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80';
const heroInset = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80';

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 72]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -40]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const } }
  };

  const buttonPrimaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_18px_50px_rgba(143,224,188,0.22)] transition hover:bg-paper focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-ink';

  const buttonSecondaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-paper transition hover:border-mint/35 hover:bg-white/[0.10] focus:outline-none focus:ring-2 focus:ring-mint/25 focus:ring-offset-2 focus:ring-offset-ink';

  return (
    <section
      ref={heroRef}
      id="beranda"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#08130F_0%,#0C1914_45%,#10241B_100%)] text-paper"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_14%,rgba(143,224,188,0.18),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(45,121,86,0.24),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.06),transparent_22%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:72px_72px] opacity-[0.16]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/35 to-transparent" />

      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-mint/10 blur-3xl"
        style={reducedMotion ? undefined : { y: glowY }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald/10 blur-3xl"
        style={reducedMotion ? undefined : { y: glowY }}
      />

      <div className={cn(containerClass, 'relative grid min-h-[100svh] gap-14 pb-16 pt-28 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:pb-24 lg:pt-36')}>
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl">
          <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-[0.38em] text-paper/62">
            MEGASOLUSINDO
          </motion.p>
          <motion.p variants={itemVariants} className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-mint/80">
            {site.tagline}
          </motion.p>

          <motion.h1 variants={itemVariants} className="mt-8 max-w-2xl font-display text-5xl leading-[0.92] tracking-tight sm:text-6xl lg:text-[5.8rem]">
            <span className="block">Building Connections.</span>
            <span className="block text-mint">Constructing The Future.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-7 max-w-2xl text-lg leading-8 text-paper/76 sm:text-xl">
            Menghadirkan solusi konstruksi bangunan, jaringan telekomunikasi, dan infrastruktur teknologi informasi dengan mengutamakan kualitas, profesionalisme, dan ketepatan waktu.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#kontak" className={buttonPrimaryClass}>
              Diskusikan Proyek Anda
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#layanan" className={buttonSecondaryClass}>
              Jelajahi Kapabilitas
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-10 grid gap-4 sm:grid-cols-3">
            {site.heroFacts.map((fact) => (
              <div key={fact.label} className="rounded-[1.4rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-paper/56">{fact.label}</dt>
                <dd className="mt-3 font-display text-2xl text-paper">{fact.value}</dd>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3 text-sm text-paper/72">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <Layers3 className="h-4 w-4 text-mint" />
              Survei, perencanaan, implementasi
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <ShieldCheck className="h-4 w-4 text-mint" />
              Instalasi sampai commissioning
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <Building2 className="h-4 w-4 text-mint" />
              Konstruksi bangunan dan pekerjaan sipil
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.34em] text-paper/48">
            <span className="h-px w-10 bg-mint/35" />
            Scroll untuk menjelajahi
            <ChevronDown className="h-4 w-4 text-mint" />
          </motion.div>
        </motion.div>

        <motion.div style={reducedMotion ? undefined : { y: visualY }} className="relative lg:pl-10">
          <div className="relative overflow-hidden rounded-[2.35rem] border border-white/12 bg-white/[0.04] shadow-[0_30px_120px_rgba(0,0,0,0.46)]">
            <div className="relative aspect-[4/5] min-h-[540px] w-full lg:min-h-[720px]">
              <Image
                src={heroImage}
                alt="Ilustrasi infrastruktur modern dan arsitektur digital"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.12)_0%,rgba(8,19,15,0.42)_38%,rgba(8,19,15,0.92)_100%)]" />

              <motion.svg
                viewBox="0 0 1000 1200"
                className="absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M40 970 C 220 830, 310 760, 490 620 S 760 370, 965 430"
                  stroke="rgba(143, 224, 188, 0.55)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M110 1030 C 260 900, 390 880, 560 760 S 820 540, 930 290"
                  stroke="rgba(45, 121, 86, 0.45)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="8 14"
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2.8, ease: 'easeInOut', delay: 0.1 }}
                />
                <circle cx="490" cy="620" r="6" fill="#8FE0BC" />
                <circle cx="760" cy="370" r="5" fill="#8FE0BC" opacity="0.9" />
                <circle cx="930" cy="290" r="4" fill="#8FE0BC" opacity="0.8" />
              </motion.svg>

              <div className="absolute left-6 top-6 z-10 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-paper/68 backdrop-blur-md">
                Future Infrastructure
              </div>

              <div className="absolute right-6 top-6 z-10 hidden h-36 w-36 overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/[0.06] shadow-[0_18px_50px_rgba(0,0,0,0.28)] lg:block">
                <Image src={heroInset} alt="Ilustrasi perangkat digital dan komponen teknologi" fill sizes="144px" className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.06),rgba(8,19,15,0.42))]" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-5 backdrop-blur-md">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-paper/58">Inti pelaksanaan</p>
                    <p className="mt-3 text-lg font-display text-paper">Survey, perencanaan, implementasi</p>
                    <p className="mt-2 text-sm leading-7 text-paper/74">Kerja terstruktur berbasis time plan untuk mendukung hasil yang tepat waktu.</p>
                  </div>
                  <div className="rounded-[1.35rem] border border-mint/20 bg-[#08130F]/70 p-5 backdrop-blur-md">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-mint/75">Cakupan</p>
                    <p className="mt-3 text-lg font-display text-paper">Konstruksi bangunan, telekomunikasi, dan pengadaan IT</p>
                    <p className="mt-2 text-sm leading-7 text-paper/74">Dirancang untuk kebutuhan enterprise dan infrastruktur yang menuntut disiplin eksekusi.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
