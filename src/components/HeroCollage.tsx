import type { CSSProperties } from 'react';
import { useRotatingPhotos } from '../lib/photo-rotation';
import type { AreaCard } from '../lib/area-cards';
import RotatingImage, { NoScriptPhoto } from './RotatingImage';

interface Props {
  areas: AreaCard[];
}

// Measured tile widths; the container stops growing at 1376 px.
const SIZES = '(min-width: 1376px) 277px, (min-width: 960px) 20vw, calc(50vw - 1.5rem)';

/** Home collage: one random photo per area on every visit. */
export default function HeroCollage({ areas }: Props) {
  const picks = useRotatingPhotos(areas, 'photo-rotation:hero', SIZES);

  return (
    <div className="hero__collage">
      {areas.map((area, index) => (
        <a
          key={area.key}
          className="hero__tile"
          href={area.href}
          style={{ '--i': index } as CSSProperties}
        >
          {picks ? (
            <RotatingImage
              key={picks[index].id}
              photo={picks[index]}
              sizes={SIZES}
              priority={index === 0}
            />
          ) : (
            <NoScriptPhoto photo={area.photos[0]} />
          )}
          <span className="hero__tile-label">{area.name}</span>
        </a>
      ))}
    </div>
  );
}
