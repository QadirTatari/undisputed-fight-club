import { Fragment } from "react";
import { FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { ACADEMY_INFO } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">{ACADEMY_INFO.name}</h3>
            <p className="footer-text">
              {ACADEMY_INFO.address}
              <br />
              Head Coach: Muhammad Asif
            </p>
          </div>

          <div>
            <h3 className="footer-heading">4:00 P.M. to 6:00 P.M.</h3>
            <p className="footer-text">
              {ACADEMY_INFO.openingHours.map((line) => (
                <Fragment key={line}>
                  {line}
                  <br />
                </Fragment>
              ))}
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li>
                <a
                  href={ACADEMY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <FaInstagram size={17} aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <FaYoutube size={17} aria-hidden="true" />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  <span>WhatsApp ({ACADEMY_INFO.whatsappDisplay})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            ® {new Date().getFullYear()} {ACADEMY_INFO.name}. All rights reserved.
          </span>
          <span>Alamdar Road, Quetta</span>
        </div>
      </div>
    </footer>
  );
}
