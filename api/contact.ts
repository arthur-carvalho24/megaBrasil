const ALLOWED_SUBJECTS = new Set([
  'Solicitação de orçamento',
  'Consultoria',
  'Implantação de sistemas',
  'Suporte técnico',
  'Parcerias',
  'Dúvidas sobre serviços',
  'Outros assuntos',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: { headers?: Record<string, string | string[] | undefined>; socket?: { remoteAddress?: string } }): string {
  const forwardedFor = req.headers?.['x-forwarded-for'];
  if (typeof forwardedFor === 'string' && forwardedFor.length > 0) {
    return forwardedFor.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipRequests.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Muitas tentativas em curto período. Aguarde alguns minutos e tente novamente.',
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Proteção Honeypot
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot.length > 0) {
    return res.status(400).json({ error: 'Solicitação bloqueada pela verificação de segurança.' });
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const privacyConsent = body.privacyConsent === true;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (fullName.length < 2 || fullName.length > 140) {
    return res.status(400).json({ error: 'Informe um nome completo válido.' });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Informe um endereço de e-mail válido.' });
  }
  if (!ALLOWED_SUBJECTS.has(subject)) {
    return res.status(400).json({ error: 'Selecione um assunto válido.' });
  }
  if (message.length < 10 || message.length > 3000) {
    return res.status(400).json({
      error: 'A mensagem deve conter entre 10 e 3.000 caracteres.',
    });
  }
  if (!privacyConsent) {
    return res.status(400).json({
      error: 'É necessário concordar com a Política de Privacidade para enviar.',
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    return res.status(503).json({
      error:
        'O serviço de envio de e-mails ainda não foi configurado no servidor. Utilize os canais diretos da empresa.',
    });
  }

  const receivedAt = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'America/Sao_Paulo',
  }).format(new Date());

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || 'Não informado');
  const safeCompany = escapeHtml(company || 'Não informada');
  const safeSubject = escapeHtml(subject);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');
  const safeReceivedAt = escapeHtml(receivedAt);

  const plainText = [
    'NOVA SOLICITAÇÃO DE CONTATO',
    `Nome: ${fullName}`,
    `E-mail: ${email}`,
    `Telefone: ${phone || 'Não informado'}`,
    `Empresa: ${company || 'Não informada'}`,
    `Assunto: ${subject}`,
    'Mensagem:',
    message,
    `Data e horário de recebimento: ${receivedAt}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 640px;">
      <h2 style="margin: 0 0 16px; color: #15284B; border-bottom: 2px solid #d4af37; padding-bottom: 8px;">
        NOVA SOLICITAÇÃO DE CONTATO
      </h2>
      <p style="margin: 4px 0;"><strong>Nome:</strong> ${safeName}</p>
      <p style="margin: 4px 0;"><strong>E-mail:</strong> ${safeEmail}</p>
      <p style="margin: 4px 0;"><strong>Telefone:</strong> ${safePhone}</p>
      <p style="margin: 4px 0;"><strong>Empresa:</strong> ${safeCompany}</p>
      <p style="margin: 4px 0;"><strong>Assunto:</strong> ${safeSubject}</p>
      <div style="margin: 16px 0; padding: 14px; background: #f8fafc; border-left: 4px solid #15284B;">
        <p style="margin: 0 0 6px;"><strong>Mensagem:</strong></p>
        <p style="margin: 0;">${safeMessageHtml}</p>
      </div>
      <p style="margin: 12px 0 0; font-size: 13px; color: #475569;">
        <strong>Data e horário de recebimento:</strong> ${safeReceivedAt}
      </p>
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[NOVO CONTATO PELO SITE] — ${subject}`,
        html: htmlBody,
        text: plainText,
      }),
    });

    const data = await resendResponse.json().catch(() => ({}));

    if (!resendResponse.ok || !data?.id) {
      return res.status(502).json({
        error: 'O serviço de e-mail não confirmou o recebimento da solicitação.',
      });
    }

    return res.status(200).json({
      ok: true,
      id: data.id,
    });
  } catch {
    return res.status(502).json({
      error: 'Falha de comunicação ao tentar encaminhar a mensagem.',
    });
  }
}