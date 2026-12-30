import { describe, it, expect } from 'vitest';
import { buildContactMailto } from './contact';

const message = { name: 'Jörg', email: 'joerg@example.com', subject: '', message: 'Hallo' };

describe('buildContactMailto', () => {
  it('encodes umlauts, & and line breaks so nothing is lost or splits the link', () => {
    expect(
      buildContactMailto('info@example.com', { ...message, subject: 'Prüfung & Co', message: 'Größe?\nA&B=C' }),
    ).toBe(
      'mailto:info@example.com?subject=Pr%C3%BCfung%20%26%20Co' +
        '&body=Gr%C3%B6%C3%9Fe%3F%0D%0AA%26B%3DC%0D%0A%0D%0AJ%C3%B6rg%0D%0Ajoerg%40example.com',
    );
  });

  it('uses a default subject when none is given', () => {
    expect(buildContactMailto('info@example.com', message)).toContain('?subject=Kontaktanfrage&');
  });
});
