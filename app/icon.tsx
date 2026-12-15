import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0c0d0c',
          border: '2px solid #27272a',
          borderRadius: '6px',
          position: 'relative',
        }}
      >
        {/* Detalhe azul remetendo ao boné/camisa do mascote */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            backgroundColor: '#1d4ed8',
          }}
        />

        <span
          style={{
            color: '#f4f3ee',
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: '-0.06em',
            fontFamily: 'sans-serif',
            lineHeight: 1,
          }}
        >
          KD
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}