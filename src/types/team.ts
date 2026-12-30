export type Role = 'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support';

export interface PlayerSocials {
  x?: string;
  twitch?: string;
  instagram?: string;
  opgg?: string;
  discord?: string;
}

export interface Player {
  id: string;
  gamertag: string;
  realName?: string;
  summonerName?: string;
  role?: Role;
  isSubstitute?: boolean;
  /** Only for people without an in-game role, e.g. the coach. */
  staffRole?: string;
  nationality?: string;
  age?: number;
  /** Riot's champion key and skin number: together the name of the picture in assets/champions. */
  champion?: string;
  skinId?: number;
  skinName?: string;
  /** Where the face is in the splash art, two percentages. */
  splashPosition?: string;
  splashSize?: string;
  socials?: PlayerSocials;
}

export interface Team {
  name: string;
  tier: string;
  tagline: string;
  description: string;
  founded: string;
  players: Player[];
  primeLeagueUrl: string;
}
