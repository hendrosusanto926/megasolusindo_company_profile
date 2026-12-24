import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

import { HeroSection } from '@/components/hero-section';
import { ProjectPortfolioSection } from '@/components/project-portfolio';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import {
  cardClass,
  cardInsetClass,
  containerClass,
  sectionClass
} from '@/components/styles';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

export { HeroSection, ProjectPortfolioSection };

const aboutVisual = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80';
export function AboutSection() {
  return (
    <section id="tentang-kami" data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="TENTANG KAMI"
            title="MEGASOLUSINDO"
            description="PT. Mitra Sukses Gemilang Solusi Indonesia bergerak di bidang jasa konstruksi bangunan, telekomunikasi, dan maintenance jaringan fiber optik."
            className="max-w-4xl"
            eyebrowClassName="text-sm tracking-[0.4em] sm:text-base lg:text-lg"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <Reveal className="order-2 space-y-6 lg:order-1">
            {site.aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 sm:grid-cols-2">
              {site.aboutHighlights.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-[1.35rem] border border-line bg-white p-5 shadow-[0_10px_28px_rgba(23,43,77,0.06)]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <p className="text-sm leading-7 text-charcoal">{item}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Berdiri</p>
                <p className="mt-3 font-display text-3xl text-charcoal">{site.established}</p>
              </div>
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Kantor Pusat</p>
                <p className="mt-3 font-display text-2xl text-charcoal">Bandar Lampung</p>
              </div>
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Penyerahan</p>
                <p className="mt-3 font-display text-2xl text-charcoal">Survei hingga serah terima</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-mint/35 bg-mint/12 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/70">Hormat Kami</p>
              <p className="mt-3 text-sm leading-7 text-charcoal sm:text-base">
                Semoga MEGASOLUSINDO selalu dapat memberikan pelayanan dan kualitas terbaik di setiap project yang dikerjakan demi terjalin kerja sama yang baik dengan
                mitra mitra strategis kami.
              </p>
              <p className="mt-4 font-display text-xl text-charcoal">PT. MEGASOLUSINDO</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2 lg:-mt-8">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-line bg-ink shadow-soft">
              <div className="relative aspect-[4/5] min-h-[620px] w-full">
                <Image src={aboutVisual} alt="Ilustrasi arsitektur modern dan infrastruktur digital" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,43,77,0.08)_0%,rgba(23,43,77,0.34)_40%,rgba(23,43,77,0.92)_100%)]" />
                <div className="absolute inset-0 bg-hero-grid bg-[length:56px_56px] opacity-[0.16]" />

                <div className="absolute bottom-5 left-5 right-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-5 text-paper backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-paper/58">Established</p>
                    <p className="mt-3 font-display text-4xl">2017</p>
                    <p className="mt-2 text-sm leading-7 text-paper/72">Dibangun sebagai mitra kerja konstruksi bangunan, telekomunikasi, dan pengadaan teknologi di Bandar Lampung.</p>
                  </div>
                  <div className="rounded-[1.35rem] border border-mint/20 bg-ink/72 p-5 text-paper backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mint/74">Scope</p>
                    <p className="mt-3 font-display text-2xl leading-tight">Survey, planning, implementation</p>
                    <p className="mt-2 text-sm leading-7 text-paper/72">Disusun untuk pekerjaan yang menuntut ketepatan teknis dan ritme proyek yang disiplin.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="layanan" data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="LAYANAN KAMI"
            title="Kategori Layanan Perusahaan"
            description="Rangkaian layanan mencakup desain, konstruksi, maintenance, lanskap, kelistrikan, signage, survei, dan pekerjaan teknis khusus di lapangan."
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-14 space-y-8">
          {site.services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <ServicePanel service={service} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicePanel({ service, reverse = false }: { service: (typeof site.services)[number]; reverse?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-[2.25rem] border border-line bg-white shadow-soft">
      <div className={cn('grid lg:grid-cols-[0.98fr_1.02fr]', reverse && 'lg:grid-flow-col-dense')}>
        <div className={cn('relative min-h-[320px] overflow-hidden lg:min-h-[560px]', reverse && 'lg:col-start-2')}>
          <Image src={service.image} alt={service.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,43,77,0.12)_0%,rgba(23,43,77,0.24)_40%,rgba(23,43,77,0.88)_100%)]" />
          <div className="absolute inset-0 bg-hero-grid bg-[length:48px_48px] opacity-[0.16]" />
        </div>

        <div className={cn('relative space-y-6 p-6 sm:p-8 lg:p-10', reverse && 'lg:col-start-1')}>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">
              {service.number} / {service.label}
            </p>
            <h3 className="font-display text-4xl leading-none text-charcoal sm:text-5xl">{service.title}</h3>
            <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">{service.description}</p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 rounded-[1.2rem] border border-line bg-surface px-4 py-3 text-sm leading-7 text-charcoal">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function WhyChooseUsSection() {
  return (
    <section data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="MENGAPA KAMI"
            title="Presisi di Setiap Proyek"
            description="Lima prinsip kerja perusahaan mencerminkan kualitas, ketepatan, dan profesionalisme di setiap proyek."
            className="max-w-4xl"
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="rounded-[2rem] border border-line bg-white p-6 shadow-[0_24px_80px_rgba(23,43,77,0.08)] sm:p-8 lg:p-10">
            <ol className="divide-y divide-line">
              {site.whyPartnerWithUs.map((item, index) => (
                <li key={item.title} className="grid gap-4 py-6 lg:grid-cols-[auto_0.88fr_1.32fr] lg:items-start lg:gap-6">
                  <div className="font-display text-4xl leading-none text-forest/65">{item.number}</div>
                  <div>
                    <h3 className="mt-3 font-display text-2xl text-charcoal">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-8 text-muted sm:text-base">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function VisionMissionSection() {
  return (
    <section data-nav-theme="light" className="relative overflow-hidden bg-surface py-20 text-ink sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(23,43,77,0.06),transparent_22%),radial-gradient(circle_at_82%_0%,rgba(242,140,40,0.08),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.65),transparent_20%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:72px_72px] opacity-[0.24]" />

      <div className={cn(containerClass, 'relative')}>
        <Reveal>
          <SectionHeading
            eyebrow="VISI & MISI"
            title="Visi & Misi"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <Reveal className="h-full">
            <article className={cn(cardClass, 'flex h-full flex-col p-6 sm:p-8 lg:p-10')}>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Visi</p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-ink sm:text-base">{site.vision}</p>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className={cn(cardClass, 'flex h-full flex-col p-6 sm:p-8 lg:p-10')}>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">Misi</p>

              <div className="mt-6 grid gap-4">
                {site.missions.map((mission, index) => (
                  <div key={mission} className={cn(cardInsetClass, 'flex items-start gap-4 p-4 sm:p-5')}>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-white font-display text-base text-mint shadow-[0_10px_28px_rgba(23,43,77,0.05)]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <p className="pt-0.5 text-sm leading-7 text-ink sm:text-base">{mission}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
