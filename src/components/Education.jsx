import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import SpotlightCard from './reactbits/SpotlightCard';
import TechHeading from './TechText/TechHeading';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    const progressEl = progressRef.current;
    if (!timelineEl || !progressEl) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) {
      progressEl.style.transform = 'scaleY(1)';
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineEl,
            start: 'top 76%',
            end: 'bottom 70%',
            scrub: 0.45
          }
        }
      );
    }, timelineEl);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header section-header--center">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              EDUCATION
            </div>
            <TechHeading
              as="h2"
              id="education-heading"
              text="Academic Foundation"
              fontSize={44}
              compactFontSize={36}
              align="center"
              className="section-title"
            />
            <p className="section-lead">
              A focused scientific and pharmaceutical education culminating in the Doctor of Pharmacy (Pharm-D) program.
            </p>
          </div>
        </FadeContent>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline__track" aria-hidden="true">
            <div className="timeline__progress" ref={progressRef} />
          </div>

          <div className="timeline__list">
            {educationData.map((item, index) => (
              <AnimatedContent
                key={item.id}
                className="timeline__item"
                distance={28}
                duration={0.7}
                delay={index * 0.08}
              >
                <span
                  className={`timeline__node${item.highlight ? ' timeline__node--primary' : ''}`}
                  aria-hidden="true"
                >
                  {item.highlight ? <GraduationCap size={14} /> : <span className="timeline__node-dot" />}
                </span>

                <SpotlightCard
                  theme={item.highlight ? 'emerald' : 'medical'}
                  className="education-card"
                >
                  <div className="education-card__top">
                    <span className="education-card__period">
                      <Calendar size={14} aria-hidden="true" />
                      {item.period}
                    </span>
                    {item.highlight ? (
                      <span className="education-card__status-tag">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Examinations Completed
                      </span>
                    ) : null}
                  </div>

                  <h3 className="education-card__degree">{item.degree}</h3>
                  <div className="education-card__institution">{item.institution}</div>
                  {item.affiliation ? (
                    <div className="education-card__affiliation">{item.affiliation}</div>
                  ) : null}

                  <p className="education-card__note">{item.status}</p>

                  {item.focusAreas?.length ? (
                    <div className="education-card__tags" aria-label="Key academic areas">
                      {item.focusAreas.map(area => (
                        <span key={area} className="tag-chip">
                          {area}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
