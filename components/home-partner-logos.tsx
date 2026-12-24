import Image from 'next/image';

import { containerClass } from '@/components/styles';
import { site, type SiteClient } from '@/data/site';
import { cn } from '@/lib/utils';

const strategicPartnerNames = [
  'PT Bukit Asam Tbk',
  'Bank Indonesia',
  'PT PLN (Persero)',
  'PT Aplikanusa Lintasarta',
  'Institut Teknologi Sumatera (ITERA)'
] as const;

const clientNames = ['PT Hutama Karya (Persero)', 'PT FiberHome Technologies Indonesia', 'PT China Comservice Indonesia (CCSI)'] as const;

const logoNames = [...strategicPartnerNames, ...clientNames] as const;

function pickClients(names: readonly string[]) {
  return names
    .map((fullName) => site.clients.find((client) => client.fullName === fullName))
    .filter((client): client is SiteClient => Boolean(client));
}

const partnerLogos = pickClients(logoNames);

export function HomePartnerLogosSection() {
  return (
    <section id="mitra-strategis" data-nav-theme="light" className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(23,43,77,0.05),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(242,140,40,0.06),transparent_24%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:72px_72px] opacity-[0.16]" />

      <div className={cn(containerClass, 'relative')}>
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Trusted Network</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">Mitra Strategis & Client</h2>
          <p className="mt-5 max-w-none text-base leading-8 text-muted sm:text-lg">
            MEGASOLUSINDO telah menjadi mitra kunci bagi sejumlah institusi dan perusahaan terkemuka di Indonesia yang meliputi PT Bukit Asam Tbk, Bank Indonesia,
            PT PLN (Persero), PT Aplikanusa Lintasarta, Institut Teknologi Sumatera (ITERA), PT Hutama Karya (Persero), PT FiberHome Technologies Indonesia,
            PT China Comservice Indonesia (CCSI), dan lainnya.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerLogos.map((client) => (
            <LogoTile key={client.fullName} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoTile({ client }: { client: SiteClient }) {
  return (
    <div className="group rounded-[1.35rem] border border-line bg-white p-4 shadow-[0_12px_30px_rgba(23,43,77,0.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,43,77,0.08)]">
      <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-[1rem] bg-surface sm:h-28">
        <Image
          src={client.logo}
          alt={client.alt}
          fill
          sizes="(max-width: 1024px) 50vw, 20vw"
          className="object-contain p-5 transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
