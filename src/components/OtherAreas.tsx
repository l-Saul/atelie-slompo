import { useRotatingPhotos } from '../lib/photo-rotation';
import type { AreaCard } from '../lib/area-cards';
import RotatingImage, { NoScriptPhoto } from './RotatingImage';

interface Props {
  areas: AreaCard[];
}

// Measured card widths; the container stops growing at 1376 px.
const SIZES =
  '(min-width: 1376px) 411px, (min-width: 900px) calc(31vw - 0.75rem), calc(100vw - 2.5rem)';

/** "Conheça outros serviços" cards: one random photo per area on every visit. */
export default function OtherAreas({ areas }: Props) {
  const picks = useRotatingPhotos(areas, 'photo-rotation:other-areas', SIZES);

  return (
    <ul className="other-areas">
      {areas.map((area, index) => (
        <li key={area.key} className="reveal">
          <a className="other-areas__card" href={area.href}>
            <span className="other-areas__frame">
              {picks ? (
                <RotatingImage key={picks[index].id} photo={picks[index]} sizes={SIZES} />
              ) : (
                <NoScriptPhoto photo={area.photos[0]} />
              )}
            </span>
            <span className="other-areas__name" style={{ viewTransitionName: `area-${area.key}` }}>
              {area.name}
            </span>
            <span className="other-areas__summary">{area.summary}</span>
            <svg
              className="icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 12h15" />
              <path d="M13.5 6l6 6-6 6" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
