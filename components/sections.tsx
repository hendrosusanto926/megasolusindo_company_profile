import { ArrowRight, Building2, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import type { ReactNode } from 'react';

import { ContactForm } from '@/components/contact-form';
import { HeroSection } from '@/components/hero-section';
import { OrganizationDiagram } from '@/components/organization-diagram';
import { ProjectPortfolioSection } from '@/components/project-portfolio';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  cardClass,
  cardInsetClass,
  containerClass,
  darkPanelClass,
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
            eyebrow="01 / ABOUT THE COMPANY"
            title="Connecting Infrastructure. Empowering Progress."
            description="Konstruksi bangunan, infrastruktur telekomunikasi, dan pengadaan perangkat IT menjadi fokus utama layanan MEGASOLUSINDO."
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <Reveal className="order-2 space-y-6 lg:order-1">
            {site.aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 sm:grid-cols-2">
              {site.aboutHighlights.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-[1.35rem] border border-line bg-white p-5 shadow-[0_10px_28px_rgba(8,19,15,0.06)]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <p className="text-sm leading-7 text-charcoal">{item}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Established</p>
                <p className="mt-3 font-display text-3xl text-charcoal">{site.established}</p>
              </div>
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Headquarters</p>
                <p className="mt-3 font-display text-2xl text-charcoal">Bandar Lampung</p>
              </div>
              <div className={cn(cardInsetClass, 'p-5')}>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-forest/65">Delivery</p>
                <p className="mt-3 font-display text-2xl text-charcoal">Survey to handover</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-mint/35 bg-mint/12 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/70">Core proposition</p>
              <p className="mt-3 text-sm leading-7 text-charcoal sm:text-base">
                MEGASOLUSINDO menempatkan kualitas, profesionalisme, dan ketepatan waktu sebagai standar utama dalam setiap tahapan pekerjaan, baik untuk konstruksi bangunan maupun infrastruktur telekomunikasi.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-line bg-ink shadow-soft">
              <div className="relative aspect-[4/5] min-h-[620px] w-full">
                <Image src={aboutVisual} alt="Ilustrasi arsitektur modern dan infrastruktur digital" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.08)_0%,rgba(8,19,15,0.34)_40%,rgba(8,19,15,0.92)_100%)]" />
                <div className="absolute inset-0 bg-hero-grid bg-[length:56px_56px] opacity-[0.16]" />

                <div className="absolute left-5 top-5 rounded-full border border-white/12 bg-white/[0.08] px-4 py-2 text-xs uppercase tracking-[0.32em] text-paper/72 backdrop-blur-md">
                  {site.headquarters}
                </div>

                <div className="absolute bottom-5 left-5 right-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-5 text-paper backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-paper/58">Established</p>
                    <p className="mt-3 font-display text-4xl">2017</p>
                    <p className="mt-2 text-sm leading-7 text-paper/72">Dibangun sebagai mitra kerja konstruksi bangunan, telekomunikasi, dan pengadaan teknologi di Bandar Lampung.</p>
                  </div>
                  <div className="rounded-[1.35rem] border border-mint/20 bg-[#08130F]/72 p-5 text-paper backdrop-blur-md">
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
            eyebrow="02 / OUR EXPERTISE"
            title="Integrated Construction & Infrastructure Capabilities."
            description="Layanan utama perusahaan mencakup konstruksi bangunan, fiber optic, dan pengadaan IT serta jaringan."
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
          <div className={cn('relative min-h-[320px] lg:min-h-[560px]', reverse && 'lg:col-start-2')}>
            <Image src={service.image} alt={service.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,15,0.12)_0%,rgba(8,19,15,0.24)_40%,rgba(8,19,15,0.88)_100%)]" />
          <div className="absolute inset-0 bg-hero-grid bg-[length:48px_48px] opacity-[0.16]" />

                <div className="absolute left-5 top-5 rounded-full border border-white/12 bg-white/[0.08] px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-paper/70 backdrop-blur-md">
                  {service.label}
                </div>

          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div className="max-w-lg rounded-[1.25rem] border border-white/10 bg-white/[0.08] p-5 text-paper backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/58">Service {service.number}</p>
              <p className="mt-3 text-sm leading-7 text-paper/74">{service.note}</p>
            </div>
            <span className="hidden rounded-full border border-mint/25 bg-[#08130F]/72 px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-mint/76 lg:inline-flex">
              Ilustrasi
            </span>
          </div>
        </div>

        <div className={cn('relative space-y-6 p-6 sm:p-8 lg:p-10', reverse && 'lg:col-start-1')}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Service {service.number}</p>
              <h3 className="mt-3 font-display text-4xl leading-none text-charcoal sm:text-5xl">{service.title}</h3>
            </div>
            <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-forest/55 md:block">Layanan utama</span>
          </div>

          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">{service.description}</p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 rounded-[1.2rem] border border-line bg-surface px-4 py-3 text-sm leading-7 text-charcoal">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-[1.35rem] border border-mint/35 bg-mint/12 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/70">Detail layanan</p>
            <p className="mt-3 text-sm leading-7 text-charcoal">{service.note}</p>
          </div>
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
            eyebrow="03 / WHY PARTNER WITH US"
            title="Precision in Every Project."
            description="Lima prinsip kerja perusahaan mencerminkan kualitas, ketepatan, dan profesionalisme di setiap proyek."
            className="max-w-4xl"
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="rounded-[2rem] border border-line bg-white p-6 shadow-[0_24px_80px_rgba(8,19,15,0.08)] sm:p-8 lg:p-10">
            <ol className="divide-y divide-line">
              {site.whyPartnerWithUs.map((item, index) => (
                <li key={item.title} className="grid gap-4 py-6 lg:grid-cols-[auto_0.88fr_1.32fr] lg:items-start lg:gap-6">
                  <div className="font-display text-4xl leading-none text-forest/65">{item.number}</div>
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-forest/58">Principle</p>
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
    <section data-nav-theme="dark" className="relative overflow-hidden bg-[linear-gradient(180deg,#08130F_0%,#10241B_100%)] py-20 text-paper sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(143,224,188,0.12),transparent_22%),radial-gradient(circle_at_82%_0%,rgba(45,121,86,0.18),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.06),transparent_20%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:72px_72px] opacity-[0.12]" />

      <div className={cn(containerClass, 'relative grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start')}>
        <Reveal className="space-y-6">
          <SectionHeading
            eyebrow="04 / OUR DIRECTION"
            title="Vision & Mission"
            description="Visi dan misi perusahaan menjadi dasar arah kerja dan standar pelayanan."
            className="max-w-3xl"
            inverse
          />

          <div className={cn(darkPanelClass, 'p-7 sm:p-8 lg:p-10')}>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint/72">Vision</p>
            <p className="mt-5 max-w-2xl font-display text-[clamp(2rem,2.8vw,3.4rem)] leading-[1.14] text-paper">{site.vision}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-paper/72">Berfokus pada kualitas, ketepatan, dan teknologi terkini.</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-paper/60">Mission</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-paper/70">Tiga misi utama yang menjadi pedoman pelaksanaan kerja perusahaan.</p>

            <div className="mt-6 space-y-4">
              {site.missions.map((mission, index) => (
                <div key={mission} className="flex gap-4 rounded-[1.4rem] border border-white/10 bg-white/[0.05] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] font-display text-lg text-mint">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-display text-lg leading-tight text-paper sm:text-xl">{mission}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section id="perusahaan" data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="06 / OUR PEOPLE"
            title="Leadership Behind The Execution."
            description="Kepemimpinan dan struktur organisasi ditata ulang untuk menampilkan konteks konstruksi bangunan, telekomunikasi, dan pengadaan."
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-4 text-sm font-semibold uppercase tracking-[0.32em] text-forest/55">Planning, Engineering, Construction & Implementasi</div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {site.leadership.map((leader) => (
            <Reveal key={leader.name}>
              <article className={cn(cardClass, 'h-full p-6 sm:p-7')}>
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.35rem] bg-forest text-paper shadow-[0_14px_36px_rgba(23,63,46,0.18)]">
                    <span className="font-display text-xl font-semibold">{getMonogram(leader.name)}</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-forest/65">Leadership</p>
                    <h3 className="mt-2 font-display text-2xl text-charcoal">{leader.name}</h3>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.22em] text-forest">{leader.role}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted">{leader.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <OrganizationDiagram />
        </Reveal>
      </div>
    </section>
  );
}

export function CompanyInfoSection() {
  return (
    <section id="company-info" data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="07 / COMPANY INFORMATION"
            title="Official corporate credentials."
            description="Informasi legal dan administratif perusahaan tersaji secara ringkas."
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <article className={cn(cardClass, 'h-full p-6 sm:p-8')}>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Identitas resmi</p>
              <h3 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">{site.name}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{site.shortDescription}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoCard label="NIB" value={site.legalInfo.nib} mono />
                <InfoCard label="Registration date" value={site.legalInfo.registrationDate} />
                <InfoCard label="Business license validity" value={site.legalInfo.validity} />
                <InfoCard label="Issuing institution" value={site.legalInfo.issuingInstitution} />
              </div>

              <div className="mt-6 rounded-[1.35rem] border border-line bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/65">Headquarters</p>
                <p className="mt-3 text-sm leading-7 text-charcoal">{site.headquarters}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className={cn(cardClass, 'h-full p-6 sm:p-8')}>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Alamat kantor</p>
              <h3 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">Alamat kantor</h3>

              <div className="mt-6 space-y-4">
                {site.addresses.map((address) => (
                  <div key={address.label} className="rounded-[1.35rem] border border-line bg-white p-5 shadow-[0_10px_28px_rgba(8,19,15,0.06)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/65">{address.label}</p>
                    <p className="mt-3 text-sm leading-7 text-charcoal">{address.value}</p>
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

export function ContactSection() {
  return (
    <section id="kontak" data-nav-theme="light" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="08 / LET'S CONNECT"
            title="Let's Build Something Meaningful."
            description={site.contactLead}
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
          <Reveal className="space-y-5">
            <div className={cn(cardClass, 'space-y-6 p-6 sm:p-8')}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Kontak resmi</p>
                <h3 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">MEGASOLUSINDO Bandar Lampung</h3>
                <p className="mt-4 text-sm leading-7 text-muted">Saluran komunikasi untuk konsultasi proyek konstruksi bangunan, pengadaan perangkat IT, dan kerja sama infrastruktur telekomunikasi.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <ContactCard icon={<Mail className="h-5 w-5" />} label="Email" value={site.email} href={`mailto:${site.email}`} />
                <ContactCard icon={<Phone className="h-5 w-5" />} label="Telepon" value={site.phone} href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} />
                <ContactCard icon={<MapPin className="h-5 w-5" />} label="Lokasi" value={site.city} />
                <ContactCard icon={<Building2 className="h-5 w-5" />} label={site.addresses[0].label} value={site.addresses[0].value} />
                <ContactCard icon={<Building2 className="h-5 w-5" />} label={site.addresses[1].label} value={site.addresses[1].value} />
              </div>

              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${site.email}`} className={buttonPrimaryClass}>
                  Kirim email
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className={buttonSecondaryClass}>
                  Telepon sekarang
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={cn(cardClass, 'p-6 sm:p-8')}>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-forest/65">Kirim pesan</p>
              <h3 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">Formulir kontak</h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                Formulir ini memvalidasi isian dan memberikan feedback pengiriman. Email langsung tersedia sebagai fallback jika pengiriman otomatis belum berhasil.
              </p>

              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex h-full items-start gap-3 rounded-[1.25rem] border border-line bg-white p-4 transition hover:border-forest/20 hover:bg-white shadow-[0_10px_28px_rgba(8,19,15,0.05)]">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest text-paper">{icon}</div>
      <div>
        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-forest/65">{label}</p>
        <p className="mt-2 text-sm leading-7 text-charcoal">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}

function InfoCard({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-[1.25rem] border border-line bg-paper p-4 shadow-[0_10px_28px_rgba(8,19,15,0.05)]">
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-forest/65">{label}</p>
      <p className={cn('mt-3 text-sm leading-7 text-charcoal', mono && 'break-words font-mono text-[0.78rem]')}>{value}</p>
    </div>
  );
}

function getMonogram(name: string) {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}
