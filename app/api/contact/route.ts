import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as ContactPayload | null;

  const name = payload?.name?.trim() ?? '';
  const email = payload?.email?.trim() ?? '';
  const message = payload?.message?.trim() ?? '';
  const company = payload?.company?.trim() ?? '';
  const phone = payload?.phone?.trim() ?? '';
  const subject = payload?.subject?.trim() ?? '';

  if (name.length < 2 || message.length < 10 || !isValidEmail(email)) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Mohon lengkapi nama, email yang valid, dan pesan yang lebih detail.'
      },
      { status: 422 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: 'Pesan berhasil dikirim. Tim MEGASOLUSINDO akan menindaklanjuti segera.',
    data: {
      name,
      company,
      email,
      phone,
      subject,
      message
    }
  });
}
