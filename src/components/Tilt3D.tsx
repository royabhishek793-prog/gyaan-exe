import React, { useEffect, useRef } from 'react';

interface Tilt3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glareColor?: string;
  disabled?: boolean;
}

/**
 * Zero-re-render, damped rAF 3D perspective tilt wrapper.
 * Mutates GPU-composited transform & glare variables directly on DOM refs
 * and automatically halts the animation loop when settled.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 4,
  scale = 1.008,
  glareColor = 'rgba(233, 233, 0, 0.11)',
  disabled = false,
}: Tilt3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    targetScale: 1,
    targetGlareOpacity: 0,
    curX: 0,
    curY: 0,
    curScale: 1,
    curGlareOpacity: 0,
    glareX: 50,
    glareY: 50,
    rafId: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.rafId) cancelAnimationFrame(s.rafId);
    };
  }, []);

  const canAnimate = () => {
    if (disabled || typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia?.('(pointer: coarse)').matches) return false;
    return true;
  };

  const ensureLoop = () => {
    const s = stateRef.current;
    if (s.rafId) return;
    s.lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;
      const lerp = 1 - Math.exp(-14 * dt);

      s.curX += (s.targetX - s.curX) * lerp;
      s.curY += (s.targetY - s.curY) * lerp;
      s.curScale += (s.targetScale - s.curScale) * lerp;
      s.curGlareOpacity += (s.targetGlareOpacity - s.curGlareOpacity) * lerp;

      const el = containerRef.current;
      if (el) {
        el.style.transform = `perspective(1100px) rotateX(${s.curX.toFixed(3)}deg) rotateY(${s.curY.toFixed(3)}deg) scale3d(${s.curScale.toFixed(4)}, ${s.curScale.toFixed(4)}, 1)`;
      }

      const glare = glareRef.current;
      if (glare) {
        glare.style.opacity = s.curGlareOpacity.toFixed(3);
        if (s.curGlareOpacity > 0.01) {
          glare.style.background = `radial-gradient(circle at ${s.glareX.toFixed(1)}% ${s.glareY.toFixed(1)}%, ${glareColor} 0%, transparent 62%)`;
        }
      }

      const settled =
        Math.abs(s.targetX - s.curX) < 0.01 &&
        Math.abs(s.targetY - s.curY) < 0.01 &&
        Math.abs(s.targetScale - s.curScale) < 0.0002 &&
        Math.abs(s.targetGlareOpacity - s.curGlareOpacity) < 0.005;

      if (settled && s.targetScale === 1) {
        if (el) {
          el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        }
        s.rafId = 0;
        return;
      }

      s.rafId = requestAnimationFrame(tick);
    };

    s.rafId = requestAnimationFrame(tick);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canAnimate() || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const s = stateRef.current;
    s.targetY = (px - 0.5) * 2 * maxTilt;
    s.targetX = (0.5 - py) * 2 * maxTilt;
    s.targetScale = scale;
    s.targetGlareOpacity = 1;
    s.glareX = px * 100;
    s.glareY = py * 100;
    ensureLoop();
  };

  const handleMouseLeave = () => {
    const s = stateRef.current;
    s.targetX = 0;
    s.targetY = 0;
    s.targetScale = 1;
    s.targetGlareOpacity = 0;
    ensureLoop();
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative preserve-3d ${className}`}
      style={{
        transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        willChange: 'transform',
      }}
    >
      {children}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
