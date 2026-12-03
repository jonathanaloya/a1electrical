import { COMPANY } from "../data/company.js";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  WhatsAppIcon,
} from "./icons.jsx";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-main">
          <img
            className="footer-logo"
            src="/images/log.png"
            alt="A1 Electricals Ltd logo"
            loading="lazy"
            decoding="async"
          />
          <div className="footer-details">
            <div className="footer-address">
              <h4>Address:</h4>
              <address>{COMPANY.address}</address>
            </div>
            <div className="footer-contact-email">
              <div className="footer-phone">
                <h4>Contact:</h4>
                <a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
              </div>
              <span className="footer-separator" aria-hidden="true">/</span>
              <div className="footer-email">
                <h4>Email:</h4>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </div>
          </div>
        </div>
        <div className="fbottom">
          <span>
            © {new Date().getFullYear()} {COMPANY.name}
          </span>
          <div className="footer-socials">
            {COMPANY.socials.facebook && (
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon />
              </a>
            )}
            {COMPANY.socials.twitter && (
              <a
                href={COMPANY.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                title="X (Twitter)"
              >
                <TwitterIcon />
              </a>
            )}
            {COMPANY.socials.instagram && (
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon />
              </a>
            )}
            {COMPANY.socials.linkedin && (
              <a
                href={COMPANY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            )}
            {COMPANY.socials.youtube && (
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
              >
                <YouTubeIcon />
              </a>
            )}
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
