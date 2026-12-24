'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { containerClass } from '@/components/styles';
import { site, type Client } from '@/data/site';
import { cn } from '@/lib/utils';

export function ClientSection() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="client" data-nav-theme="light" className="relative isolate scroll-mt-32 overflow-hidden bg-surface py-20 text-ink sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(23,43,77,0.06),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(242,140,40,0.06),transparent_22%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:74px_74px] opacity-[0.22]" />

      <div className={cn(containerClass, 'relative')}>
        <Reveal>
          <SectionHeading
            eyebrow="06 / CLIENT LOGOS"
            title="Selected Client Logos."
            description="Empat client pertama sudah dipasang dari folder client logo. Detail pekerjaan dan dokumentasi final akan menyusul setelah asset diupload."
            className="max-w-4xl"
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-10 grid gap-4 rounded-[1.5rem] border border-line bg-white p-5 shadow-[0_16px_60px_rgba(23,43,77,0.06)] md:grid-cols-2 xl:grid-cols-4">
            <ClientStat label="Client" value={`${site.clients.length} brand`} />
            <ClientStat label="Logo source" value="Folder client logo" />
            <ClientStat label="Gallery" value="5 dummy foto/client" />
            <ClientStat label="Status detail" value="Menyusul upload asset" />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {site.clients.map((client, index) => (
            <Reveal key={client.name} delay={index * 0.03}>
              <motion.button
                type="button"
                onClick={() => setSelectedClient(client)}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white text-left shadow-[0_24px_80px_rgba(23,43,77,0.10)] transition focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-paper"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-surface p-6 sm:p-7">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(23,43,77,0.05),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,1)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent_0%,rgba(23,43,77,0.03)_100%)]" />

                  <div className="relative h-full w-full">
                    <Image
                      src={client.logo}
                      alt={client.alt}
                      fill
                      sizes="(max-width: 1280px) 100vw, 25vw"
                      className="object-contain p-6 transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
                    <span className="rounded-full border border-white/18 bg-white/92 px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-ink/72 shadow-[0_8px_24px_rgba(23,43,77,0.08)] backdrop-blur-md">
                      Client {String(client.index).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="absolute right-4 top-4 z-10 rounded-full border border-white/18 bg-white/92 px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-mint shadow-[0_8px_24px_rgba(23,43,77,0.08)] backdrop-blur-md">
                    {client.gallery.length} foto
                  </div>
                </div>

                <div className="flex flex-1 flex-col border-t border-line p-5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-mint">Client</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-ink sm:text-[1.65rem]">{client.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{client.summary}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink/72 transition group-hover:text-mint">
                    Open detail
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-[1.5rem] border border-line bg-white p-5 text-sm text-muted shadow-[0_16px_60px_rgba(23,43,77,0.06)] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-7">
            Logo resmi sudah dipakai dari folder client logo. Detail proyek dan foto final tinggal diganti ketika asset asli sudah tersedia.
          </p>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-semibold text-mint transition hover:text-ink">
            Diskusikan kebutuhan client
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <ClientModal client={selectedClient ?? site.clients[0]} open={Boolean(selectedClient)} onClose={() => setSelectedClient(null)} />
      </div>
    </section>
  );
}

type ClientModalProps = {
  client: Client;
  open: boolean;
  onClose: () => void;
};

export function ClientModal({ client, open, onClose }: ClientModalProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const gallery = client.gallery?.length ? client.gallery : [client.logo.src];
  const activeImage = gallery[activeIndex] ?? gallery[0] ?? client.logo.src;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
    }
  }, [open, client.name]);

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
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/20 px-4 pb-6 pt-20 backdrop-blur-md sm:pt-24 lg:pt-28"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={client.fullName}
            aria-describedby="client-modal-description"
            className="relative max-h-[calc(100vh-5rem)] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-line bg-white text-ink shadow-[0_40px_140px_rgba(23,43,77,0.16)] sm:max-h-[calc(100vh-6rem)] lg:max-h-[calc(100vh-7rem)]"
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
              aria-label="Tutup detail client"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[92vh] overflow-y-auto p-5 sm:p-7 lg:p-8">
              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_24px_70px_rgba(23,43,77,0.12)]">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={activeImage}
                      alt={`${client.fullName} photo ${activeIndex + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 78vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {gallery.length > 1 ? (
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {gallery.map((image, index) => (
                      <button
                        key={`${client.fullName}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Lihat foto ${index + 1} dari ${client.fullName}`}
                        className={cn(
                          'group relative overflow-hidden rounded-[1.1rem] border bg-white shadow-[0_8px_24px_rgba(23,43,77,0.08)] transition focus:outline-none focus:ring-2 focus:ring-mint/30 focus:ring-offset-2 focus:ring-offset-surface',
                          index === activeIndex ? 'border-mint/60 ring-1 ring-mint/25' : 'border-line hover:-translate-y-0.5 hover:border-mint/30'
                        )}
                      >
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={image}
                            alt={`${client.fullName} photo ${index + 1}`}
                            fill
                            sizes="(max-width: 1024px) 33vw, 10vw"
                            className={cn('object-cover transition duration-500 group-hover:scale-105', index === activeIndex && 'scale-105')}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="space-y-4 pt-2">
                  <p id="client-modal-description" className="text-sm leading-7 text-muted sm:text-base">
                    {client.summary}
                  </p>

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <MetaRow label="Client" value={client.fullName} />
                    <MetaRow label="Location" value={client.location} />
                  </dl>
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

function ClientStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.2rem] border border-line bg-surface p-4 text-ink shadow-[0_10px_28px_rgba(23,43,77,0.05)]">
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-mint">{label}</p>
      <p className="mt-3 text-sm leading-7 text-ink">{value}</p>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.35rem] border border-line bg-white p-4 shadow-[0_10px_28px_rgba(23,43,77,0.05)]">
      <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-mint">{label}</dt>
      <dd className="mt-3 text-sm leading-7 text-ink/84">{value}</dd>
    </div>
  );
}
