import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_ORIGINS = [
  'https://ignaciocubelas.com',
  'https://www.ignaciocubelas.com',
  'http://localhost:4321',
];

export const POST: APIRoute = async ({ request, redirect }) => {
  // CSRF: verificar Origin/Referer por origin exacto
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  if (origin && !ALLOWED_ORIGINS.includes(origin)) {
    return redirect('/contacto?estado=error', 303);
  }
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin;
      if (!ALLOWED_ORIGINS.includes(refOrigin)) {
        return redirect('/contacto?estado=error', 303);
      }
    } catch {
      return redirect('/contacto?estado=error', 303);
    }
  }
  // Rechazar si no hay ningún header de origen (curl, scripts bare)
  if (!origin && !referer) {
    return redirect('/contacto?estado=error', 303);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect('/contacto?estado=error', 303);
  }

  // Honeypot: bots rellenan el campo oculto; respondemos como éxito sin enviar nada.
  if (form.get('referencia')) {
    return redirect('/contacto?estado=enviado', 303);
  }

  const nombre = String(form.get('nombre') ?? '').trim().slice(0, 200);
  const email = String(form.get('email') ?? '').trim().slice(0, 200);
  const mensaje = String(form.get('mensaje') ?? '').trim().slice(0, 5000);

  if (!nombre || !mensaje || !EMAIL_RE.test(email)) {
    return redirect('/contacto?estado=error', 303);
  }

  const { RESEND_API_KEY: apiKey, CONTACT_TO: destinatario } = env as Record<string, string | undefined>;
  if (!apiKey) {
    console.error('RESEND_API_KEY no configurada');
    return redirect('/contacto?estado=error', 303);
  }
  if (!destinatario) {
    console.error('CONTACT_TO no configurada');
    return redirect('/contacto?estado=error', 303);
  }

  let res: Response;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Web <contacto@ignaciocubelas.com>',
        to: [destinatario],
        reply_to: email,
        subject: `Contacto web — ${nombre}`,
        text: `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`,
      }),
    });
  } catch {
    console.error('Resend no responde');
    return redirect('/contacto?estado=error', 303);
  }

  if (!res.ok) {
    // Sin el cuerpo de la respuesta: puede repetir la dirección de quien escribe.
    console.error('Resend error', res.status);
    return redirect('/contacto?estado=error', 303);
  }

  return redirect('/contacto?estado=enviado', 303);
};
