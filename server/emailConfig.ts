export interface ResendEmailConfig {
  readonly provider: 'resend';
  readonly apiKey: string;
  readonly from: string;
}

export interface SmtpEmailConfig {
  readonly provider: 'smtp';
  readonly host: string;
  readonly port: number;
  readonly secure: boolean;
  readonly user: string | null;
  readonly pass: string | null;
  readonly from: string;
}

export type EmailConfig = ResendEmailConfig | SmtpEmailConfig;

export interface EmailRuntime {
  readonly config: EmailConfig | null;
  readonly dryRun: boolean;
}

function clean(value: string | undefined): string {
  return (value ?? '').trim();
}

/**
 * Provider priority: Resend if RESEND_API_KEY + EMAIL_FROM are present, then
 * SMTP if SMTP_HOST + valid SMTP_PORT + EMAIL_FROM are present. Incomplete
 * configurations are ignored (never half-configured) so the UI can fall back.
 */
export function readEmailConfig(env: NodeJS.ProcessEnv = process.env): EmailConfig | null {
  const from = clean(env.EMAIL_FROM);
  const resendKey = clean(env.RESEND_API_KEY);
  if (resendKey && from) {
    return { provider: 'resend', apiKey: resendKey, from };
  }

  const host = clean(env.SMTP_HOST);
  const portText = clean(env.SMTP_PORT);
  if (host && from && portText) {
    const port = Number(portText);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      return null;
    }
    const secureText = clean(env.SMTP_SECURE).toLowerCase();
    const user = clean(env.SMTP_USER) || null;
    const pass = clean(env.SMTP_PASS) || null;
    if ((user && !pass) || (!user && pass)) {
      return null;
    }
    return {
      provider: 'smtp',
      host,
      port,
      secure: secureText === '1' || secureText === 'true' || port === 465,
      user,
      pass,
      from,
    };
  }

  return null;
}

export function readEmailRuntime(env: NodeJS.ProcessEnv = process.env): EmailRuntime {
  return {
    config: readEmailConfig(env),
    dryRun: clean(env.EMAIL_DRY_RUN) === '1',
  };
}
