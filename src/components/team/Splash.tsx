import { useState } from 'react';
import { type Player } from '../../types/team';
import { artOf } from './art';

interface SplashProps {
  player: Player;
  /** From tablet width on, load the full splash art and keep the face (splashPosition) in view. */
  wide?: boolean;
}

/** Champion art, or the player's initials when there is none. */
export default function Splash({ player, wide }: SplashProps) {
  const [failed, setFailed] = useState(false);
  const [x, y] = (player.splashPosition ?? '50% 25%').split(' ').map(parseFloat);
  const art = artOf(player);

  return (
    <div className={`splash${wide ? ' splash--wide' : ''}`}>
      {art && !failed ? (
        <picture>
          {wide && <source media="(min-width: 46em)" srcSet={art.splash} />}
          <img
            className="splash__img"
            loading="lazy" // before src, otherwise Safari starts loading at once
            src={art.portrait}
            alt=""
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
