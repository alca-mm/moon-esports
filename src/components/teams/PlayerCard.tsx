import { type Player, type PlayerSocials } from '../../types/teams';
import { Flag, SocialIcon } from '../ui/icons';
import RoleBadge from './RoleBadge';
import Splash from './Splash';

interface PlayerCardProps {
  player: Player;
}

const countryNames: Record<string, string> = { DE: 'Deutschland', AT: 'Österreich', CH: 'Schweiz' };

const socialLabels: Record<keyof PlayerSocials, string> = {
  opgg: 'OP.GG',
  x: 'X',
  twitch: 'Twitch',
  instagram: 'Instagram',
  discord: 'Discord',
};

export default function PlayerCard({ player }: PlayerCardProps) {
  // '#' marks a profile that is not known yet: it gets no link.
  const links = (Object.keys(socialLabels) as (keyof PlayerSocials)[]).flatMap((key) => {
    const url = player.socials?.[key];
    return url && url !== '#' ? [{ key, url, label: socialLabels[key] }] : [];
  });
  const status = player.staffRole ?? (player.isSubstitute ? 'Substitute' : undefined);
  const country = player.nationality && countryNames[player.nationality];
  const details = [
    { label: 'Name', value: player.realName },
    { label: 'Rolle', value: status && player.role },
    { label: 'Champion', value: player.champion },
    { label: 'Skin', value: player.skinName },
    { label: 'Herkunft', value: country ? <><Flag country={player.nationality!} />{country}</> : player.nationality },
    { label: 'Alter', value: player.age && `${player.age} Jahre` },
  ].filter(({ value }) => value);

  return (
    // Without a link inside, the card itself takes focus so keyboards can open the panel.
    <div
      className="player-card"
      role="group"
      aria-label={player.gamertag}
      tabIndex={links.length === 0 ? 0 : undefined}
    >
      <Splash player={player} wide={!status} />

      {/* Resting name: the panel rises over it and repeats it */}
      <div className="player-card__name" aria-hidden="true">{player.gamertag}</div>

      {!status && player.role && <RoleBadge role={player.role} />}

      <div className="player-card__panel">
        <h3 className="player-card__gamertag">{player.gamertag}</h3>
        {status && <p className="player-card__status">{status}</p>}
        {player.summonerName && <p className="player-card__summoner">{player.summonerName}</p>}

        {details.length > 0 && (
          <dl className="player-card__details">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {links.length > 0 && (
          <div className="player-card__socials">
            {links.map(({ key, url, label }) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="player-card__link"
                aria-label={`${label} von ${player.gamertag} (neuer Tab)`}
              >
                <SocialIcon name={key} />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
