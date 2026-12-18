import { useEffect, useState } from 'react';
import {
  Activity,
  Atom,
  Award,
  BookOpenCheck,
  CalendarCheck,
  FlaskConical,
  GitCompareArrows,
  Layers,
  MessageSquareHeart,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Users
} from 'lucide-react';
import { pharmaceuticalKnowledge, professionalStrengths } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import SpotlightCard from './reactbits/SpotlightCard';
import CrystalizedBall from './reactbits/CrystalizedBall';
import TechHeading from './TechText/TechHeading';

const KNOWLEDGE_ICONS = {
  Activity,
  Pill,
  FlaskConical,
  Layers,
  Stethoscope,
  Atom,
  ShieldAlert,
  GitCompareArrows
};

const STRENGTH_ICONS = {
  MessageSquareHeart,
  Users,
  Award,
  CalendarCheck,
  ShieldCheck,
  BookOpenCheck
};

export default function Skills() {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth <= 1024 || !window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches)
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const sync = () => setIsMobileOrTablet(window.innerWidth <= 1024 || !mq?.matches);
    sync();
    window.addEventListener('resize', sync, { passive: true });
    mq?.addEventListener?.('change', sync);
    return () => {
      window.removeEventListener('resize', sync);
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="skills-header">
            <div className="section-header skills-header__copy">
              <div className="section-eyebrow">
                <span className="section-eyebrow__dot" aria-hidden="true" />
                CORE COMPETENCIES
              </div>
              <TechHeading
                as="h2"
                id="skills-heading"
                text="Core Pharmaceutical Knowledge"
                fontSize={44}
                compactFontSize={36}
                align="left"
                className="section-title"
              />
              <p className="section-lead">
                Academic foundations across pharmaceutical sciences, therapeutics, and safe medication practices developed throughout Pharm-D studies.
              </p>
            </div>

            <div className="skills-header__orb" aria-hidden="true">
              <CrystalizedBall
                preset="ember"
                color="#FF7A1A"
                theme="dark"
                size={0.76}
                strands={isMobileOrTablet ? 4 : 6}
                crackle={0.9}
                flares={0.85}
                glow={1.08}
                sparks={0.78}
                particleCount={isMobileOrTablet ? 4500 : 14000}
                maxDpr={isMobileOrTablet ? 1.25 : 2}
                fill={0.48}
                motion="rise"
                particleShape="square"
                depth={0.68}
                sway={0.45}
                twinkle={0.68}
                haze={0.88}
                speed={1}
                dustSpeed={1.25}
                interactive={true}
                hoverStrength={isMobileOrTablet ? 1 : 0.85}
                intro={true}
              />
            </div>
          </div>
        </FadeContent>

        <AnimatedContent
          className="skills-grid"
          distance={24}
          duration={0.68}
          stagger={0.06}
        >
          {pharmaceuticalKnowledge.map(skill => {
            const Icon = KNOWLEDGE_ICONS[skill.icon] || Pill;
            return (
              <SpotlightCard key={skill.id} theme="medical" className="skill-card">
                <div className="skill-card__top">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span className="skill-card__cat">{skill.category}</span>
                </div>
                <h3 className="skill-card__title">{skill.title}</h3>
                <p className="skill-card__desc">{skill.summary}</p>
              </SpotlightCard>
            );
          })}
        </AnimatedContent>

        <FadeContent duration={0.72} delay={0.1}>
          <div className="strengths-panel">
            <div className="strengths-panel__head">
              <h3 className="strengths-panel__title">Professional Strengths</h3>
              <span className="strengths-panel__sub">
                Interpersonal and organizational qualities supporting collaborative healthcare work
              </span>
            </div>

            <div className="strengths-list" role="list">
              {professionalStrengths.map(item => {
                const Icon = STRENGTH_ICONS[item.icon] || ShieldCheck;
                return (
                  <div key={item.id} className="strength-pill" role="listitem">
                    <Icon size={17} className="strength-pill__icon" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
