import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const EASINGS = {
  linear: t => t,
  'ease-in': t => t * t,
  'ease-out': t => 1 - Math.pow(1 - t, 3),
  'ease-in-out': t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
};

const MAX_BURSTS = 16;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const toColors = value => {
  const list = (Array.isArray(value) ? value : [value]).filter(Boolean);
  return list.length ? list : ['#2878B5'];
};

const ClickSpark = forwardRef(
  (
    {
      sparkColor = ['#2878B5', '#24A47A'],
      sparkSize = 9,
      sparkRadius = 20,
      sparkCount = 6,
      sparkWidth = 1.6,
      duration = 420,
      easing = 'ease-out',
      extraScale = 1,
      randomness = 0.15,
      disabled = false,
      className = '',
      style,
      children
    },
    ref
  ) => {
    const rootRef = useRef(null);
    const layerRef = useRef(null);
    const engineRef = useRef(null);

    const settings = {
      colors: toColors(sparkColor),
      size: Math.max(0, sparkSize),
      radius: Math.max(0, sparkRadius) * Math.max(0, extraScale),
      count: clamp(Math.round(sparkCount), 1, 24),
      width: Math.max(0.5, sparkWidth),
      duration: Math.max(60, duration),
      ease: EASINGS[easing] ?? EASINGS['ease-out'],
      randomness: clamp(randomness, 0, 1),
      disabled
    };
    const settingsRef = useRef(settings);
    settingsRef.current = settings;

    useEffect(() => {
      const root = rootRef.current;
      const layer = layerRef.current;
      if (!root || !layer) return undefined;

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      if (reduced) return undefined;

      const bursts = [];
      let raf = 0;

      const remove = burst => {
        burst.canvas.remove();
        const index = bursts.indexOf(burst);
        if (index >= 0) bursts.splice(index, 1);
      };

      const frame = now => {
        raf = 0;
        for (const burst of [...bursts]) {
          const elapsed = now - burst.start;
          const ctx = burst.ctx;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, burst.canvas.width, burst.canvas.height);
          ctx.setTransform(burst.ratio, 0, 0, burst.ratio, -burst.left * burst.ratio, -burst.top * burst.ratio);
          let alive = false;
          for (const spark of burst.sparks) {
            const s = burst.settings;
            const life = s.duration * spark.life;
            const p = elapsed / life;
            if (p >= 1) continue;
            alive = true;
            const e = s.ease(clamp(p, 0, 1));
            const distance = s.radius * spark.reach * e;
            const fade = 1 - smoothstep(0.55, 1, p);
            if (fade <= 0) continue;
            const length = s.size * spark.scale * Math.pow(1 - p, 1.6);
            const x1 = burst.x + Math.cos(spark.angle) * distance;
            const y1 = burst.y + Math.sin(spark.angle) * distance;
            const x2 = burst.x + Math.cos(spark.angle) * (distance + Math.max(0.01, length));
            const y2 = burst.y + Math.sin(spark.angle) * (distance + Math.max(0.01, length));
            ctx.strokeStyle = spark.color;
            ctx.lineCap = 'round';
            ctx.globalAlpha = fade * 0.75;
            ctx.lineWidth = s.width * spark.scale;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          if (!alive) remove(burst);
        }
        if (bursts.length) raf = requestAnimationFrame(frame);
      };

      const spawn = (clientX, clientY) => {
        const s = settingsRef.current;
        if (s.disabled) return;
        const rect = root.getBoundingClientRect();
        const offset = Math.floor(Math.random() * s.colors.length);
        const step = (Math.PI * 2) / s.count;
        const sparks = Array.from({ length: s.count }, (_, i) => {
          const jitter = (Math.random() - 0.5) * s.randomness;
          return {
            angle: step * i + jitter * step * 0.8,
            reach: 1 + (Math.random() - 0.5) * 0.5 * s.randomness,
            scale: 1 + (Math.random() - 0.5) * 0.5 * s.randomness,
            life: 1 + (Math.random() - 0.5) * 0.35 * s.randomness,
            color: s.colors[(i + offset) % s.colors.length]
          };
        });
        const reach = s.radius * 1.35 + s.size * 1.4 + 8;
        const box = {
          left: Math.max(clientX - reach, 0),
          top: Math.max(clientY - reach, 0),
          right: Math.min(clientX + reach, window.innerWidth),
          bottom: Math.min(clientY + reach, window.innerHeight)
        };
        if (box.right - box.left < 1 || box.bottom - box.top < 1) return;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil((box.right - box.left) * ratio);
        canvas.height = Math.ceil((box.bottom - box.top) * ratio);
        Object.assign(canvas.style, {
          position: 'fixed',
          left: `${box.left}px`,
          top: `${box.top}px`,
          width: `${box.right - box.left}px`,
          height: `${box.bottom - box.top}px`,
          display: 'block',
          pointerEvents: 'none',
          zIndex: 999
        });
        canvas.setAttribute('aria-hidden', 'true');
        layer.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          canvas.remove();
          return;
        }
        bursts.push({
          x: clientX,
          y: clientY,
          start: performance.now(),
          sparks,
          settings: { ...s },
          canvas,
          ctx,
          ratio,
          left: box.left,
          top: box.top
        });
        while (bursts.length > MAX_BURSTS) remove(bursts[0]);
        if (!raf) raf = requestAnimationFrame(frame);
      };

      const onPointerDown = event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const interactive = event.target instanceof Element ? event.target.closest('a, button, [role="button"]') : null;
        if (!interactive) return;
        spawn(event.clientX, event.clientY);
      };

      root.addEventListener('pointerdown', onPointerDown);
      engineRef.current = { spark: spawn };

      return () => {
        cancelAnimationFrame(raf);
        root.removeEventListener('pointerdown', onPointerDown);
        for (const burst of [...bursts]) remove(burst);
        engineRef.current = null;
      };
    }, []);

    useImperativeHandle(ref, () => ({ spark: (x, y) => engineRef.current?.spark(x, y) }), []);

    return (
      <div ref={rootRef} className={className} style={{ position: 'relative', ...style }}>
        {children}
        <span ref={layerRef} aria-hidden="true" style={{ pointerEvents: 'none' }} />
      </div>
    );
  }
);

ClickSpark.displayName = 'ClickSpark';

export default ClickSpark;
