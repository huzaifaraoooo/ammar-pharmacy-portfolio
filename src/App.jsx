import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClickSpark from './components/reactbits/ClickSpark';
import SplashCursor from './components/reactbits/SplashCursor';
import TargetCursor from './components/reactbits/TargetCursor';

gsap.registerPlugin(ScrollTrigger);
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Research from './components/Research';
import Skills from './components/Skills';
import Leadership from './components/Leadership';
import Certificates from './components/Certificates';
import Sports from './components/Sports';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const SECTION_MAP = [
  { id: 'home', nav: 'home' },
  { id: 'about', nav: 'about' },
  { id: 'education', nav: 'education' },
  { id: 'research', nav: 'research' },
  { id: 'skills', nav: 'research' },
  { id: 'experience', nav: 'experience' },
  { id: 'achievements', nav: 'achievements' },
  { id: 'sports', nav: 'achievements' },
  { id: 'contact', nav: 'contact' }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isCompactWidth, setIsCompactWidth] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 1024
  );
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setIsFinePointer(Boolean(mq?.matches));
    const syncWidth = () => setIsCompactWidth(window.innerWidth <= 1024);

    syncPointer();
    syncWidth();
    mq?.addEventListener?.('change', syncPointer);
    window.addEventListener('resize', syncWidth, { passive: true });
    return () => {
      mq?.removeEventListener?.('change', syncPointer);
      window.removeEventListener('resize', syncWidth);
    };
  }, []);

  const isMobileOrTablet = !isFinePointer || isCompactWidth;

  useEffect(() => {
    const updateActive = () => {
      const offset = window.scrollY + 140;
      let current = 'home';

      for (const item of SECTION_MAP) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.nav;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {!prefersReducedMotion ? (
        <SplashCursor
          colors={['#FF6B1A', '#FF9233', '#E84A0C', '#FFB366']}
          rainbow={false}
          colorSpeed={0.85}
          intensity={isMobileOrTablet ? 0.5 : 0.72}
          size={isMobileOrTablet ? 0.68 : 0.85}
          force={isMobileOrTablet ? 0.78 : 0.95}
          swirl={2.8}
          trail={isMobileOrTablet ? 0.68 : 0.9}
          shading={isMobileOrTablet ? 0 : 1}
          glow={isMobileOrTablet ? 0.22 : 0.42}
          quality={isMobileOrTablet ? 'mobile' : 'medium'}
          clickSplash={true}
          intro={!isMobileOrTablet}
          theme="dark"
          zIndex={25}
          style={isMobileOrTablet ? { opacity: 0.68 } : undefined}
        />
      ) : null}

      {!prefersReducedMotion && isFinePointer ? (
        <TargetCursor
          targetSelector=".btn, .navbar__link, .navbar__cta, .cert-card, .contact-quick-btn, .scroll-top__btn"
          cursorColor="#FF6B1A"
          cursorColorOnTarget="#FFB366"
          spinDuration={2.8}
          hoverDuration={0.22}
          parallaxOn={true}
          hideDefaultCursor={false}
          size={30}
          cornerSize={9}
          thickness={2}
          padding={6}
          matchRadius={true}
          dotSize={4}
          blendMode="normal"
          showLabel={false}
          clickEffect={true}
        />
      ) : null}

      <ClickSpark
        sparkColor={['#FF6B1A', '#FFA347']}
        sparkSize={9}
        sparkRadius={20}
        sparkCount={6}
        sparkWidth={1.6}
        duration={380}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <About />
          <Education />
          <Research />
          <Skills />
          <Leadership />
          <Certificates />
          <Sports />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </ClickSpark>
    </MotionConfig>
  );
}
