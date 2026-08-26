import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Resumatic — Free Online Resume Builder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f2a6b',
          backgroundImage: 'linear-gradient(135deg, #0f2a6b 0%, #1a3f8f 60%, #2fb6ac 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 96,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: -2,
          }}
        >
          Resumatic
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 24,
            fontSize: 36,
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          Free Online Resume Builder
        </div>
      </div>
    ),
    { ...size }
  );
}
