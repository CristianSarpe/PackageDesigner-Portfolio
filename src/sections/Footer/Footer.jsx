import * as React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-dot" aria-hidden="true" />
            <div className="footer-brand-text">
              <div className="footer-brand-name">Vlad Mardare</div>
              <div className="footer-brand-tagline">Packaging design &amp; branding</div>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer links">
            <a
              className="footer-link"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
            >
              Back to top
            </a>
            <a className="footer-link" href="#work" onClick={(e) => { e.preventDefault(); scrollToSection('work'); }}>
              Portofoliu
            </a>
            <a
              className="footer-link"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Contact
            </a>
          </nav>

          <div className="footer-social" aria-label="Social links">
            <a
              className="footer-social-btn"
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4A5.8 5.8 0 0 1 16.2 22H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4A3.8 3.8 0 0 0 20 16.2V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.3A4.7 4.7 0 1 1 7.3 12 4.7 4.7 0 0 1 12 7.3Zm0 2A2.7 2.7 0 1 0 14.7 12 2.7 2.7 0 0 0 12 9.3ZM17.6 6.2a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z"
                />
              </svg>
            </a>
            <a
              className="footer-social-btn"
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M6.94 6.5A2.06 2.06 0 1 1 5 4.44 2.06 2.06 0 0 1 6.94 6.5ZM6.5 20H3.5V9H6.5ZM20.5 20h-3v-5.7c0-1.36-.03-3.1-1.9-3.1s-2.2 1.48-2.2 3v5.8h-3V9h2.9v1.5h.04a3.2 3.2 0 0 1 2.88-1.6c3.08 0 3.65 2 3.65 4.65Z"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-divider" role="separator" />

        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Vlad Mardare. Toate drepturile rezervate.
          </div>
          <div className="footer-meta">Built with React.</div>
        </div>
      </div>
    </footer>
  );
}

