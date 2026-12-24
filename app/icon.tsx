import { ImageResponse } from 'next/og';

export const size = {
  width: 512,
  height: 512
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
          background: '#173F2E',
          color: '#FAFBF9',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        <div
          style={{
            width: 340,
            height: 340,
            borderRadius: 72,
            border: '8px solid rgba(143, 199, 181, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 54,
              borderRadius: 48,
              border: '4px solid rgba(255, 255, 255, 0.14)',
              transform: 'rotate(45deg)'
            }}
          />
          <div
            style={{
              fontSize: 126,
              fontWeight: 700,
              letterSpacing: '0.14em'
            }}
          >
            MS
          </div>
        </div>
      </div>
    ),
    size
  );
}
