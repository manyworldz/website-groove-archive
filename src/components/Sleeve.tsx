import type { Print } from '@/lib/sleeves';

function Imprint({ left, right }: { left: string; right: string }) {
  // Reserve two monospace characters between the corners.
  const size = Math.min(3, 140 / (left.length + right.length + 2));
  return (
    <span className="imprint" style={{ fontSize: size + 'cqw' }}>
      <span>{left}</span><span>{right}</span>
    </span>
  );
}

export function Sleeve({ print, genre, festival = false }: { print: Print; genre?: string | null; festival?: boolean }) {
  const { artist, caption, date, moodDrive, number, paper, image, cover } = print;
  const nameSize = artist.length > 20
    ? Math.min(9.5, 280 / artist.length)
    : Math.min(14, 176 / artist.length);
  return (
    <span aria-hidden="true" className="sleeve" style={{ backgroundColor: paper[0], color: paper[1] }}>
      {cover ? <span className="finished" style={{ backgroundImage: 'url(' + cover + ')' }} /> : <>
        {festival
          ? <Imprint left="◉　TGA　/　Festival Edition" right={`Nº ${number}`} />
          : <Imprint left={moodDrive} right={genre ?? ''} />}
        <span className="celestial" style={{ backgroundImage: image
          ? 'url(' + image + ')'
          : 'repeating-radial-gradient(circle closest-side, currentColor 0 1%, transparent 1% 4%)'
        }} />
        <span className="print-name" style={{fontSize: nameSize + 'cqw'}}>{artist}</span>
        <Imprint left={caption} right={date} />
      </>}
    </span>
  );
}
