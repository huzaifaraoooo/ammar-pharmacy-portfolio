import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const toSeconds = value => (typeof value === 'number' && value > 10 ? value / 1000 : value);
const clamp01 = value => Math.min(Math.max(value, 0), 1);

const FadeContent = ({
  children,
  blur = false,
  duration = 0.75,
  ease = 'power2.out',
  delay = 0,
  threshold = 0.12,
  initialOpacity = 0,
  stagger = 0,
  trigger = 'scroll',
  once = true,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const ctx = gsap.context(() => {
      const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
      gsap.set(el, { visibility: 'visible' });

      if (reduce) return;

      const seconds = Math.max(toSeconds(duration) || 0, 0.01);
      const blurAmount = blur === true ? 6 : Math.max(Number(blur) || 0, 0);
      const startOpacity = clamp01(Number(initialOpacity) || 0);

      const fromVars = { autoAlpha: startOpacity };
      const toVars = {
        autoAlpha: 1,
        duration: seconds,
        ease,
        clearProps: 'filter,transform'
      };
      if (blurAmount > 0) {
        fromVars.filter = `blur(${blurAmount}px)`;
        toVars.filter = 'blur(0px)';
      }
      if (stagger > 0) {
        toVars.stagger = toSeconds(stagger);
      }

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(targets, fromVars, toVars, Math.max(toSeconds(delay) || 0, 0));

      if (trigger === 'mount') {
        tl.play();
        return;
      }

      const playIfVisible = () => {
        const rect = el.getBoundingClientRect();
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (rect.top <= window.innerHeight * (1 - threshold * 0.4) || atBottom) {
          tl.play();
        }
      };

      ScrollTrigger.create({
        trigger: el,
        start: `top ${(1 - Math.min(threshold, 0.08)) * 100}%`,
        once,
        onEnter: () => tl.play(),
        onEnterBack: () => tl.play(),
        onRefresh: playIfVisible
      });

      playIfVisible();
    }, el);

    return () => ctx.revert();
  }, [blur, duration, ease, delay, threshold, initialOpacity, stagger, trigger, once]);

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden', ...style }} {...props}>
      {children}
    </div>
  );
};

export default FadeContent;
