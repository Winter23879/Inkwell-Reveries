import React, { useEffect, useRef, useState } from 'react';

export function InkDropMascot({ hideEyes = false, size = 64 }) {
  const svgRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, tilt: 0 });

  useEffect(() => {
    if (hideEyes) {
      setOffset({ x: 0, y: 0, tilt: 0 });
      return undefined;
    }
    const onMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(3.6, Math.hypot(dx, dy) / 42);
      const tilt = Math.max(-9, Math.min(9, dx / 28));
      setOffset({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        tilt,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [hideEyes]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 80 88"
      aria-hidden="true"
      className="shrink-0 select-none transition-transform duration-150 ease-out"
      style={{
        transform: `translate(${offset.x * 0.7}px, ${offset.y * 0.45}px) rotate(${offset.tilt}deg)`,
      }}
    >
      <defs>
        <radialGradient id="inkdrop-body" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#3c3730" />
          <stop offset="55%" stopColor="#1b1916" />
          <stop offset="100%" stopColor="#0d0c0a" />
        </radialGradient>
      </defs>

      {/* Teardrop / Ink-drop silhouette */}
      <path
        d="M40 5 C40 5, 68 37, 68 56 C68 72, 55.5 83, 40 83 C24.5 83, 12 72, 12 56 C12 37, 40 5, 40 5 Z"
        fill="url(#inkdrop-body)"
        stroke="#c6a465"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />

      {/* Glossy gold-tinted rim glint */}
      <path
        d="M25 36 C21 43, 19 50, 20 57"
        fill="none"
        stroke="#f5efe3"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <circle cx="21.5" cy="62" r="1.4" fill="#c6a465" fillOpacity="0.7" />

      {/* Subtle brows */}
      <path d="M25 41 L34 40" stroke="#f5efe3" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
      <path d="M46 40 L55 41" stroke="#f5efe3" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />

      {hideEyes ? (
        <>
          {/* Closed eyes when typing password */}
          <path d="M25 51 Q30 55 35 51" fill="none" stroke="#f5efe3" strokeWidth="2" strokeLinecap="round" />
          <path d="M45 51 Q50 55 55 51" fill="none" stroke="#f5efe3" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Eye whites */}
          <ellipse cx="30" cy="51" rx="6" ry="6.8" fill="#fbf7ee" />
          <ellipse cx="50" cy="51" rx="6" ry="6.8" fill="#fbf7ee" />
          {/* Tracking pupils */}
          <circle cx={30 + offset.x} cy={51 + offset.y} r="3.1" fill="#14120f" />
          <circle cx={50 + offset.x} cy={51 + offset.y} r="3.1" fill="#14120f" />
          {/* Catchlights */}
          <circle cx={28.8 + offset.x} cy={49.6 + offset.y} r="1.1" fill="#fbf7ee" />
          <circle cx={48.8 + offset.x} cy={49.6 + offset.y} r="1.1" fill="#fbf7ee" />
        </>
      )}

      {/* Gentle smile */}
      <path
        d="M35 63 Q40 66.5 45 63"
        fill="none"
        stroke="#c6a465"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
