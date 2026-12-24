import Link from 'next/link';

import { Logo } from '@/components/logo';
import { containerClass } from '@/components/styles';
import { site } from '@/data/site';

export function SiteFooter() {
  const footerPrimaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-ink transition hover:bg-paper';

  const footerSecondaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-paper transition hover:border-mint/35 hover:bg-white/[0.10]';

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-paper">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,224,188,0.10),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(45,121,86,0.16),transparent_22%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent" />

      <div className={containerClass + ' relative'}>
        <div className="grid gap-12 py-16 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr] lg:py-20">
          <div className="space-y-6">
            <Logo className="text-paper" />
            <p className="max-w-md text-sm leading-7 text-paper/72">{site.shortDescription}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="#kontak" className={footerPrimaryClass}>
                Hubungi Kami
              </Link>
              <a href={`mailto:${site.email}`} className={footerSecondaryClass}>
                Email Langsung
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/58">Navigasi</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/78">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/58">Layanan Inti</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/78">
              {site.services.map((service) => (
                <li key={service.title}>
                  <span className="block text-paper/92">{service.title}</span>
                  <span className="block text-paper/50">{service.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/58">Kontak</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/78">
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="transition hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li>{site.city}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-paper/58 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MEGASOLUSINDO. Seluruh hak cipta dilindungi.</p>
          <p>PT. Mitra Sukses Gemilang Solusi Indonesia</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 hidden select-none pb-2 pr-6 text-[clamp(4rem,12vw,9rem)] font-display font-semibold uppercase tracking-[0.18em] text-white/[0.04] lg:block"
      >
        MEGA
      </div>
    </footer>
  );
}
