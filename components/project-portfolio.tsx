'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { ProjectModal } from '@/components/project-modal';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { containerClass } from '@/components/styles';
import { site, type Project } from '@/data/site';
import { cn } from '@/lib/utils';

const projectSpans = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-8',
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-8',
  'lg:col-span-4',
  'lg:col-span-12'
] as const;

export function ProjectPortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="proyek" data-nav-theme="dark" className="relative isolate scroll-mt-32 overflow-hidden bg-[linear-gradient(180deg,#08130F_0%,#10241B_100%)] py-20 text-paper sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,224,188,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(45,121,86,0.10),transparent_22%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:74px_74px] opacity-[0.12]" />

      <div className={cn(containerClass, 'relative')}>
        <Reveal>
          <SectionHeading
            eyebrow="05 / SELECTED PROJECTS"
            title="Real Projects. Real Infrastructure Experience."
            description="Portofolio proyek utama perusahaan mencakup pekerjaan konstruksi, jaringan, kelistrikan, pengadaan, dan instalasi infrastruktur."
            className="max-w-4xl"
            inverse
          />
        </Reveal>

        <div className="mt-10 grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 text-sm text-paper/72 backdrop-blur-sm md:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/56">Portofolio</p>
            <p className="mt-3 text-base text-paper">{site.projects.length} proyek dalam portofolio perusahaan</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/56">Detail utama</p>
            <p className="mt-3 text-base text-paper">Owner, nomor kontrak, periode, dan lokasi</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/56">Visual</p>
            <p className="mt-3 text-base text-paper">Ilustrasi proyek</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/56">Akses</p>
            <p className="mt-3 text-base text-paper">Klik kartu untuk melihat detail</p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {site.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.03}>
              <motion.button
                type="button"
                onClick={() => setSelectedProject(project)}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                className={cn(
                  'group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] text-left shadow-[0_24px_80px_rgba(0,0,0,0.24)] transition focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-ink',
                  projectSpans[index % projectSpans.length]
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.12)_0%,rgba(8,19,15,0.76)_100%)]" />
                  <div className="absolute inset-0 opacity-[0.22] bg-hero-grid bg-[length:56px_56px]" />

                  <div className="absolute left-5 top-5 right-5 z-10 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.08] text-sm font-semibold text-paper shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                        {String(project.index).padStart(2, '0')}
                      </span>
                      <div className="max-w-2xl">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-paper/58">Project {String(project.index).padStart(2, '0')}</p>
                        <h3 className="mt-2 font-display text-2xl leading-tight text-paper sm:text-3xl">{project.title}</h3>
                      </div>
                    </div>

                    <span className="hidden rounded-full border border-mint/25 bg-[#08130F]/70 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-mint/78 md:inline-flex">
                      Ilustrasi
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-paper/72">
                      {project.owner}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-paper/72">
                      Open details
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2 xl:grid-cols-4">
                  <ProjectMeta label="Project owner" value={project.owner} />
                  <ProjectMeta label="Contract number" value={project.contractNumber} mono />
                  <ProjectMeta label="Period" value={project.period} />
                  <ProjectMeta label="Location" value={project.location} />
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 text-sm text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-7">
            Gambar pada kartu proyek bersifat ilustratif dan menampilkan nuansa infrastruktur, telekomunikasi, dan konstruksi bangunan.
          </p>
          <a href="#kontak" className="inline-flex items-center gap-2 font-semibold text-mint transition hover:text-paper">
            Diskusikan proyek serupa
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <ProjectModal project={selectedProject ?? site.projects[0]} open={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}

function ProjectMeta({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-[#08130F]/74 p-4 text-paper">
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-paper/56">{label}</p>
      <p className={cn('mt-3 text-sm leading-7 text-paper/88', mono && 'break-words font-mono text-[0.78rem]')}>{value}</p>
    </div>
  );
}
