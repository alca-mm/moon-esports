import { type ReactNode } from 'react';
import { type PlayerSocials, type Role } from '../../types/teams';

/* Decorative only: the text next to an icon, or an aria-label, names it. */

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

// Lanes as seen on the map: the corner is the lane, the square the far base.
const rolePaths: Record<Role, string> = {
  Top: 'M4 20V4h16M13 13h7v7h-7z',
  Jungle: 'M12 21V9m0 7C12 10 9 6 4.5 3 4 9.5 6 14 12 16Zm0 0c0-6 3-10 7.5-13 .5 6.5-1.5 11-7.5 13Z',
  Mid: 'M5 19 19 5M4 13V4h9m7 7v9h-9',
  ADC: 'M20 4v16H4M4 4h7v7H4z',
  Support: 'M12 3l7.5 3v5.5c0 4.5-3 7.5-7.5 9.5-4.5-2-7.5-5-7.5-9.5V6zM12 8.5v6M9 11.5h6',
};

export function RoleIcon({ role }: { role: Role }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" {...line}><path d={rolePaths[role]} /></svg>;
}

const socialShapes: Record<keyof PlayerSocials, ReactNode> = {
  x: <path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />,
  twitch: <path fill="currentColor" d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />,
  instagram: <g {...line} strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5.5" /><circle cx="12" cy="12" r="4.5" /><path d="M17.5 6.5h.01" /></g>,
  discord: <path fill="currentColor" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />,
  opgg: <path {...line} strokeWidth={2.25} d="M4 20v-6m5.5 6V9m5 11v-8M20 20V4" />,
};

export function SocialIcon({ name }: { name: keyof PlayerSocials }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{socialShapes[name]}</svg>;
}

const flagShapes: Record<string, ReactNode> = {
  DE: <><path fill="#000" d="M0 0h20v5H0z" /><path fill="#d00" d="M0 5h20v5H0z" /><path fill="#ffce00" d="M0 10h20v5H0z" /></>,
  AT: <><path fill="#c8102e" d="M0 0h20v15H0z" /><path fill="#fff" d="M0 5h20v5H0z" /></>,
  CH: <><path fill="#da291c" d="M0 0h20v15H0z" /><path fill="#fff" d="M8.5 3h3v3h3v3h-3v3h-3V9h-3V6h3z" /></>,
};

/** Drawn, because Windows shows flag emoji as plain letters. */
export function Flag({ country }: { country: string }) {
  return <svg className="flag" viewBox="0 0 20 15" aria-hidden="true">{flagShapes[country]}</svg>;
}

export function BackIcon() {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" {...line}><path d="M15 5l-7 7 7 7" /></svg>;
}
