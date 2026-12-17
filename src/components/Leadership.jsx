import { Presentation, Trophy, Users } from 'lucide-react';
import { leadershipData } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import SpotlightCard from './reactbits/SpotlightCard';

const LEADERSHIP_ICONS = {
  Users,
  Trophy,
  Presentation
};

export default function Leadership() {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              LEADERSHIP &amp; EXPERIENCE
            </div>
            <h2 id="experience-heading" className="section-title">
              Leadership &amp; Organizational Experience
            </h2>
            <p className="section-lead">
              Campus leadership roles and seminar organization experience built through coordination, teamwork, and student community engagement.
            </p>
          </div>
        </FadeContent>

        <AnimatedContent
          className="leadership-grid"
          distance={26}
          duration={0.72}
          stagger={0.1}
        >
          {leadershipData.map(item => {
            const Icon = LEADERSHIP_ICONS[item.icon] || Users;
            return (
              <SpotlightCard key={item.id} theme="medical" className="leadership-card">
                <div className="leadership-card__top">
                  <span className="leadership-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="leadership-card__time">{item.timeframe}</span>
                </div>
                <span className="leadership-card__cat">{item.category}</span>
                <h3 className="leadership-card__role">{item.role}</h3>
                <p className="leadership-card__desc">{item.description}</p>
              </SpotlightCard>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
