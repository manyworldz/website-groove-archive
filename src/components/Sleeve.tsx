import type { Print } from '@/lib/sleeves';

export function Sleeve({ print, genre, festival = false }: { print: Print; genre?: string | null; festival?: boolean }) {
  const { artist, caption, code, number, paper, image, cover } = print;
  return (
    <span aria-hidden="true" className="sleeve" style={{ backgroundColor: paper[0], color: paper[1] }}>
      {cover ? <span className="finished" style={{ backgroundImage: 'url(' + cover + ')' }} /> : <>
        <span className="imprint"><span>◉　TGA　/　{festival ? 'Festival Edition' : genre?.split(' & ')[0] || 'DJ set'}</span> Nº {number}</span>
        <span className="celestial" style={{ backgroundImage: 'url(' + image + ')' }} />
        <span className="print-name" style={{fontSize: Math.min(14, 176 / artist.length) + 'cqw'}}>{artist}</span>
        <span className="imprint"><span>{caption}</span>{code}</span>
      </>}
    </span>
  );
}
