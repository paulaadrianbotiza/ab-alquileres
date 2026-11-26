// Función serverless de Vercel: recibe el formulario y lo envía por email con Resend.
// Variables de entorno (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY  (obligatoria)  API key de https://resend.com
//   CONTACT_TO      (opcional)     destinatario, por defecto info@adrianbotiza.es
//   CONTACT_FROM    (opcional)     remitente; requiere dominio verificado en Resend.
//                                  Por defecto "Web AB Inmobiliaria <onboarding@resend.dev>"

const TO = process.env.CONTACT_TO || 'info@adrianbotiza.es';
const FROM = process.env.CONTACT_FROM || 'Web AB Inmobiliaria <onboarding@resend.dev>';
const MODALIDADES = [
  'Básico · Trámite de alquiler cerrado',
  'Estándar · Paquete Alquiler',
  'Premium · Gestión integral del alquiler',
  'Aún no lo sé, asesoradme',
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  // Honeypot anti-spam: si viene relleno, fingimos éxito y no enviamos nada.
  if (clean(body.web, 200)) return res.status(200).json({ ok: true });

  const nombre = clean(body.nombre, 120);
  const telefono = clean(body.telefono, 40);
  const email = clean(body.email, 160);
  const modalidad = MODALIDADES.includes(body.modalidad) ? body.modalidad : MODALIDADES[3];
  const mensaje = clean(body.mensaje, 3000);
  const privacidad = body.privacidad === 'on' || body.privacidad === true;

  if (!nombre || !telefono || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !privacidad) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }
  if (!process.env.RESEND_API_KEY) {
    console.error('Falta RESEND_API_KEY');
    return res.status(500).json({ error: 'Servidor sin configurar' });
  }

  const filas = [['Nombre', nombre], ['Teléfono', telefono], ['Email', email], ['Modalidad', modalidad], ['Mensaje', mensaje || '—']];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#2A2A2A">
<h2 style="color:#EF3341;font-weight:400">Nueva solicitud · Encargo de alquiler</h2>
<table cellpadding="8" style="border-collapse:collapse">${filas
    .map(([k, v]) => `<tr><td style="color:#6B6B6B;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table></div>`;
  const text = filas.map(([k, v]) => `${k}: ${v}`).join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Solicitud de alquiler · ${modalidad.split(' · ')[0]} · ${nombre}`,
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text());
      return res.status(502).json({ error: 'No se pudo enviar el email' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'No se pudo enviar el email' });
  }
}
