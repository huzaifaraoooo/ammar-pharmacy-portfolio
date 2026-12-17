import { useId, useRef, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';
import Magnet from './reactbits/Magnet';
import TechHeading from './TechText/TechHeading';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  _honey: ''
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${personalInfo.email}`;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'name') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Name should be at least 2 characters.';
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address (e.g., name@example.com).';
  }
  if (name === 'subject') {
    if (!trimmed) return 'Please enter a subject for your message.';
    if (trimmed.length < 3) return 'Subject should be at least 3 characters.';
  }
  if (name === 'message') {
    if (!trimmed) return 'Please write a short message before sending.';
    if (trimmed.length < 10) return 'Please include at least 10 characters in your message.';
  }
  return '';
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'activation' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackDraft, setFallbackDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const formHeadingId = useId();
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null)
  };

  const handleChange = event => {
    const { name, value } = event.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    }
  };

  const handleBlur = event => {
    const { name, value } = event.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    if (value.trim().length > 0 || touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const buildFallbackDraft = currentValues => {
    const cleanSubject = currentValues.subject.trim();
    const bodyText = `Hello Hafiz Ammar Akbar,\n\n${currentValues.message.trim()}\n\n---\nFrom: ${currentValues.name.trim()}\nEmail: ${currentValues.email.trim()}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;
    return { url: mailtoUrl, subject: cleanSubject, bodyText };
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (status === 'submitting') return;

    const fieldOrder = ['name', 'email', 'subject', 'message'];
    const nextErrors = {};
    let firstInvalid = null;

    for (const key of fieldOrder) {
      const err = validateField(key, values[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstInvalid) firstInvalid = key;
      }
    }

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    // Silent honeypot check for automated spam bots
    if (values._honey.trim() !== '') {
      setStatus('success');
      setStatusMessage(`Your message has been sent to ${personalInfo.email}.`);
      setValues(INITIAL_VALUES);
      return;
    }

    const draft = buildFallbackDraft(values);
    setFallbackDraft(draft);
    setCopied(false);
    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Portfolio Message: ${values.subject.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: values._honey
        })
      });

      const data = await response.json().catch(() => ({}));
      const rawMsg = typeof data?.message === 'string' ? data.message : '';
      const isSuccess = response.ok && (data?.success === true || data?.success === 'true');
      const needsActivation = /activat/i.test(rawMsg);

      if (isSuccess) {
        setStatus('success');
        setStatusMessage(
          `Your message has been delivered directly to ${personalInfo.email}. Thank you for reaching out!`
        );
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
        return;
      }

      if (needsActivation) {
        setStatus('activation');
        setStatusMessage(
          `One-time Gmail activation email sent to ${personalInfo.email}. Please open your Gmail inbox (or Spam folder) and click "Activate Form" once — after that, all messages will arrive directly in Gmail.`
        );
        return;
      }

      setStatus('error');
      setStatusMessage(
        rawMsg ||
          `Could not deliver automatically right now. You can retry, send via your email app, or copy your message below.`
      );
    } catch {
      setStatus('error');
      setStatusMessage(
        `Network issue while sending. Please check your internet connection and retry, or send directly via your email app.`
      );
    }
  };

  const handleCopyDraft = async () => {
    if (!fallbackDraft) return;
    const text = `To: ${personalInfo.email}\nSubject: ${fallbackDraft.subject}\n\n${fallbackDraft.bodyText}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <FadeContent duration={0.7}>
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              GET IN TOUCH
            </div>
            <TechHeading
              as="h2"
              id="contact-heading"
              text="Let's Connect"
              fontSize={44}
              compactFontSize={36}
              align="left"
              className="section-title"
            />
            <p className="section-lead">
              Interested in professional opportunities, collaboration, and meaningful conversations about pharmacy and healthcare.
            </p>
          </div>
        </FadeContent>

        <div className="contact-grid">
          <AnimatedContent distance={24} duration={0.72}>
            <div className="contact-info-card">
              <div>
                <h3 className="contact-info-card__title">Direct Contact</h3>
                <p className="contact-info-card__desc">
                  Reach out directly via email or phone, or send a message using the contact form.
                </p>
              </div>

              <ul className="contact-detail-list">
                <li>
                  <div className="contact-detail">
                    <span className="contact-detail__icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <div className="contact-detail__label">Location</div>
                      <div className="contact-detail__value">{personalInfo.location}</div>
                    </div>
                  </div>
                </li>

                <li>
                  <a
                    href={personalInfo.phoneHref}
                    className="contact-detail contact-detail--link"
                    aria-label={`Call Hafiz Ammar Akbar directly at ${personalInfo.phoneDisplay}`}
                  >
                    <span className="contact-detail__icon" aria-hidden="true">
                      <Phone size={20} />
                    </span>
                    <div>
                      <div className="contact-detail__label">Phone</div>
                      <div className="contact-detail__value">{personalInfo.phoneDisplay}</div>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={personalInfo.emailHref}
                    className="contact-detail contact-detail--link"
                    aria-label={`Send email to ${personalInfo.email}`}
                  >
                    <span className="contact-detail__icon" aria-hidden="true">
                      <Mail size={20} />
                    </span>
                    <div>
                      <div className="contact-detail__label">Email</div>
                      <div className="contact-detail__value">{personalInfo.email}</div>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="contact-quick-actions">
                <a
                  href={personalInfo.emailHref}
                  className="contact-quick-btn contact-quick-btn--primary"
                  aria-label={`Email Hafiz Ammar Akbar at ${personalInfo.email}`}
                >
                  <Mail size={16} aria-hidden="true" />
                  Email Ammar
                </a>
                <a
                  href={personalInfo.phoneHref}
                  className="contact-quick-btn contact-quick-btn--outline"
                  aria-label={`Call Hafiz Ammar Akbar directly at ${personalInfo.phoneDisplay}`}
                >
                  <Phone size={16} aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent distance={24} duration={0.74} delay={0.1}>
            <div className="contact-form-card">
              <h3 id={formHeadingId} className="visually-hidden">
                Send a message to Hafiz Ammar Akbar
              </h3>

              <form
                className="contact-form"
                aria-labelledby={formHeadingId}
                onSubmit={handleSubmit}
                noValidate
              >
                <input
                  type="text"
                  name="_honey"
                  value={values._honey}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="visually-hidden"
                />

                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name <span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={fieldRefs.name}
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                  />
                  {errors.name ? (
                    <span id="contact-name-error" className="form-error" role="alert">
                      <AlertCircle size={15} aria-hidden="true" />
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email <span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={fieldRefs.email}
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <span id="contact-email-error" className="form-error" role="alert">
                      <AlertCircle size={15} aria-hidden="true" />
                      {errors.email}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject <span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={fieldRefs.subject}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    enterKeyHint="next"
                    required
                    aria-invalid={errors.subject ? 'true' : undefined}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Opportunity, collaboration, or inquiry"
                  />
                  {errors.subject ? (
                    <span id="contact-subject-error" className="form-error" role="alert">
                      <AlertCircle size={15} aria-hidden="true" />
                      {errors.subject}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={fieldRefs.message}
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                    placeholder="Write your message here..."
                  />
                  {errors.message ? (
                    <span id="contact-message-error" className="form-error" role="alert">
                      <AlertCircle size={15} aria-hidden="true" />
                      {errors.message}
                    </span>
                  ) : (
                    <span id="contact-message-hint" className="form-helper">
                      Messages are delivered directly to {personalInfo.email}.
                    </span>
                  )}
                </div>

                <div>
                  <Magnet padding={28} magnetStrength={5} maxOffset={5} disabled={status === 'submitting'}>
                    <button
                      type="submit"
                      className="btn btn--primary"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send size={16} aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                  </Magnet>
                </div>

                <div aria-live="polite" role="status">
                  {status === 'success' ? (
                    <div className="form-feedback form-feedback--success">
                      <div className="form-feedback__title">
                        <CheckCircle2 size={18} aria-hidden="true" />
                        Message Sent Successfully
                      </div>
                      <p>{statusMessage}</p>
                    </div>
                  ) : null}

                  {status === 'activation' ? (
                    <div className="form-feedback">
                      <div className="form-feedback__title">
                        <Mail size={18} aria-hidden="true" />
                        One-Time Gmail Activation Required
                      </div>
                      <p>{statusMessage}</p>
                    </div>
                  ) : null}

                  {status === 'error' ? (
                    <div className="form-feedback form-feedback--error">
                      <div className="form-feedback__title">
                        <AlertCircle size={18} aria-hidden="true" />
                        Direct Send Unavailable
                      </div>
                      <p>{statusMessage}</p>
                      {fallbackDraft ? (
                        <div className="form-feedback__actions">
                          <a
                            href={fallbackDraft.url}
                            className="btn btn--emerald"
                            style={{ minHeight: '42px', padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
                          >
                            <Mail size={15} aria-hidden="true" />
                            Send via Email App
                          </a>
                          <button
                            type="button"
                            className="btn btn--ghost"
                            onClick={handleCopyDraft}
                            style={{ fontSize: '0.85rem' }}
                          >
                            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                            {copied ? 'Copied' : 'Copy Message'}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
