import React, { useEffect, useRef, useState } from 'react';

export function InkDropMascot({ hideEyes = false, size = 66 }) {
  const svgRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, tilt: 0 });

  useEffect(() => {
    if (hideEyes) return undefined;
    const onMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(3.4, Math.hypot(dx, dy) / 42);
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

  const active = hideEyes ? { x: 0, y: 0, tilt: 0 } : offset;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 88 88"
      aria-hidden="true"
      className="shrink-0 select-none transition-transform duration-150 ease-out"
      style={{
        transform: `translate(${active.x * 0.7}px, ${active.y * 0.45}px) rotate(${active.tilt}deg)`,
      }}
    >
      <defs>
        <radialGradient id="bear-fur" cx="40%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#a6754f" />
          <stop offset="65%" stopColor="#7d5233" />
          <stop offset="100%" stopColor="#583721" />
        </radialGradient>
      </defs>

      {/* Outer ears */}
      <circle cx="21" cy="23" r="11" fill="url(#bear-fur)" stroke="#3f2515" strokeWidth="1.2" />
      <circle cx="67" cy="23" r="11" fill="url(#bear-fur)" stroke="#3f2515" strokeWidth="1.2" />
      {/* Inner ears */}
      <circle cx="21" cy="23.5" r="6" fill="#d8b996" />
      <circle cx="67" cy="23.5" r="6" fill="#d8b996" />

      {/* Head */}
      <ellipse cx="44" cy="48" rx="29" ry="27" fill="url(#bear-fur)" stroke="#3f2515" strokeWidth="1.3" />

      {/* Snout */}
      <ellipse cx="44" cy="57" rx="13.5" ry="10.5" fill="#f5efe3" />

      {/* Nose */}
      <ellipse cx="44" cy="53" rx="4.6" ry="3.2" fill="#1b1916" />
      <ellipse cx="42.6" cy="52" rx="1.3" ry="0.7" fill="#fbf7ee" fillOpacity="0.65" />

      {/* Smile */}
      <path d="M44 56.2 L44 59" stroke="#1b1916" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M39 60.5 Q44 64 49 60.5" fill="none" stroke="#1b1916" strokeWidth="1.5" strokeLinecap="round" />

      {/* Soft rosy cheeks */}
      <ellipse cx="25" cy="54" rx="4.2" ry="2.4" fill="#b06060" fillOpacity="0.35" />
      <ellipse cx="63" cy="54" rx="4.2" ry="2.4" fill="#b06060" fillOpacity="0.35" />

      {/* Brows */}
      <path d="M27 36 Q31.5 34 36 36" fill="none" stroke="#3f2515" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 36 Q56.5 34 61 36" fill="none" stroke="#3f2515" strokeWidth="2" strokeLinecap="round" />

      {hideEyes ? (
        <>
          <path d="M27 44 Q32 48 37 44" fill="none" stroke="#1b1916" strokeWidth="2" strokeLinecap="round" />
          <path d="M51 44 Q56 48 61 44" fill="none" stroke="#1b1916" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="32" cy="44" rx="5.4" ry="5.8" fill="#fbf7ee" />
          <ellipse cx="56" cy="44" rx="5.4" ry="5.8" fill="#fbf7ee" />
          <circle cx={32 + active.x} cy={44 + active.y} r="3" fill="#14120f" />
          <circle cx={56 + active.x} cy={44 + active.y} r="3" fill="#14120f" />
          <circle cx={30.8 + active.x} cy={42.7 + active.y} r="1.1" fill="#fbf7ee" />
          <circle cx={54.8 + active.x} cy={42.7 + active.y} r="1.1" fill="#fbf7ee" />
        </>
      )}
    </svg>
  );
}
