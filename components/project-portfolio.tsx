'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

import { ClientModal } from '@/components/client-section';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { containerClass } from '@/components/styles';
import { site, type Client } from '@/data/site';
import { cn } from '@/lib/utils';

export function ProjectPortfolioSection() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section id="portfolio" data-nav-theme="light" className="relative isolate scroll-mt-32 overflow-hidden bg-surface py-20 text-ink sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(23,43,77,0.06),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(242,140,40,0.06),transparent_22%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:74px_74px] opacity-[0.22]" />

      <div className={cn(containerClass, 'relative')}>
        <Reveal>
          <SectionHeading eyebrow="PORTOFOLIO" title="Proyek Pilihan" className="max-w-3xl" />
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {site.clients.map((client, index) => (
            <Reveal key={client.name} delay={index * 0.03} className="w-full">
              <motion.button
                type="button"
                onClick={() => setSelectedClient(client)}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[2rem] border border-line bg-white text-left shadow-[0_24px_80px_rgba(23,43,77,0.10)] transition focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-paper"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-surface px-6 py-8 sm:h-52 sm:px-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(23,43,77,0.05),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,1)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent_0%,rgba(23,43,77,0.03)_100%)]" />

                  <div className="relative z-10 flex h-full w-full items-center justify-center">
                    <Image
                      src={client.logo}
                      alt={client.alt}
                      fill
                      sizes="(max-width: 1280px) 100vw, 25vw"
                      className="object-contain p-4 transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-center border-t border-line px-5 py-4">
                  <h3 className="font-display text-2xl leading-tight text-ink sm:text-[1.65rem]">{client.name}</h3>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>

        <ClientModal client={selectedClient ?? site.clients[0]} open={Boolean(selectedClient)} onClose={() => setSelectedClient(null)} />
      </div>
    </section>
  );
}
