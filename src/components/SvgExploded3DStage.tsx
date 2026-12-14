import React, { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { Move3d, RotateCcw } from 'lucide-react';

interface ExtractedSvgLayer {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  sliceSvg: string;
}

interface SvgExploded3DStageProps {
  svgMarkup: string;
  highlightedLayerIdx?: number | null;
  onHighlightLayer?: (idx: number | null) => void;
}

function extractExplodedLayers(rawSvg: string): {
  viewBox: string;
  layers: ExtractedSvgLayer[];
} {
  if (typeof DOMParser === 'undefined') {
    return { viewBox: '0 0 800 480', layers: [] };
  }
  const clean = DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } });
  const parser = new DOMParser();
  const doc = parser.parseFromString(clean, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) {
    return { viewBox: '0 0 800 480', layers: [] };
  }

  const viewBox = svgEl.getAttribute('viewBox') || '0 0 800 480';
  const serializer = new XMLSerializer();
  const groups = Array.from(svgEl.children).filter(
    (child) => child.tagName.toLowerCase() === 'g'
  );

  const layers: ExtractedSvgLayer[] = groups.map((g, index) => {
    const id = g.getAttribute('id') || `layer-${index + 1}`;
    const label =
      g.getAttribute('data-layer-name') || id.replace(/^layer-/, '').replace(/-/g, ' ');
    const visible =
      g.getAttribute('display') !== 'none' && g.getAttribute('opacity') !== '0';

    const clone = g.cloneNode(true) as SVGGElement;
    clone.removeAttribute('display');
    const serializedGroup = serializer.serializeToString(clone);
    const sliceSvg = DOMPurify.sanitize(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${serializedGroup}</svg>`,
      { USE_PROFILES: { svg: true } }
    );

    return { index, id, label, visible, sliceSvg };
  });

  return { viewBox, layers };
}

export function SvgExploded3DStage({
  svgMarkup,
  highlightedLayerIdx = null,
  onHighlightLayer,
}: SvgExploded3DStageProps) {
  const { layers } = useMemo(() => extractExplodedLayers(svgMarkup), [svgMarkup]);
  const [spread, setSpread] = useState(38);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef({
    targetX: 52,
    targetZ: -28,
    curX: 52,
    curZ: -28,
    lastX: 0,
    lastY: 0,
    rafId: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const r = rotRef.current;
    return () => {
      if (r.rafId) cancelAnimationFrame(r.rafId);
    };
  }, []);

  const ensureLoop = () => {
    const r = rotRef.current;
    if (r.rafId) return;
    r.lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - r.lastTime) / 1000);
      r.lastTime = now;
      const lerp = 1 - Math.exp(-16 * dt);

      r.curX += (r.targetX - r.curX) * lerp;
      r.curZ += (r.targetZ - r.curZ) * lerp;

      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${r.curX.toFixed(2)}deg) rotateZ(${r.curZ.toFixed(2)}deg)`;
      }

      if (Math.abs(r.targetX - r.curX) < 0.02 && Math.abs(r.targetZ - r.curZ) < 0.02) {
        if (stageRef.current) {
          stageRef.current.style.transform = `rotateX(${r.targetX.toFixed(2)}deg) rotateZ(${r.targetZ.toFixed(2)}deg)`;
        }
        r.rafId = 0;
        return;
      }
      r.rafId = requestAnimationFrame(tick);
    };

    r.rafId = requestAnimationFrame(tick);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const r = rotRef.current;
    const dx = e.clientX - r.lastX;
    const dy = e.clientY - r.lastY;
    r.lastX = e.clientX;
    r.lastY = e.clientY;
    r.targetZ = Math.max(-75, Math.min(75, r.targetZ + dx * 0.45));
    r.targetX = Math.max(12, Math.min(76, r.targetX - dy * 0.45));
    ensureLoop();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const resetCamera = () => {
    rotRef.current.targetX = 52;
    rotRef.current.targetZ = -28;
    setSpread(38);
    ensureLoop();
  };

  const centerOffset = (layers.length - 1) / 2;

  return (
    <div className="bg-[#F2ECE0] dark:bg-[#101216] select-none">
      {/* 3D Controls Bar */}
      <div className="px-4 py-2.5 bg-[#111618] text-[#FAF7F0] border-b border-[#FAF7F0]/15 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-[#00D6F0] font-semibold">
          <Move3d className="w-3.5 h-3.5" />
          <span>DRAG TO INSPECT STACK · {layers.length} VECTOR PLANES</span>
        </span>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2">
            <span className="text-[#C5CBD2]">SPREAD</span>
            <input
              type="range"
              min={8}
              max={68}
              value={spread}
              onChange={(e) => setSpread(Number(e.target.value))}
              aria-label="3D layer Z-depth spread"
              className="w-20 accent-[#E9E900] cursor-pointer"
            />
          </label>
          <button
            type="button"
            onClick={resetCamera}
            className="inline-flex items-center gap-1 px-2 py-1 border border-[#FAF7F0]/25 text-[#FAF7F0] hover:bg-[#E9E900] hover:text-[#111618] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset 3D</span>
          </button>
        </div>
      </div>

      {/* Interactive CSS 3D Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[380px] sm:h-[460px] flex items-center justify-center overflow-hidden perspective-1200 touch-pan-y"
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(17,22,24,0.35) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {layers.length === 0 ? (
          <p className="font-mono text-xs text-[#525960] dark:text-[#A1A6AF] px-6 text-center">
            No &lt;g&gt; vector groups detected in this SVG to explode in 3D.
          </p>
        ) : (
          <div
            ref={stageRef}
            className="relative w-[72%] max-w-[440px] aspect-[5/3] preserve-3d"
            style={{
              transform: 'rotateX(52deg) rotateZ(-28deg)',
              willChange: 'transform',
            }}
          >
            {layers.map((layer, idx) => {
              const zOffset = (idx - centerOffset) * spread;
              const isHighlighted = highlightedLayerIdx === idx;
              return (
                <div
                  key={`${layer.id}-${idx}`}
                  onMouseEnter={() => onHighlightLayer?.(idx)}
                  onMouseLeave={() => onHighlightLayer?.(null)}
                  className={`absolute inset-0 border-2 transition-[transform,opacity,border-color] duration-200 ease-out ${
                    isHighlighted
                      ? 'border-[#E9E900] ring-2 ring-[#111618] bg-white/45 dark:bg-[#171A20]/55'
                      : 'border-[#111618]/55 dark:border-[#00D6F0]/45 bg-white/25 dark:bg-[#171A20]/30'
                  } ${!layer.visible ? 'opacity-20 border-dashed' : ''}`}
                  style={{
                    transform: `translateZ(${zOffset + (isHighlighted ? 14 : 0)}px)`,
                    boxShadow: isHighlighted
                      ? '0 14px 28px rgba(17, 22, 24, 0.28)'
                      : '0 6px 14px rgba(17, 22, 24, 0.12)',
                  }}
                >
                  <span
                    className={`absolute -top-2.5 left-2 px-1.5 py-0.5 font-mono text-[9px] font-bold border border-[#111618] capitalize ${
                      isHighlighted
                        ? 'bg-[#E9E900] text-[#111618]'
                        : 'bg-[#FAF7F0] text-[#111618]'
                    }`}
                  >
                    {idx + 1}. {layer.label}
                    {!layer.visible ? ' (hidden)' : ''}
                  </span>

                  <div
                    className="w-full h-full [&_svg]:w-full [&_svg]:h-full pointer-events-none"
                    dangerouslySetInnerHTML={{ __html: layer.sliceSvg }}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
