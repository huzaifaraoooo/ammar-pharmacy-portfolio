import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const AnimatedContent = ({
  children,
  distance = 28,
  direction = 'vertical',
  reverse = false,
  duration = 0.72,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  threshold = 0.12,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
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
      const horizontal = direction === 'horizontal';
      const axis = horizontal ? 'x' : 'y';
      const sign = reverse ? -1 : 1;

      gsap.set(el, { visibility: 'visible' });

      if (reduce) return;

      const from = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1
      };
      const to = {
        [axis]: 0,
        scale: 1,
        opacity: 1,
        duration,
        ease,
        clearProps: 'filter,transform'
      };

      if (blur > 0) {
        from.filter = `blur(${blur}px)`;
        to.filter = 'blur(0px)';
      }
      if (stagger > 0) {
        to.stagger = { each: stagger, from: staggerFrom };
      }

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(targets, from, to, Math.max(delay, 0));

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
  }, [distance, direction, reverse, duration, ease, initialOpacity, animateOpacity, scale, blur, threshold, delay, stagger, staggerFrom, trigger, once]);

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden', ...style }} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
