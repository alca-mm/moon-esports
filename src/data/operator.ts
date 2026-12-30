export interface Operator {
  /** Legal name including the legal form, or the full name of the person. */
  name: string;
  /** Legal entities only: who represents it (§ 5 DDG). */
  representative?: string;
  street: string;
  city: string;
  /** Also switches on the contact form, which writes to this address. */
  email: string;
  /** Person responsible for the content (§ 18 Abs. 2 MStV). */
  responsible: string;
}

/**
 * Who runs this website. Shown in Impressum, Datenschutz and Kontakt.
 * null = not confirmed yet: the pages say so, and nothing is sent anywhere.
 */
export const operator: Operator | null = null;
