import { type Player } from '../../types/team';

// Riot's official art, served from here: no request to Riot, and WebP is half the size.
const files = import.meta.glob<string>('../../assets/champions/*.webp', { eager: true, import: 'default' });

/** Splash (1215x717) and portrait (308x560) of the player's skin, undefined when a file is missing. */
export function artOf({ champion, skinId }: Player) {
  const path = `../../assets/champions/${champion}_${skinId}`;
  const splash = files[`${path}.webp`];
  const portrait = files[`${path}-portrait.webp`];
  return splash && portrait ? { splash, portrait } : undefined;
}
