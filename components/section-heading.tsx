import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  className?: string;
  inverse?: boolean;
  eyebrowClassName?: string;
};

export function SectionHeading({ eyebrow, title, description, center = false, className, inverse = false, eyebrowClassName }: SectionHeadingProps) {
  return (
    <div className={cn(center ? 'mx-auto text-center' : '', 'max-w-3xl', className)}>
      {eyebrow ? (
        <p className={cn('text-xs font-semibold uppercase tracking-[0.32em]', inverse ? 'text-paper/70' : 'text-mint', eyebrowClassName)}>{eyebrow}</p>
      ) : null}
      <h2 className={cn('mt-4 font-display text-3xl leading-[0.96] tracking-tight sm:text-4xl lg:text-5xl', inverse ? 'text-paper' : 'text-ink')}>
        {title}
      </h2>
      {description ? <p className={cn('mt-5 max-w-3xl text-base leading-8 sm:text-lg', inverse ? 'text-paper/76' : 'text-muted')}>{description}</p> : null}
    </div>
  );
}
