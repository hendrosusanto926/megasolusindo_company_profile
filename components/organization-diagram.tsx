'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

import { site } from '@/data/site';
import { cn } from '@/lib/utils';

export function OrganizationDiagram() {
  const reducedMotion = useReducedMotion();
  const [selectedGroupIndex, setSelectedGroupIndex] = useState(0);
  const selectedGroup = site.organizationGroups[selectedGroupIndex];

  return (
    <div className="rounded-[2rem] border border-line bg-white p-6 shadow-[0_24px_70px_rgba(8,19,15,0.08)] sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Interactive structure</p>
          <h3 className="mt-3 font-display text-3xl text-charcoal sm:text-4xl">Organizational Diagram</h3>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-muted">
          Struktur organisasi perusahaan.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {site.organizationGroups.map((group, index) => {
          const active = index === selectedGroupIndex;

          return (
            <button
              key={group.title}
              type="button"
              onClick={() => setSelectedGroupIndex(index)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition',
                active ? 'bg-forest text-paper shadow-[0_10px_30px_rgba(23,63,46,0.18)]' : 'border border-line bg-surface text-charcoal hover:border-forest/20 hover:bg-white'
              )}
              aria-pressed={active}
            >
              {group.title}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-6 text-paper">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(143,224,188,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint/74">Pusat Kendali</p>
            <h4 className="mt-4 font-display text-4xl leading-none">Direktur</h4>
            <p className="mt-4 max-w-md text-sm leading-7 text-paper/72">
              Jabatan puncak pada struktur organisasi perusahaan, diikuti kelompok manajemen, pelaksana lapangan, engineering, dan quality support.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Planning', 'Engineering', 'Implementasi'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs uppercase tracking-[0.24em] text-paper/70">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/20 to-transparent" />
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">{selectedGroup.title}</p>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGroup.title}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 grid gap-3 sm:grid-cols-2"
            >
              {selectedGroup.roles.map((role, index) => (
                <div key={role} className="rounded-[1.35rem] border border-white/80 bg-white p-4 shadow-[0_10px_28px_rgba(8,19,15,0.06)]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-forest/58">Node {String(index + 1).padStart(2, '0')}</p>
                    <span className="h-2 w-2 rounded-full bg-mint" />
                  </div>
                  <p className="mt-3 font-display text-2xl text-charcoal">{role}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 rounded-[1.35rem] border border-white/80 bg-white p-5">
            <p className="text-sm leading-7 text-muted">
              Diagram ini menampilkan kelompok kerja utama di MEGASOLUSINDO.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
