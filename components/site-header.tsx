'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Logo } from '@/components/logo';
import { containerClass } from '@/components/styles';
import { cn } from '@/lib/utils';
import { site } from '@/data/site';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav-theme]'));
    if (sections.length === 0) {
      return;
    }

    let frame = 0;

    const updateTheme = () => {
      const probePoint = 96;
      let nextTheme: 'dark' | 'light' = sections[0].dataset.navTheme === 'dark' ? 'dark' : 'light';

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= probePoint) {
          nextTheme = section.dataset.navTheme === 'dark' ? 'dark' : 'light';
        } else {
          break;
        }
      }

      setTheme(nextTheme);
    };

    const handleScroll = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateTheme();
      });
    };

    updateTheme();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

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

  const headerButtonClass =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2';

  const isDarkTheme = theme === 'dark';

  const headerThemeClass = isDarkTheme
    ? 'border-white/10 bg-ink/42 text-paper shadow-[0_16px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl'
    : 'border-line bg-paper/94 text-charcoal shadow-[0_16px_60px_rgba(8,19,15,0.14)] backdrop-blur-xl';

  const linkClass = isDarkTheme
    ? 'text-sm font-medium text-paper/78 transition hover:text-paper'
    : 'text-sm font-medium text-charcoal/72 transition hover:text-forest';

  const buttonClass = isDarkTheme
    ? `${headerButtonClass} border border-white/12 bg-white/[0.06] text-paper hover:border-mint/35 hover:bg-white/[0.10] focus:ring-mint/30 focus:ring-offset-ink`
    : `${headerButtonClass} border border-line bg-white/85 text-charcoal hover:border-forest/20 hover:bg-white focus:ring-forest/20 focus:ring-offset-paper`;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color,backdrop-filter,color] duration-500',
        headerThemeClass
      )}
    >
      <div className={cn(containerClass, 'flex h-20 items-center justify-between gap-4')}>
        <Logo compact={false} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {site.navigation.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link href="#kontak" className={buttonClass}>
            Hubungi Kami
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden',
            isDarkTheme ? 'border-white/12 bg-white/[0.06] text-paper hover:border-mint/35 hover:bg-white/[0.10]' : 'border-line bg-white/85 text-charcoal hover:border-forest/20 hover:bg-white'
          )}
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
            className="fixed inset-0 z-50 bg-ink/66 backdrop-blur-sm lg:hidden"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-ink px-6 py-7 text-paper shadow-[0_24px_80px_rgba(0,0,0,0.42)]"
              initial={reducedMotion ? false : { x: 36, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 36, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Logo compact />
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-paper"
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
                      className="rounded-2xl border border-transparent px-4 py-4 text-lg font-medium text-paper/84 transition hover:border-white/10 hover:bg-white/[0.05] hover:text-paper"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="space-y-4 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-paper/62">Siap berdiskusi</p>
                  <p className="text-sm leading-7 text-paper/76">
                    Hubungi tim MEGASOLUSINDO untuk kebutuhan konstruksi bangunan, jaringan telekomunikasi, dan pengadaan perangkat IT.
                  </p>
                  <Link href="#kontak" className={`${headerButtonClass} border border-white/12 bg-white/[0.06] text-paper hover:border-mint/35 hover:bg-white/[0.10] focus:ring-mint/30 focus:ring-offset-ink`} onClick={() => setOpen(false)}>
                    Hubungi Kami
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
