import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const BARS = 28;

export const PromoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const strikeWidth = interpolate(frame, [28, 52], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardProgress = spring({
    frame: frame - 36,
    fps,
    config: { damping: 20, stiffness: 110 },
  });

  const cameraScale = interpolate(frame, [0, 300], [1, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorX = interpolate(
    frame,
    [45, 110, 135, 210, 255],
    [1380, 960, 960, 620, 620],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const cursorY = interpolate(
    frame,
    [45, 110, 135, 210, 255],
    [820, 560, 560, 770, 770],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rippleProgress = interpolate(frame, [135, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isActivated = frame >= 138;

  const fontCss = `
    @font-face {
      font-family: 'NotoBengaliLocal';
      src: url('${staticFile('fonts/NotoSansBengali-Regular.ttf')}') format('truetype');
      font-weight: 400;
    }
    @font-face {
      font-family: 'NotoBengaliLocal';
      src: url('${staticFile('fonts/NotoSansBengali-Bold.ttf')}') format('truetype');
      font-weight: 700;
    }
  `;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05140e',
        fontFamily: "'NotoBengaliLocal', sans-serif",
        overflow: 'hidden',
      }}
    >
      <style>{fontCss}</style>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale})`,
          background:
            'radial-gradient(circle at 22% 20%, rgba(16, 185, 129, 0.28), transparent 45%), radial-gradient(circle at 82% 78%, rgba(52, 211, 153, 0.18), transparent 50%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: 72,
          paddingInline: 90,
          opacity: titleProgress,
          transform: `translateY(${interpolate(titleProgress, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <span style={{ color: '#ecfdf5', fontSize: 64, fontWeight: 700 }}>
            সময়, খরচ ও ঝামেলা
          </span>
          <span
            style={{
              position: 'relative',
              color: '#6ee7b7',
              fontSize: 64,
              fontWeight: 700,
            }}
          >
            ছাড়াই
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: '54%',
                height: 6,
                width: `${strikeWidth}%`,
                backgroundColor: '#34d399',
                borderRadius: 999,
              }}
            />
          </span>
        </div>
        <p style={{ color: '#a7f3d0', fontSize: 30, marginTop: 10 }}>
          স্মার্ট ভয়েস ও মোশন গ্রাফিক্স প্রোমো — কোড-নিয়ন্ত্রিত টাইমলাইন
        </p>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          margin: '34px auto 0',
          width: 1520,
          height: 620,
          borderRadius: 28,
          padding: 36,
          background: 'rgba(11, 36, 27, 0.86)',
          border: '1.5px solid rgba(110, 231, 183, 0.25)',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.55)',
          opacity: cardProgress,
          transform: `translateY(${interpolate(cardProgress, [0, 1], [48, 0])}px) scale(${cameraScale})`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: '#34d399',
              }}
            />
            <span style={{ color: '#d1fae5', fontSize: 28, fontWeight: 700 }}>
              ভয়েস স্টুডিও ড্যাশবোর্ড
            </span>
          </div>

          <div
            style={{
              padding: '12px 28px',
              borderRadius: 14,
              backgroundColor: isActivated ? '#10b981' : '#064e3b',
              color: isActivated ? '#03120c' : '#a7f3d0',
              fontSize: 24,
              fontWeight: 700,
              border: '1px solid rgba(110, 231, 183, 0.45)',
            }}
          >
            {isActivated ? 'তৈরি হচ্ছে ✓' : 'ক্লোন করুন'}
          </div>
        </div>

        <div
          style={{
            height: 250,
            borderRadius: 20,
            backgroundColor: '#04120c',
            border: '1px solid rgba(52, 211, 153, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            paddingInline: 40,
          }}
        >
          {Array.from({ length: BARS }).map((_, i) => {
            const phase = frame * (isActivated ? 0.34 : 0.14) + i * 0.48;
            const amp = (Math.sin(phase) * 0.5 + 0.5) * (isActivated ? 1 : 0.45);
            const height = 26 + amp * 168;

            return (
              <div
                key={i}
                style={{
                  width: 18,
                  height,
                  borderRadius: 999,
                  background: isActivated
                    ? 'linear-gradient(180deg, #6ee7b7 0%, #059669 100%)'
                    : 'rgba(110, 231, 183, 0.45)',
                }}
              />
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#9ca3af', fontSize: 24 }}>
            আউটপুট: 1080p • 30fps • বাংলা ফন্ট লকড
          </span>
          <div
            style={{
              padding: '14px 32px',
              borderRadius: 999,
              backgroundColor: '#ecfdf5',
              color: '#052e16',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            এখনই শুরু করুন
          </div>
        </div>
      </div>

      {rippleProgress > 0 && rippleProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX - 36,
            top: cursorY - 36,
            width: 72,
            height: 72,
            borderRadius: '50%',
            border: '3px solid #6ee7b7',
            opacity: 1 - rippleProgress,
            transform: `scale(${0.4 + rippleProgress * 1.8})`,
            zIndex: 9,
            pointerEvents: 'none',
          }}
        />
      )}

      <svg
        viewBox="0 0 28 32"
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          width: 44,
          height: 50,
          zIndex: 10,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.65))',
          transform: frame >= 134 && frame <= 142 ? 'scale(0.86)' : 'scale(1)',
        }}
      >
        <path
          d="M3 2L25 18L14.5 20.5L19.5 30L15 32L10 22.5L3 28V2Z"
          fill="#ffffff"
          stroke="#052e16"
          strokeWidth="2"
        />
      </svg>
    </AbsoluteFill>
  );
};
