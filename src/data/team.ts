import type { Team } from '../types/team';

export const team: Team = {
  name: 'MOON Mothlings',
  tier: 'Noch keine Ligastufe',
  tagline: 'Im Aufbau',
  description:
    'MOON Mothlings ist ein neu gegründetes League-of-Legends-Team aus der DACH-Region. Das Team befindet sich im Aufbau und bereitet sich auf die ersten offiziellen Matches vor.',
  founded: '2026',
  players: [
    {
      id: 'mem-pazu',
      gamertag: 'Pazu',
      summonerName: 'MOON Pazu#top',
      role: 'Top',
      nationality: 'DE',
      champion: 'Ornn',
      skinId: 20,
      skinName: 'Choo-Choo Ornn',
      splashPosition: '55% 24%',
      socials: {
        opgg: 'https://op.gg/de/lol/summoners/euw/MOON%20Pazu-top',
      },
    },
    {
      id: 'mem-oner',
      gamertag: 'Oner',
      summonerName: 'T1 Oner#KRT1',
      role: 'Jungle',
      nationality: 'DE',
      champion: 'Aatrox',
      skinId: 33,
      skinName: 'Primordian Aatrox',
      splashPosition: '52% 33%',
      socials: {
        opgg: 'https://op.gg/de/lol/summoners/euw/T1%20Oner-KRT1',
      },
    },
    {
      id: 'mem-lux',
      gamertag: 'Lux',
      summonerName: 'MOON Lux#FRAUD',
      role: 'Mid',
      nationality: 'DE',
      champion: 'Lux',
      skinId: 7,
      skinName: 'Elementalist Lux',
      splashPosition: '56% 21%',
      socials: {
        opgg: 'https://op.gg/de/lol/summoners/euw/MOON%20Lux-FRAUD',
      },
    },
    {
      id: 'mem-znoosle',
      gamertag: 'Znoosle',
      summonerName: 'MOON Znoosle#luap',
      role: 'ADC',
      nationality: 'DE',
      champion: 'Yunara',
      skinId: 10,
      skinName: 'T1 Yunara',
      splashPosition: '49% 28%',
      socials: {
        opgg: 'https://op.gg/de/lol/summoners/euw/MOON%20Znoosle-luap',
      },
    },
    {
      id: 'mem-ippondatara',
      gamertag: 'Ippondatara',
      summonerName: 'Ippondatara#enni',
      role: 'Support',
      nationality: 'DE',
      champion: 'Bard',
      skinId: 8,
      skinName: 'Astronaut Bard',
      splashPosition: '51% 29%',
      socials: {
        opgg: 'https://op.gg/de/lol/summoners/euw/Ippondatara-enni',
      },
    },
    {
      id: 'mem-cori',
      gamertag: 'Cori',
      role: 'Support',
      isSubstitute: true,
      nationality: 'DE',
      champion: 'Ahri',
      skinId: 86,
      skinName: 'Immortalized Legend Ahri',
      splashPosition: '52% 16%',
      splashSize: '115%',
      socials: { opgg: '#' },
    },
    {
      id: 'mem-zanny',
      gamertag: 'Zanny',
      staffRole: 'Head Coach',
      nationality: 'DACH',
      champion: 'Blitzcrank',
      skinId: 6,
      skinName: 'iBlitzcrank',
      splashPosition: '72% 24%',
      splashSize: '115%',
      socials: { opgg: '#' },
    },
  ],
  primeLeagueUrl: 'https://www.primeleague.gg/de/leagues/teams/212210-mothlings',
};

/** Everyone with an in-game role: the five starters, then substitutes. */
export const lineup = team.players.filter((p) => p.role);
export const starters = lineup.filter((p) => !p.isSubstitute);
export const staff = team.players.filter((p) => !p.role);
