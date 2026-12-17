import { Compass, Flame, HeartPulse, Medal, Trophy, Users, Zap } from 'lucide-react';
import { personalInterests, sportsAchievements } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import SpotlightCard from './reactbits/SpotlightCard';
import TechHeading from './TechText/TechHeading';

const SPORTS_ICONS = {
  Flame,
  Medal,
  Trophy,
  Zap,
  HeartPulse,
  Users,
  Compass
};

export default function Sports() {
  return (
    <section id="sports" className="section section--alt" aria-labelledby="sports-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              BEYOND ACADEMICS
            </div>
            <TechHeading
              as="h2"
              id="sports-heading"
              text="Sports & Personal Interests"
              fontSize={44}
              compactFontSize={36}
              align="left"
              className="section-title"
            />
            <p className="section-lead">
              Athletics and team sports cultivate discipline, endurance, and collaborative spirit that carry directly into professional life.
            </p>
          </div>
        </FadeContent>

        <div className="sports-layout">
          <AnimatedContent
            className="sports-cards"
            distance={24}
            duration={0.7}
            stagger={0.1}
          >
            {sportsAchievements.map(item => {
              const Icon = SPORTS_ICONS[item.icon] || Trophy;
              return (
                <SpotlightCard key={item.id} theme="emerald" className="sport-card">
                  <span className="sport-card__icon" aria-hidden="true">
                    <Icon size={23} />
                  </span>
                  <div>
                    <div className="sport-card__head">
                      <h3 className="sport-card__title">{item.title}</h3>
                      <span className="sport-card__badge">{item.badge}</span>
                    </div>
                    <p className="sport-card__desc">{item.description}</p>
                  </div>
                </SpotlightCard>
              );
            })}
          </AnimatedContent>

          <AnimatedContent distance={24} duration={0.75} delay={0.12}>
            <div className="interests-box">
              <div>
                <h3 className="interests-box__title">Personal Interests</h3>
                <p className="interests-box__sub">
                  Active pursuits and values that support physical wellbeing and teamwork.
                </p>
              </div>

              <div className="interests-grid" role="list">
                {personalInterests.map(interest => {
                  const Icon = SPORTS_ICONS[interest.icon] || Trophy;
                  return (
                    <div key={interest.id} className="interest-item" role="listitem">
                      <Icon size={17} className="interest-item__icon" aria-hidden="true" />
                      <span>{interest.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="interests-quote">
                Consistent participation in competitive athletics and team sports reinforces resilience, clear communication, and calm focus under pressure.
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
