import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PRODUCTS, getProduct, getCategory, formatPrice } from "../data/products";
import { waLink, productOrderMessage } from "../lib/whatsapp";
import ProductMedia from "../components/ProductMedia";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import { WhatsAppIcon, CheckIcon, TruckIcon, CashIcon, ShieldIcon, PhoneIcon } from "../components/Icons";

const COLOR_NAMES = {
  "#E53935": "Red", "#F25C54": "Red", "#FFFFFF": "White", "#212121": "Black", "#1E88E5": "Blue", "#3F7FD1": "Blue",
  "#FFC928": "Yellow", "#E91E63": "Pink", "#F8BBD0": "Light Pink", "#4CC38A": "Green", "#FF9800": "Orange", "#C68B59": "Brown",
};
const colorName = (hex) => COLOR_NAMES[hex.toUpperCase()] || hex;

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id);
  const [color, setColor] = useState(null);
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [tab, setTab] = useState("features");

  if (!product) return <NotFound />;

  const cat = getCategory(product.category);
  const chosen = color ?? product.colors[0];
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const orderHref = waLink(productOrderMessage(product, { color: colorName(chosen), qty }));
  const imgCount = Math.max(product.images.length, 1);

  return (
    <>
      <section className="section section-tight detail-wrap" style={{ "--c": cat?.color }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to={`/products?category=${cat?.id}`}>{cat?.name}</Link> / <span>{product.name}</span>
          </nav>

          <div className="detail">
            <div className="gallery">
              <div className="gallery-main">
                {product.badge && <span className={`badge badge-${product.badge.toLowerCase().replace(/\s/g, "-")}`}>{product.badge}</span>}
                <div className="gallery-blob" aria-hidden="true" />
                <ProductMedia product={product} index={img} className="gallery-media" />
              </div>
              {imgCount > 1 && (
                <div className="thumbs">
                  {product.images.map((src, i) => (
                    <button key={src} className={`thumb ${i === img ? "is-active" : ""}`} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`}>
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="info">
              <span className="card-cat">{cat?.name}</span>
              <h1>{product.name}</h1>
              <div className="info-meta">
                <span className="pill">👶 Age {product.age}</span>
                <span className="pill pill-green"><CheckIcon size={14} /> In stock</span>
              </div>

              <div className="info-price">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <><s>{formatPrice(product.oldPrice)}</s><span className="off-chip static">Save {off}%</span></>}
              </div>

              <p className="info-desc">{product.short}</p>

              <div className="opt">
                <span className="opt-label">Colour: <strong>{colorName(chosen)}</strong></span>
                <div className="swatches">
                  {product.colors.map((c) => (
                    <button key={c} className={`swatch ${c === chosen ? "is-active" : ""}`} style={{ background: c }} onClick={() => setColor(c)} aria-label={colorName(c)} title={colorName(c)} />
                  ))}
                </div>
              </div>

              <div className="opt">
                <span className="opt-label">Quantity</span>
                <div className="qty">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">+</button>
                </div>
              </div>

              <a className="btn btn-wa btn-lg btn-block wiggle-hover" href={orderHref} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={22} /> Order on WhatsApp · {formatPrice(product.price * qty)}
              </a>
              <p className="order-note">Tap to open WhatsApp with your order pre-filled. We'll confirm stock &amp; delivery in minutes.</p>

              <ul className="perks">
                <li><TruckIcon size={20} /><span><strong>Delivery in Karachi</strong> Same / next day</span></li>
                <li><CashIcon size={20} /><span><strong>Cash on delivery</strong> Pay at your door</span></li>
                <li><ShieldIcon size={20} /><span><strong>Checked before dispatch</strong> Every item tested</span></li>
                <li><PhoneIcon size={20} /><span><strong>After-sale support</strong> Just message us</span></li>
              </ul>
            </div>
          </div>

          <div className="tabs reveal">
            <div className="tab-list" role="tablist">
              {[["features", "Features"], ["specs", "Specifications"], ["about", "Description"]].map(([k, l]) => (
                <button key={k} role="tab" aria-selected={tab === k} className={`tab ${tab === k ? "is-active" : ""}`} onClick={() => setTab(k)}>{l}</button>
              ))}
            </div>
            <div className="tab-panel" key={tab}>
              {tab === "features" && (
                <ul className="feature-list">
                  {product.features.map((f) => <li key={f}><span className="tick"><CheckIcon size={14} /></span>{f}</li>)}
                </ul>
              )}
              {tab === "specs" && (
                <table className="spec-table">
                  <tbody>
                    <tr><th>Recommended age</th><td>{product.age}</td></tr>
                    {Object.entries(product.specs).map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
                  </tbody>
                </table>
              )}
              {tab === "about" && <p className="about-text">{product.description}</p>}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">You may also like</span>
              <h2>More {cat?.name}</h2>
            </div>
            <div className="product-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 80} />)}
            </div>
          </div>
        </section>
      )}

      <div className="mobile-order-bar">
        <div><small>{product.name}</small><strong>{formatPrice(product.price * qty)}</strong></div>
        <a className="btn btn-wa" href={orderHref} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> Order</a>
      </div>
    </>
  );
}
