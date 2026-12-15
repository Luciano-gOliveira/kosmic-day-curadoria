import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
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
          backgroundColor: '#0c0d0c',
          border: '6px solid #27272a',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '16px',
            backgroundColor: '#1d4ed8',
          }}
        />

        <span
          style={{
            color: '#f4f3ee',
            fontSize: 82,
            fontWeight: 900,
            letterSpacing: '-0.05em',
            fontFamily: 'sans-serif',
            lineHeight: 0.95,
          }}
        >
          KD
        </span>

        <span
          style={{
            color: '#a1a1aa',
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.24em',
            fontFamily: 'monospace',
            marginTop: 8,
          }}
        >
          1 DE 1
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}