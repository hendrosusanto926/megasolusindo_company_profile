'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { containerClass } from '@/components/styles';
import { cn } from '@/lib/utils';
import { site } from '@/data/site';

function BrandLockup({ className = '', compact = false, onClick }: { className?: string; compact?: boolean; onClick?: () => void }) {
  return (
    <Link href="#beranda" className={cn('group inline-flex items-center gap-2 leading-none text-current', className)} aria-label="MEGASOLUSINDO beranda" onClick={onClick}>
      <span className={cn('relative flex shrink-0 items-center justify-center rounded-[1rem] border border-white/10 bg-white/5 shadow-[0_10px_24px_rgba(0,0,0,0.16)]', compact ? 'h-11 w-11' : 'h-14 w-14')} aria-hidden="true">
        <svg viewBox="0 0 48 48" className={cn('text-current', compact ? 'h-8 w-8' : 'h-9 w-9')} fill="none">
          <path d="M 8 36 V 12" stroke="#172B4D" strokeWidth="4.2" strokeLinecap="square" />
          <path d="M 14 34 V 16 L 24 8 L 24 16 L 34 8 V 34" stroke="#F28C28" strokeWidth="4.2" strokeLinecap="square" strokeLinejoin="miter" />
          <path d="M 14 24 L 24 32 L 34 24" stroke="#172B4D" strokeWidth="4.2" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col text-current">
        <span className={cn('font-display font-semibold uppercase tracking-[0.18em] text-paper transition group-hover:text-mint', compact ? 'text-[1.1rem] sm:text-[1.15rem]' : 'text-[1.18rem] sm:text-[1.28rem]')}>MEGASOLUSINDO</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const headerThemeClass = 'border-white/10 bg-ink text-paper shadow-[0_18px_60px_rgba(0,0,0,0.22)]';
  const linkClass = 'text-[0.96rem] font-medium text-paper/82 transition hover:text-mint';

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color,backdrop-filter,color] duration-300',
        headerThemeClass
      )}
    >
      <div className={cn(containerClass, 'flex h-20 items-center gap-6')}>
        <BrandLockup className="shrink-0" />

        <nav className="ml-auto hidden items-center gap-10 lg:flex" aria-label="Navigasi utama">
          {site.navigation.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-paper transition hover:border-white/20 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm lg:hidden"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            >
            <motion.aside
              className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-ink px-6 py-7 text-paper shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
              initial={reducedMotion ? false : { x: 36, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { x: 36, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <BrandLockup compact className="shrink-0" onClick={() => setOpen(false)} />
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-paper"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup navigasi"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-10 flex flex-1 flex-col justify-between gap-10">
                <nav className="grid gap-2" aria-label="Navigasi mobile">
                  {site.navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-2xl border border-transparent px-4 py-4 text-lg font-medium text-paper/82 transition hover:border-white/10 hover:bg-white/5 hover:text-mint"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="space-y-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mint">Siap berdiskusi</p>
                  <p className="text-sm leading-7 text-paper/72">
                    Hubungi tim MEGASOLUSINDO untuk kebutuhan konstruksi bangunan, jaringan telekomunikasi, dan pengadaan perangkat IT.
                  </p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
