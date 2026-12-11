// src/components/Footer.jsx
// Подвал сайта: название колледжа, контакты приёмной комиссии, навигация, соцсети.
import {
  ArrowRight,
  ArrowUp,
  Camera,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { collegeInfo, navigation, applyButton, isPageLink } from '../data/navigation';
import { contacts, socials, footerText } from '../data/footerData';
import { useLanguage } from '../i18n/LanguageContext';
import './Footer.css';

const socialIcons = { Camera, Send, MessageCircle };

// Одна строка контакта: иконка + текст (+ ссылка, если передана href)
function ContactItem({ icon: Icon, href, children, external = false }) {
  const content = (
    <>
      <Icon size={18} aria-hidden="true" className="footer__contact-icon" />
      <span>{children}</span>
    </>
  );

  return (
    <li className="footer__contact">
      {href ? (
        <a
          href={href}
          className="footer__contact-link"
          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {content}
        </a>
      ) : (
        <span className="footer__contact-link">{content}</span>
      )}
    </li>
  );
}

export default function Footer() {
  const { t, tr } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contacts">
      <div className="footer__inner">
        {/* ---------- О колледже ---------- */}
        <div className="footer__col footer__col--about">
          <Link to="/" className="footer__logo">
            <span className="footer__logo-icon">
              <GraduationCap size={22} aria-hidden="true" />
            </span>
            <span className="footer__logo-text">
              <span className="footer__logo-name">{tr(collegeInfo.name)}</span>
              <span className="footer__logo-sub">{tr(collegeInfo.subtitle)}</span>
            </span>
          </Link>
          <p className="footer__about">{tr(footerText.about)}</p>

          <Link to={applyButton.to} className="footer__cta">
            {tr(applyButton.label)}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* ---------- Навигация ---------- */}
        <nav className="footer__col" aria-label={t('footer.nav')}>
          <h2 className="footer__heading">{t('footer.applicants')}</h2>
          <ul className="footer__list">
            {navigation.map((item) => (
              <li key={item.id}>
                {isPageLink(item.to) ? (
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      `footer__link ${isActive ? 'footer__link--active' : ''}`
                    }
                  >
                    {tr(item.label)}
                  </NavLink>
                ) : (
                  <Link to={item.to} className="footer__link">
                    {tr(item.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- Контакты ---------- */}
        <div className="footer__col">
          <h2 className="footer__heading">{t('footer.office')}</h2>
          <ul className="footer__list">
            <ContactItem icon={Phone} href={`tel:${contacts.phone}`}>
              {contacts.phoneDisplay}
            </ContactItem>
            <ContactItem icon={MessageCircle} href={contacts.whatsapp} external>
              {t('footer.whatsapp')}
            </ContactItem>
            <ContactItem icon={Mail} href={`mailto:${contacts.email}`}>
              {contacts.email}
            </ContactItem>
            <ContactItem icon={MapPin} href={contacts.mapUrl} external>
              {tr(contacts.address)}
            </ContactItem>
            <ContactItem icon={Clock}>{tr(contacts.workHours)}</ContactItem>
          </ul>

          <ul className="footer__socials">
            {socials.map((social) => {
              const Icon = socialIcons[social.iconName];
              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    className="footer__social"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} {tr(collegeInfo.name)}. {t('footer.rights')}
        </p>
        <a href="#top" className="footer__top-link">
          {t('footer.top')} <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
