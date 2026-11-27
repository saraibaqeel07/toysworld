import { Link } from "react-router-dom";
import { STORE, CATEGORIES } from "../data/products";
import { waLink, generalMessage } from "../lib/whatsapp";
import { WhatsAppIcon, PinIcon, PhoneIcon, MailIcon, ClockIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c120 30 240 30 360 0s240-30 360 0 240 30 360 0 240-30 360 0v40H0z" fill="currentColor" />
      </svg>
      <div className="footer-body">
        <div className="container footer-grid">
          <div className="footer-col footer-about">
            <Link to="/" className="brand brand-light">
              <img src="/logo.svg" alt="" className="brand-logo" />
              <span className="brand-text">
                <span className="brand-name">TOYS WORLD</span>
                <span className="brand-tag">{STORE.tagline}</span>
              </span>
            </Link>
            <p>Karachi's happy place for kids' ride-on jeeps, electric bikes and scooters. Quality you can trust, prices you'll love.</p>
            <a className="btn btn-wa" href={waLink(generalMessage)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Chat with us
            </a>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c.id}><Link to={`/products?category=${c.id}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit / Contact</h4>
            <ul className="contact-list">
              <li><PinIcon size={18} /><span>{STORE.address}, {STORE.city}</span></li>
              <li><PhoneIcon size={18} /><a href={`tel:+${STORE.whatsapp}`}>{STORE.phoneDisplay}</a></li>
              <li><MailIcon size={18} /><a href={`mailto:${STORE.email}`}>{STORE.email}</a></li>
              <li><ClockIcon size={18} /><span>{STORE.hours}</span></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Toys World — Karachi, Pakistan. All rights reserved.</span>
          <span>Made with ❤️ for little drivers</span>
        </div>
      </div>
    </footer>
  );
}
