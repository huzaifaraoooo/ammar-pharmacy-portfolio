import { useEffect, useState } from 'react';
import TechText from './TechText';

export default function TechHeading({
  as: Tag = 'h2',
  id,
  text,
  lines,
  className = '',
  fontSize = 44,
  compactFontSize,
  align = 'left',
  color = '#FFFFFF',
  accentColor = '#FF6B1A',
  reach = 115,
  lineHeightRatio = 1.38
}) {
  const [viewMode, setViewMode] = useState(() => {
    if (typeof window === 'undefined') return { useCanvas: false, compact: false };
    const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    const wideEnough = window.innerWidth > 640;
    const compact = window.innerHeight <= 760 || window.innerWidth < 1024;
    return { useCanvas: !reduced && wideEnough, compact };
  });

  useEffect(() => {
    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const reduced = Boolean(motionMq?.matches);
      const wideEnough = window.innerWidth > 640;
      const compact = window.innerHeight <= 760 || window.innerWidth < 1024;
      setViewMode({ useCanvas: !reduced && wideEnough, compact });
    };

    sync();
    window.addEventListener('resize', sync, { passive: true });
    motionMq?.addEventListener?.('change', sync);
    return () => {
      window.removeEventListener('resize', sync);
      motionMq?.removeEventListener?.('change', sync);
    };
  }, []);

  const lineList = Array.isArray(lines) && lines.length > 0 ? lines : [text];
  const fullText = text || lineList.join(' ');
  const activeSize = viewMode.compact && compactFontSize ? compactFontSize : fontSize;
  const rowHeight = Math.round(activeSize * lineHeightRatio);

  if (!viewMode.useCanvas) {
    return (
      <Tag id={id} className={className}>
        {fullText}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={`${className} tech-heading tech-heading--${align}`.trim()}>
      <span className="visually-hidden">{fullText}</span>
      <span className="tech-heading__stack" aria-hidden="true">
        {lineList.map((lineText, idx) => (
          <span
            key={`${idx}-${lineText}`}
            className={`tech-heading__line tech-heading__line--${align}`}
            style={{ height: `${rowHeight}px` }}
          >
            <TechText
              text={lineText}
              fontFamily="Manrope, system-ui, sans-serif"
              fontWeight={800}
              fontSize={activeSize}
              letterSpacing={-0.025}
              color={color}
              accentColor={accentColor}
              align={align}
              reach={reach}
              softness={0.62}
              dashLength={4}
              dashGap={2.5}
              strokeWidth={1.35}
              lineStyle="dashed"
              reveal="area"
              specks={10}
              selection={true}
              labels={false}
              draggable={false}
              sweep={false}
              clickKick={false}
              intro="none"
              guides={false}
            />
          </span>
        ))}
      </span>
    </Tag>
  );
}
