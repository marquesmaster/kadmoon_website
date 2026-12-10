import { ImageResponse } from 'next/og';

export const alt = 'Kadmoon: custom software, built to run your business.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(120deg, #0A0E1D 55%, #4A0F25 100%)',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#FFFFFF', letterSpacing: '0.16em' }}>KADMOON</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 76, color: '#FFFFFF', letterSpacing: '-0.04em', lineHeight: 1.05 }}>
            Custom software, built to run your business,
          </div>
          <div style={{ display: 'flex', fontSize: 44, color: '#FF5C7A', letterSpacing: '-0.03em', marginTop: 18 }}>
            delivered in up to two months at a fixed price.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#A7AEC6' }}>
          20,000+ hours delivered · $100M+ in projects shipped · 70+ clients
        </div>
      </div>
    ),
    size,
  );
}
