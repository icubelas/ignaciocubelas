import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const POST: APIRoute = async ({ request, redirect }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect('/contacto?estado=error', 303);
  }

  // Honeypot: bots rellenan el campo oculto; respondemos como éxito sin enviar nada.
  if (form.get('empresa')) {
    return redirect('/contacto?estado=enviado', 303);
  }

  const nombre = String(form.get('nombre') ?? '').trim().slice(0, 200);
  const email = String(form.get('email') ?? '').trim().slice(0, 200);
  const mensaje = String(form.get('mensaje') ?? '').trim().slice(0, 5000);

  if (!nombre || !mensaje || !EMAIL_RE.test(email)) {
    return redirect('/contacto?estado=error', 303);
  }

  const apiKey = (env as Record<string, string | undefined>).RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY no configurada');
    return redirect('/contacto?estado=error', 303);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Web <contacto@ignaciocubelas.com>',
      to: ['icubelas@gmail.com'],
      reply_to: email,
      subject: `Contacto web — ${nombre}`,
      text: `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return redirect('/contacto?estado=error', 303);
  }

  return redirect('/contacto?estado=enviado', 303);
};
