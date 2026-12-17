import { Mail, MapPin, Phone } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';
import ammarAvatar from '../assets/portrait/ammar-normal.jpeg';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <span className="footer__monogram footer__monogram--photo">
                <img
                  src={ammarAvatar}
                  alt={personalInfo.fullName}
                  className="brand-avatar-img"
                  draggable={false}
                />
              </span>
              <div>
                <div className="footer__name">{personalInfo.fullName}</div>
                <div className="footer__role">Pharm-D Graduate | Aspiring Pharmacist</div>
              </div>
            </div>
            <p className="footer__summary">
              Dedicated to medication safety, patient education, and responsible pharmaceutical care. Pharm-D final professional examinations completed; official result and degree awaited.
            </p>
          </div>

          <div>
            <div className="footer__col-title">Navigation</div>
            <ul className="footer__links">
              {navItems.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="footer__link"
                    onClick={e => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer__col-title">Contact</div>
            <ul className="footer__contact-list">
              <li>
                <a href={personalInfo.emailHref} className="footer__contact-item">
                  <Mail size={16} aria-hidden="true" />
                  <span>{personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a href={personalInfo.phoneHref} className="footer__contact-item">
                  <Phone size={16} aria-hidden="true" />
                  <span>{personalInfo.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <span className="footer__contact-item">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {year} {personalInfo.fullName}. All rights reserved.</span>
          <span>Bahawalpur, Punjab, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
