import { useEffect, useId, useRef, useState } from 'react';
import { Building2, Calendar, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import TechHeading from './TechText/TechHeading';

export default function Certificates() {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const titleId = useId();
  const activeCert = activeIndex !== null ? certificatesData[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveIndex(null);
    };
    dialog.addEventListener('close', handleClose);

    // Progressive fallback for browsers that do not yet support closedby="any"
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

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = event => {
      if (event.key === 'ArrowRight') {
        setActiveIndex(prev => (prev === null ? null : (prev + 1) % certificatesData.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(prev =>
          prev === null ? null : (prev - 1 + certificatesData.length) % certificatesData.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex(prev => (prev === null ? 0 : (prev - 1 + certificatesData.length) % certificatesData.length));
  };

  const showNext = () => {
    setActiveIndex(prev => (prev === null ? 0 : (prev + 1) % certificatesData.length));
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else setActiveIndex(null);
  };

  return (
    <section id="achievements" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              CERTIFICATES &amp; RECOGNITION
            </div>
            <TechHeading
              as="h2"
              id="certificates-heading"
              text="Certificates & Recognition"
              fontSize={44}
              compactFontSize={36}
              align="left"
              className="section-title"
            />
            <p className="section-lead">
              Academic seminars, industrial exposure, personal milestones, and campus event recognition. Select any certificate to view the full-size document in the lightbox viewer.
            </p>
          </div>
        </FadeContent>

        <AnimatedContent
          className="cert-grid"
          distance={24}
          duration={0.7}
          stagger={0.06}
        >
          {certificatesData.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              className="cert-card"
              onClick={() => setActiveIndex(index)}
              aria-label={`View certificate: ${cert.title}`}
            >
              <div className="cert-card__preview">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  decoding="async"
                  className="cert-card__img"
                />
                <div className="cert-card__preview-top">
                  <span className="cert-card__category">{cert.category}</span>
                  <span className="cert-card__zoom" aria-hidden="true">
                    <Expand size={14} />
                  </span>
                </div>
              </div>

              <div className="cert-card__body">
                <span className="cert-card__type">{cert.type}</span>
                <h3 className="cert-card__title">{cert.title}</h3>
                {cert.issuer ? <p className="cert-card__issuer">{cert.issuer}</p> : null}
                <div className="cert-card__footer">
                  <span>{cert.date ?? 'Verified Certificate'}</span>
                  <span className="cert-card__view-cta">
                    Preview
                    <ChevronRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </AnimatedContent>
      </div>

      <dialog
        ref={dialogRef}
        className="cert-dialog"
        closedby="any"
        aria-labelledby={titleId}
      >
        {activeCert ? (
          <>
            <div className="cert-dialog__header">
              <div>
                <h1 id={titleId} className="cert-dialog__title">
                  {activeCert.title}
                </h1>
                <div className="cert-dialog__sub">{activeCert.type}</div>
              </div>
              <button
                type="button"
                className="cert-dialog__close"
                onClick={closeModal}
                aria-label="Close certificate preview"
                autoFocus
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-dialog__content">
              <div className="cert-dialog__stage">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="cert-dialog__img"
                />
              </div>

              <div className="cert-dialog__meta">
                {activeCert.description ? (
                  <p className="cert-dialog__desc">{activeCert.description}</p>
                ) : null}
                <div className="cert-dialog__badges">
                  {activeCert.issuer ? (
                    <span className="cert-dialog__badge">
                      <Building2 size={14} aria-hidden="true" />
                      {activeCert.issuer}
                    </span>
                  ) : null}
                  {activeCert.date ? (
                    <span className="education-card__period">
                      <Calendar size={14} aria-hidden="true" />
                      {activeCert.date}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="cert-dialog__nav">
              <button type="button" className="btn btn--ghost" onClick={showPrev}>
                <ChevronLeft size={16} aria-hidden="true" />
                Previous
              </button>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-muted)' }}>
                {activeIndex + 1} / {certificatesData.length}
              </span>
              <button type="button" className="btn btn--ghost" onClick={showNext}>
                Next
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
