import { GraduationCap, HeartHandshake, Languages, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import SpotlightCard from './reactbits/SpotlightCard';
import TechHeading from './TechText/TechHeading';

const PILLAR_ICONS = {
  ShieldCheck,
  HeartHandshake,
  Stethoscope
};

export default function About() {
  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              {aboutData.eyebrow}
            </div>
            <TechHeading
              as="h2"
              id="about-heading"
              text={aboutData.heading}
              fontSize={44}
              compactFontSize={36}
              align="left"
              className="section-title"
            />
          </div>
        </FadeContent>

        <div className="about__layout">
          <FadeContent duration={0.75} delay={0.08}>
            <div className="about__prose">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </FadeContent>

          <AnimatedContent distance={22} duration={0.75} delay={0.14}>
            <aside className="about__side-card" aria-label="Academic profile summary and languages">
              <div>
                <div className="about__side-title">Profile Snapshot</div>
                <ul className="about__meta-list">
                  <li className="about__meta-item">
                    <span className="about__meta-icon" aria-hidden="true">
                      <GraduationCap size={16} />
                    </span>
                    <div>
                      <strong>Doctor of Pharmacy (Pharm-D)</strong>
                      <div style={{ color: 'var(--color-muted)', fontSize: '0.84rem' }}>
                        BMDC · Affiliated with The Islamia University of Bahawalpur (Result/degree awaited)
                      </div>
                    </div>
                  </li>
                  <li className="about__meta-item">
                    <span className="about__meta-icon" aria-hidden="true">
                      <MapPin size={16} />
                    </span>
                    <div>
                      <strong>Location</strong>
                      <div style={{ color: 'var(--color-muted)', fontSize: '0.84rem' }}>
                        {personalInfo.location}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="about__languages">
                <div className="about__side-title" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Languages size={14} aria-hidden="true" />
                  Languages
                </div>
                <div className="language-chips">
                  {aboutData.languages.map(lang => (
                    <div key={lang.name} className="language-chip">
                      <div className="language-chip__name">{lang.name}</div>
                      <div className="language-chip__level">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </AnimatedContent>
        </div>

        <AnimatedContent
          className="pillars-grid"
          distance={26}
          duration={0.72}
          stagger={0.11}
        >
          {aboutData.pillars.map(pillar => {
            const Icon = PILLAR_ICONS[pillar.icon] || ShieldCheck;
            const theme = pillar.accent === 'emerald' ? 'emerald' : 'medical';
            return (
              <SpotlightCard key={pillar.id} theme={theme} className="pillar-card">
                <span className={`pillar-card__icon pillar-card__icon--${pillar.accent}`} aria-hidden="true">
                  <Icon size={23} />
                </span>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__desc">{pillar.description}</p>
              </SpotlightCard>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
