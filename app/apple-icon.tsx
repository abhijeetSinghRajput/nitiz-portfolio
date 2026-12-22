import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const bebas = await fetch(new URL('../assets/og/bebas.woff', import.meta.url)).then((r) => r.arrayBuffer());
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', color: '#e50914', fontFamily: 'Bebas', fontSize: 112, paddingTop: 10 }}>
        NS
      </div>
    ),
    { ...size, fonts: [{ name: 'Bebas', data: bebas, weight: 400, style: 'normal' }] },
  );
}
