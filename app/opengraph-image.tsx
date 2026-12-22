import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const runtime = 'edge';

export const alt = `${SITE.name} · ${SITE.role} portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Assets are bundled via import.meta.url (edge runtime has no fs).
const bin = (u: URL) => fetch(u).then((r) => r.arrayBuffer());
const txt = (u: URL) => fetch(u).then((r) => r.text());

const TOOLS = [
  ['Illustrator', 'illustrator'],
  ['Photoshop', 'photoshop'],
  ['CorelDraw', 'coreldraw'],
  ['Canva', 'canva'],
] as const;

export default async function Image() {
  const [bebas, inter600, inter400, logos] = await Promise.all([
    bin(new URL('../assets/og/bebas.woff', import.meta.url)),
    bin(new URL('../assets/og/inter-600.woff', import.meta.url)),
    bin(new URL('../assets/og/inter-400.woff', import.meta.url)),
    Promise.all([
      txt(new URL('../assets/og/illustrator.txt', import.meta.url)),
      txt(new URL('../assets/og/photoshop.txt', import.meta.url)),
      txt(new URL('../assets/og/coreldraw.txt', import.meta.url)),
      txt(new URL('../assets/og/canva.txt', import.meta.url)),
    ]),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 80px',
          background: 'radial-gradient(circle at 85% 20%, #3a0507 0%, #120203 45%, #000 80%)',
          color: '#fff',
          fontFamily: 'Inter',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: '#e50914', display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Bebas', lineHeight: 0.9 }}>
          <span style={{ fontSize: 190 }}>NITIZ</span>
          <span style={{ fontSize: 112, color: '#e50914', letterSpacing: 26 }}>SHARMA</span>
        </div>
        <div style={{ display: 'flex', fontSize: 38, fontWeight: 600, marginTop: 26 }}>
          {SITE.role}
          <span style={{ color: '#e50914', margin: '0 18px' }}>·</span>
          <span style={{ color: '#bdbdbd', fontWeight: 400 }}>3 years · 20+ clients worldwide</span>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
          {TOOLS.map(([name], i) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 20px 10px 12px',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.16)',
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              <img src={logos[i]} width={40} height={40} style={{ borderRadius: 8 }} />
              {name}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', right: 80, bottom: 46, fontSize: 24, color: '#8a8a8a', display: 'flex' }}>nitiz.vercel.app</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Bebas', data: bebas, weight: 400, style: 'normal' },
        { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
        { name: 'Inter', data: inter600, weight: 600, style: 'normal' },
      ],
    },
  );
}
