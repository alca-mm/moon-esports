import { useState } from 'react';
import { portraitArt } from '../../data/teams';
import { type Player } from '../../types/teams';

interface SplashProps {
  player: Player;
  /** From tablet width on, load the full splash art and keep the face (splashPosition) in view. */
  wide?: boolean;
}

/** Champion art, or the player's initials when there is none. */
export default function Splash({ player, wide }: SplashProps) {
  const [failed, setFailed] = useState(false);
  const [x, y] = (player.splashPosition ?? '50% 25%').split(' ').map(parseFloat);

  return (
    <div className={`splash${wide ? ' splash--wide' : ''}`}>
      {player.splashImage && !failed ? (
        <picture>
          {wide && <source media="(min-width: 46em)" srcSet={player.splashImage} />}
          <img
            className="splash__img"
            src={portraitArt(player)}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ '--x': x, '--y': y, '--zoom': parseFloat(player.splashSize ?? '100%') / 100 } as React.CSSProperties}
            onError={() => setFailed(true)}
          />
        </picture>
      ) : (
        <div className="splash__fallback" aria-hidden="true">
          {player.gamertag.slice(0, 2).toUpperCase()}
        </div>
      )}
    </div>
  );
}
