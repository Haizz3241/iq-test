import { createTransport } from 'nodemailer';
import type { EmailConfig } from './emailConfig';
import type { BuiltEmail } from './emailBuilder';

export type EmailSender = (config: EmailConfig, email: BuiltEmail) => Promise<void>;

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailDeliveryError';
  }
}

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

async function sendWithResend(
  config: Extract<EmailConfig, { provider: 'resend' }>,
  email: BuiltEmail,
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.from,
        to: [email.to],
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
      signal: AbortSignal.timeout(12_000),
    });
  } catch {
    throw new EmailDeliveryError('Resend request failed');
  }
  if (!response.ok) {
    throw new EmailDeliveryError(`Resend responded with ${response.status}`);
  }
}

async function sendWithSmtp(
  config: Extract<EmailConfig, { provider: 'smtp' }>,
  email: BuiltEmail,
): Promise<void> {
  try {
    const transporter = createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.user && config.pass ? { user: config.user, pass: config.pass } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transporter.sendMail({
      from: config.from,
      to: email.to,
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    transporter.close();
  } catch {
    throw new EmailDeliveryError('SMTP delivery failed');
  }
}

/** Deliver a built report email using the configured provider. Never logs PII. */
export async function deliverEmail(config: EmailConfig, email: BuiltEmail): Promise<void> {
  if (config.provider === 'resend') {
    return sendWithResend(config, email);
  }
  return sendWithSmtp(config, email);
}
