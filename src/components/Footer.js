import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-terminal" aria-label="Site Footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-system-status">
            <span className="pulse-dot" aria-hidden="true"></span>
            <span>sai_eswar@production:~$ exit 0</span>
          </div>

          <div className="footer-links-row">
            <a
              href="https://github.com/saieswar06"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              github ↗
            </a>
            <a
              href="https://www.linkedin.com/in/sai-eswar-kumar-anupoju-01800326a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              linkedin ↗
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={scrollToTop}
            >
              $ top
            </button>
          </div>

          <div className="footer-copyright">
            <span>© {currentYear} Anupoju Sai Eswar Kumar. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
