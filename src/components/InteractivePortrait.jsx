import { useEffect, useRef, useState } from 'react';
import normalPortrait from '../assets/portrait/ammar-normal.jpeg';
import labcoatPortrait from '../assets/portrait/ammar-labcoat.png';

const FEATHER_PX = 40;

function getResponsiveRadius() {
  if (typeof window === 'undefined') return 135;
  const width = window.innerWidth;
  if (width <= 640) return 130;
  if (width < 1024) return 140;
  return 135;
}

export default function InteractivePortrait({
  alt = 'Hafiz Ammar Akbar portrait',
  className = ''
}) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const [imagesReady, setImagesReady] = useState(false);

  const stateRef = useRef({
    active: false,
    activePointerId: null,
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    currentRadius: 0,
    maxRadius: getResponsiveRadius(),
    raf: 0,
    lastTime: 0,
    reducedMotion: false
  });

  // Preload both portraits to eliminate flicker on first reveal
  useEffect(() => {
    let cancelled = false;

    const preload = src =>
      new Promise(resolve => {
        const img = new Image();
        img.src = src;
        if (img.complete && img.naturalWidth > 0) {
          resolve();
          return;
        }
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };
        img.onerror = resolve;
      });

    Promise.all([preload(normalPortrait), preload(labcoatPortrait)]).then(() => {
      if (!cancelled) setImagesReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Track responsive circle radius and prefers-reduced-motion
  useEffect(() => {
    const state = stateRef.current;
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      state.reducedMotion = Boolean(motionQuery?.matches);
    };
    const syncRadius = () => {
      state.maxRadius = getResponsiveRadius();
    };

    syncMotion();
    syncRadius();

    window.addEventListener('resize', syncRadius, { passive: true });
    motionQuery?.addEventListener?.('change', syncMotion);

    return () => {
      window.removeEventListener('resize', syncRadius);
      motionQuery?.removeEventListener?.('change', syncMotion);
      if (state.raf) {
        cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
    };
  }, []);

  const applyMask = (x, y, radius) => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (radius <= 0.5) {
      overlay.style.opacity = '0';
      overlay.style.webkitMaskImage = 'none';
      overlay.style.maskImage = 'none';
      return;
    }

    const feather = Math.min(FEATHER_PX, radius * 0.65);
    const inner = Math.max(0, radius - feather);
    const mid = inner + feather * 0.5;
    const mask = `radial-gradient(circle ${radius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(0, 0, 0, 1) 0px, rgba(0, 0, 0, 1) ${inner.toFixed(1)}px, rgba(0, 0, 0, 0.52) ${mid.toFixed(1)}px, rgba(0, 0, 0, 0) ${radius.toFixed(1)}px)`;

    overlay.style.opacity = '1';
    overlay.style.webkitMaskImage = mask;
    overlay.style.maskImage = mask;
  };

  const wakeLoop = () => {
    const state = stateRef.current;
    if (state.raf) return;
    state.lastTime = performance.now();

    const tick = now => {
      state.raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - state.lastTime) / 1000));
      state.lastTime = now;

      const targetRadius = state.active ? state.maxRadius : 0;

      if (state.reducedMotion) {
        state.currentX = state.targetX;
        state.currentY = state.targetY;
        state.currentRadius = targetRadius;
      } else {
        const posEase = 1 - Math.exp(-dt / 0.028);
        const radiusEase = 1 - Math.exp(-dt / (state.active ? 0.075 : 0.07));
        state.currentX += (state.targetX - state.currentX) * posEase;
        state.currentY += (state.targetY - state.currentY) * posEase;
        state.currentRadius += (targetRadius - state.currentRadius) * radiusEase;
      }

      if (!state.active && state.currentRadius < 0.75) {
        state.currentRadius = 0;
      }

      applyMask(state.currentX, state.currentY, state.currentRadius);

      const posSettled =
        Math.abs(state.targetX - state.currentX) < 0.2 &&
        Math.abs(state.targetY - state.currentY) < 0.2;
      const radiusSettled = Math.abs(targetRadius - state.currentRadius) < 0.25;

      if (!posSettled || !radiusSettled) {
        state.raf = requestAnimationFrame(tick);
      }
    };

    state.raf = requestAnimationFrame(tick);
  };

  const updatePoint = (clientX, clientY, snapIfClosed = false) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = Math.min(rect.width, Math.max(0, clientX - rect.left));
    const y = Math.min(rect.height, Math.max(0, clientY - rect.top));

    const state = stateRef.current;
    state.targetX = x;
    state.targetY = y;
    if (snapIfClosed && state.currentRadius < 1) {
      state.currentX = x;
      state.currentY = y;
    }
    state.active = true;
    wakeLoop();
  };

  const deactivate = () => {
    const state = stateRef.current;
    state.active = false;
    state.activePointerId = null;
    wakeLoop();
  };

  const handlePointerEnter = event => {
    if (event.pointerType === 'touch') return;
    updatePoint(event.clientX, event.clientY, true);
  };

  const handlePointerDown = event => {
    const state = stateRef.current;
    state.activePointerId = event.pointerId;
    if (event.pointerType !== 'mouse') {
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    updatePoint(event.clientX, event.clientY, true);
  };

  const handlePointerMove = event => {
    const state = stateRef.current;
    if (event.pointerType === 'touch' && state.activePointerId !== event.pointerId) return;
    updatePoint(event.clientX, event.clientY, false);
  };

  const handlePointerUp = event => {
    const state = stateRef.current;
    if (event.pointerType === 'mouse') return;
    if (state.activePointerId === event.pointerId) {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      deactivate();
    }
  };

  const handlePointerLeave = event => {
    if (event.pointerType === 'touch') return;
    deactivate();
  };

  const handlePointerCancel = event => {
    const state = stateRef.current;
    if (state.activePointerId === event.pointerId || event.pointerType !== 'touch') {
      deactivate();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`interactive-portrait${className ? ` ${className}` : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
    >
      <div className="interactive-portrait__layer interactive-portrait__layer--base">
        <img
          src={normalPortrait}
          alt={alt}
          className="interactive-portrait__img interactive-portrait__img--base"
          draggable={false}
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div
        ref={overlayRef}
        className="interactive-portrait__layer interactive-portrait__layer--overlay"
        style={{ opacity: 0, visibility: imagesReady ? 'visible' : 'hidden' }}
        aria-hidden="true"
      >
        <img
          src={labcoatPortrait}
          alt=""
          className="interactive-portrait__img interactive-portrait__img--overlay"
          draggable={false}
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
