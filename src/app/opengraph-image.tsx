import { ImageResponse } from 'next/og';

export const alt = 'Jhankar Dance Academy — Kanpur | Dance, Zumba & Gymnastics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          background:
            'radial-gradient(circle at 82% 28%, rgba(230,184,92,0.28), transparent 42%), radial-gradient(circle at 18% 72%, rgba(139,92,246,0.36), transparent 46%), radial-gradient(circle at 55% 88%, rgba(225,29,143,0.22), transparent 40%), #050507',
          color: '#F7F5F2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 22,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#E6B85C',
          }}
        >
          <span>JHANKAR DANCE ACADEMY</span>
          <span style={{ opacity: 0.5 }}>•</span>
          <span style={{ color: '#D4CEE0' }}>KANPUR</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
            }}
          >
            FEEL THE RHYTHM.
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              color: '#E6B85C',
            }}
          >
            LIVE THE DANCE.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: 28,
            fontSize: 22,
            color: '#B8B3C5',
          }}
        >
          <span>Dance • Zumba • Gymnastics</span>
          <span>Sankh Chauraaha, Kanpur • @jhankar_danceacademy</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
