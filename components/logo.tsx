import Link from 'next/link';

import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link href="#beranda" className={cn('group inline-flex items-center gap-3 text-current', className)} aria-label="MEGASOLUSINDO beranda">
      <span className="relative flex h-12 w-12 items-center justify-center rounded-[1.1rem] border border-current/12 bg-current/[0.04] shadow-[0_18px_40px_rgba(8,19,15,0.16)] transition duration-300 group-hover:-translate-y-0.5">
        <span className="absolute inset-2 rounded-[0.8rem] border border-mint/30" />
        <span className="absolute left-3 top-[13px] h-px w-6 rotate-45 bg-mint/90" />
        <span className="absolute left-3 top-[23px] h-px w-6 -rotate-45 bg-mint/90" />
        <span className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-mint" />
        <span className="relative text-[0.64rem] font-semibold tracking-[0.34em] text-current">MS</span>
      </span>
      <span className="flex min-w-0 flex-col leading-none text-current">
        <span className={cn('uppercase tracking-[0.36em] text-current/55', compact ? 'text-[0.56rem]' : 'text-[0.58rem]')}>PT.</span>
        <span className={cn('font-display font-semibold uppercase tracking-[0.24em] transition group-hover:text-mint', compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[0.95rem]')}>
          MEGASOLUSINDO
        </span>
        {!compact ? (
          <span className="mt-1 text-[0.56rem] uppercase tracking-[0.28em] text-current/52">Engineering, Construction & Infrastructure Solutions</span>
        ) : null}
      </span>
    </Link>
  );
}
