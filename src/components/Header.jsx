import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { STORE, CATEGORIES } from "../data/products";
import { waLink, generalMessage } from "../lib/whatsapp";
import { WhatsAppIcon, MenuIcon, CloseIcon, PhoneIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>🚚 Delivery all over Karachi · Cash on Delivery available</span>
          <a href={`tel:+${STORE.whatsapp}`} className="topbar-phone">
            <PhoneIcon size={14} /> {STORE.phoneDisplay}
          </a>
        </div>
      </div>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Toys World home">
            <img src="/logo.svg" alt="" className="brand-logo" />
            <span className="brand-text">
              <span className="brand-name">TOYS WORLD</span>
              <span className="brand-tag">Ride-On Cars · Bikes · Toys</span>
            </span>
          </Link>

          <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/products" end>All Products</NavLink>
            {CATEGORIES.map((c) => (
              <Link key={c.id} to={`/products?category=${c.id}`} className={location.search.includes(c.id) ? "active" : ""}>
                {c.name}
              </Link>
            ))}
            <a className="btn btn-wa nav-cta-mobile" href={waLink(generalMessage)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          </nav>

          <a className="btn btn-wa header-cta" href={waLink(generalMessage)} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={18} /> <span>Order on WhatsApp</span>
          </a>

          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        <div className="brand-stripe" aria-hidden="true" />
      </header>
    </>
  );
}
