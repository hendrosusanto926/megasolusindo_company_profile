import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630
};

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
          padding: 64,
          background:
            'linear-gradient(135deg, #173F2E 0%, #224c38 48%, #0f281d 100%)',
          color: '#FAFBF9',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background: 'rgba(143, 199, 181, 0.18)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '0.18em'
            }}
          >
            MS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, letterSpacing: '0.28em', opacity: 0.78 }}>MEGASOLUSINDO</div>
            <div style={{ fontSize: 18, marginTop: 6, opacity: 0.84 }}>PT. Mitra Sukses Gemilang Solusi Indonesia</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 900 }}>
          <div style={{ fontSize: 22, letterSpacing: '0.26em', opacity: 0.75 }}>CORPORATE PROFILE</div>
          <div style={{ fontSize: 68, lineHeight: 0.95, fontWeight: 700 }}>
          Solusi Konstruksi Bangunan, Telekomunikasi & Infrastruktur
        </div>
        <div style={{ fontSize: 26, lineHeight: 1.4, opacity: 0.86 }}>
          Konstruksi bangunan, fiber optic, jaringan telekomunikasi, dan pengadaan perangkat IT untuk kebutuhan proyek dan kemitraan bisnis.
        </div>
      </div>
      </div>
    ),
    size
  );
}
