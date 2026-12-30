export const CONTACT_EMAIL = 'contact@moon-esports.gg';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// shortcut: some mail programs cut mailto links after about 2000 characters, switch to a form backend if that matters.
export function buildContactMailto({ name, email, subject, message }: ContactMessage): string {
  const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, '\r\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject || 'Kontaktanfrage')}&body=${encodeURIComponent(body)}`;
}
