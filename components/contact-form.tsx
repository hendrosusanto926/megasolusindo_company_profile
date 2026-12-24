'use client';

import { ArrowRight, Loader2, Mail } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

import { buttonPrimaryClass, buttonSecondaryClass } from '@/components/styles';
import { site } from '@/data/site';
import { cn, formatWhatsAppNumber } from '@/lib/utils';

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type ErrorState = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  subject: 'Konsultasi Proyek',
  message: ''
};

function validate(values: FormState) {
  const errors: ErrorState = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Nama minimal 2 karakter.';
  }

  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.';
  }

  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<ErrorState>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const whatsappDisplay = formatWhatsAppNumber(site.phone);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`${form.subject} - ${form.company || form.name || site.brand}`);
    const body = encodeURIComponent(
      [
        `Nama: ${form.name || '-'}`,
        `Perusahaan: ${form.company || '-'}`,
        `Email: ${form.email || '-'}`,
        `Telepon: ${form.phone || '-'}`,
        '',
        form.message || 'Tulis kebutuhan proyek Anda di sini.'
      ].join('\n')
    );

    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [form.company, form.email, form.message, form.name, form.phone, form.subject]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      setFeedback('Mohon periksa kembali isian formulir yang ditandai.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const result = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Pengiriman gagal.');
      }

      setStatus('success');
      setFeedback(result.message || 'Pesan berhasil dikirim.');
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus('error');
      setFeedback('Pengiriman belum berhasil. Gunakan email langsung atau telepon yang tersedia.');
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nama" error={errors.name}>
          <input
            className={inputClass}
            type="text"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            placeholder="Nama Anda"
          />
        </Field>
        <Field label="Perusahaan" error={errors.company}>
          <input
            className={inputClass}
            type="text"
            value={form.company}
            onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
            autoComplete="organization"
            placeholder="Nama perusahaan"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            className={inputClass}
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            placeholder="nama@perusahaan.com"
          />
        </Field>
        <Field label="Telepon" error={errors.phone}>
          <input
            className={inputClass}
            type="tel"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            autoComplete="tel"
            placeholder="Nomor telepon"
          />
        </Field>
      </div>

        <Field label="Kebutuhan" error={errors.subject}>
          <select
            className={inputClass}
            value={form.subject}
            onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
          >
            <option>Konsultasi Proyek</option>
            <option>Konstruksi Bangunan</option>
            <option>Kemitraan Bisnis</option>
            <option>Pengadaan Perangkat IT & Jaringan</option>
            <option>Jaringan Fiber Optic</option>
            <option>Lainnya</option>
          </select>
        </Field>

      <Field label="Pesan" error={errors.message}>
        <textarea
          className={cn(inputClass, 'min-h-40 resize-none')}
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          rows={6}
          placeholder="Ceritakan kebutuhan proyek atau permintaan informasi yang ingin Anda sampaikan."
          aria-invalid={Boolean(errors.message)}
        />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={buttonPrimaryClass} disabled={status === 'sending'}>
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
          {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
          <ArrowRight className="h-4 w-4" />
        </button>
        <a href={mailtoHref} className={buttonSecondaryClass}>
          Buka Email
        </a>
      </div>

      <p className="text-xs leading-6 text-muted">
        Respons cepat via {site.email} atau WhatsApp {whatsappDisplay}. Jika formulir gagal, tombol email langsung membuka klien email dengan pesan yang sudah terisi.
      </p>

      <div aria-live="polite" className="min-h-6 text-sm font-medium">
        {feedback ? <p className={status === 'success' ? 'text-forest' : 'text-rose-700'}>{feedback}</p> : null}
      </div>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-charcoal">{label}</span>
      {children}
      {error ? <span className="text-xs font-medium text-rose-700">{error}</span> : null}
    </label>
  );
}

const inputClass =
  'w-full rounded-[1.25rem] border border-line bg-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-muted/55 focus:border-forest focus:ring-2 focus:ring-forest/10';
