import Link from 'next/link';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import Image from 'next/image';

import { containerClass } from '@/components/styles';
import { site } from '@/data/site';
import { formatWhatsAppNumber } from '@/lib/utils';

export function SiteFooter() {
  const footerPrimaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebd5b]';

  const footerSecondaryClass =
    'inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-paper transition hover:border-mint/35 hover:bg-white/15';
  const whatsappNumber = site.phone.replace(/\D/g, '').replace(/^0/, '62');
  const whatsappHref = `https://wa.me/${whatsappNumber}`;
  const whatsappDisplay = formatWhatsAppNumber(site.phone);

  return (
    <footer id="kontak" className="relative overflow-hidden border-t border-white/10 bg-ink text-paper">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,140,40,0.10),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_22%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent" />

      <div className={containerClass + ' relative'}>
        <div className="grid gap-12 py-16 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr] lg:py-20">
          <div className="space-y-6">
            <Link href="#beranda" className="group inline-flex items-center gap-3 leading-none text-paper" aria-label="MEGASOLUSINDO beranda">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.16)]" aria-hidden="true">
                <Image src={site.brandSymbolLogo} alt="" fill sizes="48px" className="object-contain p-1" />
              </span>
              <span className="flex min-w-0 flex-col text-current">
                <span className="text-[0.58rem] uppercase tracking-[0.36em] text-paper/55">PT.</span>
                <span className="font-display text-sm font-semibold uppercase tracking-[0.24em] transition group-hover:text-mint sm:text-[0.95rem]">
                  MEGASOLUSINDO
                </span>
              </span>
            </Link>
            <p className="max-w-md text-sm leading-7 text-paper/72">{site.shortDescription}</p>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappHref} className={footerPrimaryClass}>
                <MessageCircle className="h-4 w-4" />
                WhatsApp Sekarang
              </a>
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
                  <Link href={item.href} className="transition hover:text-mint">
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
            <ul className="mt-5 space-y-4 text-sm text-paper/78">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                <a href={`mailto:${site.email}`} className="transition hover:text-mint">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <a href={whatsappHref} className="transition hover:text-mint">
                  {whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                <div>
                  <span className="block text-paper/92">{site.addresses[0].label}</span>
                  <span className="block leading-6 text-paper/50">{site.addresses[0].value}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-paper/58 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MEGASOLUSINDO. Seluruh hak cipta dilindungi.</p>
          <p>PT. Mitra Sukses Gemilang Solusi Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
