import { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Pill,
  ShieldCheck,
  X
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import cvPdfUrl from '../assets/CV/Hafiz Ammar Akbar - Pharmacy CV.pdf';
import ShinyText from './reactbits/ShinyText';
import Magnet from './reactbits/Magnet';
import Aurora from './reactbits/Aurora';
import InteractivePortrait from './InteractivePortrait';
import TechHeading from './TechText/TechHeading';
import { MoleculeIllustration } from './MedicalIllustrations';

const CV_DOWNLOAD_NAME = 'Hafiz Ammar Akbar - Pharmacy CV.pdf';

const staggerItem = delay => ({
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }
  }
});

export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth <= 1024 || !window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches)
  );
  const cvDialogRef = useRef(null);
  const cvTitleId = useId();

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

  useEffect(() => {
    const dialog = cvDialogRef.current;
    if (!dialog) return undefined;

    if (cvOpen && !dialog.open) {
      dialog.showModal();
    } else if (!cvOpen && dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [cvOpen]);

  useEffect(() => {
    const dialog = cvDialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      setCvOpen(false);
    };
    dialog.addEventListener('close', handleClose);

    let cleanupFallback = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = event => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = event => {
        pressedOutside = outside(event);
      };
      const onPointerUp = event => {
        if (pressedOutside && outside(event)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, []);

  const closeCvModal = () => {
    const dialog = cvDialogRef.current;
    if (dialog?.open) dialog.close();
    else setCvOpen(false);
  };

  const scrollTo = id => event => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true">
        <Aurora
          colorStops={['#5E1604', '#D9480F', '#FF7A1A']}
          amplitude={1.15}
          blend={0.55}
          height={0.48}
          scale={1.05}
          glow={0.55}
          brightness={0.72}
          layers={isMobileOrTablet ? 1 : 2}
          speed={0.85}
          opacity={0.62}
          dpr={isMobileOrTablet ? 0.75 : undefined}
          mouseInteraction={!isMobileOrTablet}
          intro={false}
          className="hero__aurora"
        />
        <div className="hero__grid-pattern" />
        <div className="hero__ambient-orb hero__ambient-orb--blue" />
        <div className="hero__ambient-orb hero__ambient-orb--emerald" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <motion.div className="hero__eyebrow-wrap" {...staggerItem(0.04)}>
            <span className="section-eyebrow__dot" aria-hidden="true" />
            <ShinyText
              text={personalInfo.eyebrow}
              color="#FF8C42"
              shineColor="#FFF2E6"
              speed={3.4}
              delay={2.6}
              className="hero__eyebrow-text"
            />
          </motion.div>

          <motion.div {...staggerItem(0.1)}>
            <TechHeading
              as="h1"
              text={personalInfo.heroHeading}
              lines={["Hi, I'm Hafiz", 'Ammar Akbar.']}
              fontSize={54}
              compactFontSize={44}
              lineHeightRatio={1.26}
              reach={125}
              align="left"
              className="hero__heading"
            />
          </motion.div>

          <motion.p className="hero__supporting" {...staggerItem(0.2)}>
            {personalInfo.heroSupporting}
          </motion.p>

          <motion.p className="hero__description" {...staggerItem(0.28)}>
            {personalInfo.heroDescription}
          </motion.p>

          <motion.div className="hero__status-pill" {...staggerItem(0.34)}>
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{personalInfo.statusIndicator}</span>
          </motion.div>

          <motion.div className="hero__actions" {...staggerItem(0.4)}>
            <Magnet padding={36} magnetStrength={5} maxOffset={6}>
              <a href="#about" className="btn btn--primary" onClick={scrollTo('about')}>
                Explore My Journey
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </Magnet>
            <Magnet padding={36} magnetStrength={5} maxOffset={6}>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setCvOpen(true)}
                aria-label="View or download Hafiz Ammar Akbar's CV"
              >
                <FileText size={16} aria-hidden="true" />
                View CV
              </button>
            </Magnet>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            <div className="portrait-stage__top">
              <span className="portrait-frame__badge">
                <GraduationCap size={13} aria-hidden="true" />
                Pharm-D (2021–2026)
              </span>
              <span className="portrait-frame__badge">BMDC · IUB</span>
            </div>

            <div className="portrait-stage__frame-wrap">
              <div className="portrait-frame">
                <div className="portrait-frame__inner portrait-frame__inner--photo">
                  <InteractivePortrait
                    alt={`${personalInfo.fullName} — Pharm-D Graduate portrait`}
                  />
                </div>
              </div>

              <div className="hero-float hero-float--molecule float-slow" aria-hidden="true">
                <MoleculeIllustration size={40} />
              </div>

              <div className="portrait-stage__floats" aria-hidden="true">
                <div className="hero-float hero-float--rx float-medium">
                  <span className="hero-float__icon">
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <div className="hero-float__title">Medication Safety</div>
                    <div className="hero-float__meta">Responsible Care</div>
                  </div>
                </div>

                <div className="hero-float hero-float--capsule float-delayed">
                  <span className="hero-float__icon hero-float__icon--blue">
                    <Pill size={17} />
                  </span>
                  <div>
                    <div className="hero-float__title">Clinical Focus</div>
                    <div className="hero-float__meta">Patient Education</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="portrait-frame__caption">
              <div className="portrait-frame__name">{personalInfo.fullName}</div>
              <div className="portrait-frame__sub">Aspiring Pharmacist · Healthcare Enthusiast</div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="hero__scroll-indicator"
        onClick={scrollTo('about')}
        aria-label="Scroll down to About section"
      >
        <span className="hero__scroll-mouse" aria-hidden="true">
          <span className="hero__scroll-wheel" />
        </span>
        <span>Scroll</span>
        <ArrowDown size={13} aria-hidden="true" />
      </a>

      <dialog
        ref={cvDialogRef}
        className="cert-dialog cv-dialog"
        closedby="any"
        aria-labelledby={cvTitleId}
      >
        {cvOpen ? (
          <>
            <div className="cert-dialog__header">
              <div>
                <h1 id={cvTitleId} className="cert-dialog__title">
                  {personalInfo.fullName} — CV
                </h1>
                <div className="cert-dialog__sub">Pharm-D Graduate · Pharmacy Curriculum Vitae (PDF)</div>
              </div>

              <div className="cv-dialog__header-actions">
                <a
                  href={cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost cv-dialog__action-btn"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Open PDF
                </a>
                <a
                  href={cvPdfUrl}
                  download={CV_DOWNLOAD_NAME}
                  className="btn btn--primary cv-dialog__action-btn"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </a>
                <button
                  type="button"
                  className="cert-dialog__close"
                  onClick={closeCvModal}
                  aria-label="Close CV preview"
                  autoFocus
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="cv-dialog__body">
              <iframe
                src={`${cvPdfUrl}#navpanes=0&view=FitH`}
                title={`${personalInfo.fullName} Pharmacy CV`}
                className="cv-dialog__frame"
              />
            </div>

            <div className="cv-dialog__footer">
              <span className="cv-dialog__file-note">
                If the inline PDF preview does not display on mobile, open or download the PDF directly.
              </span>
              <div className="cv-dialog__footer-actions">
                <a
                  href={cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost cv-dialog__action-btn"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Open Full View
                </a>
                <a
                  href={cvPdfUrl}
                  download={CV_DOWNLOAD_NAME}
                  className="btn btn--primary cv-dialog__action-btn"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
