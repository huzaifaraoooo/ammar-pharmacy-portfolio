import { ClipboardList, Compass, FileSpreadsheet, FlaskConical, LineChart } from 'lucide-react';
import { researchData } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import TechHeading from './TechText/TechHeading';
import { ResearchMolecularBackdrop } from './MedicalIllustrations';

const RESEARCH_ICONS = {
  Compass,
  ClipboardList,
  LineChart,
  FileSpreadsheet
};

export default function Research() {
  return (
    <section id="research" className="section section--alt" aria-labelledby="research-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              {researchData.eyebrow}
            </div>
            <TechHeading
              as="h2"
              id="research-heading"
              text={researchData.sectionTitle}
              fontSize={44}
              compactFontSize={36}
              align="left"
              className="section-title"
            />
          </div>
        </FadeContent>

        <AnimatedContent distance={24} duration={0.78}>
          <article className="research-feature">
            <ResearchMolecularBackdrop className="research-feature__pattern" />

            <div className="research-feature__grid">
              <div>
                <div className="research-feature__badge">
                  <FlaskConical size={14} aria-hidden="true" />
                  {researchData.instrumentBadge}
                </div>
                <TechHeading
                  as="h3"
                  text={researchData.title}
                  lines={['Perceived Stress Among', 'Pharmacy Students']}
                  fontSize={34}
                  compactFontSize={28}
                  lineHeightRatio={1.32}
                  reach={105}
                  align="left"
                  className="research-feature__title"
                />
                <p className="research-feature__desc">{researchData.description}</p>
                <div className="research-feature__scope">
                  <FileSpreadsheet size={18} aria-hidden="true" style={{ color: '#FF9233', flexShrink: 0 }} />
                  <span>Academic Pharm-D research study centered on pharmacy student stress assessment</span>
                </div>
              </div>

              <AnimatedContent
                className="research-highlights"
                distance={20}
                duration={0.68}
                stagger={0.09}
              >
                {researchData.highlights.map(item => {
                  const Icon = RESEARCH_ICONS[item.icon] || Compass;
                  return (
                    <div key={item.id} className="research-pill-card">
                      <span className="research-pill-card__icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <h4 className="research-pill-card__title">{item.title}</h4>
                      <p className="research-pill-card__detail">{item.detail}</p>
                    </div>
                  );
                })}
              </AnimatedContent>
            </div>
          </article>
        </AnimatedContent>
      </div>
    </section>
  );
}
