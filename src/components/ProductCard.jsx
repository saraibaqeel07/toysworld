import { Link } from "react-router-dom";
import { formatPrice, getCategory } from "../data/products";
import { waLink, productOrderMessage } from "../lib/whatsapp";
import ProductMedia from "./ProductMedia";
import { WhatsAppIcon } from "./Icons";

/** `pop`: animate in immediately (used on the listing page) instead of on scroll. */
export default function ProductCard({ product, delay = 0, pop = false }) {
  const cat = getCategory(product.category);
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <article className={`card ${pop ? "card-pop" : "reveal"}`} style={{ "--delay": `${delay}ms`, "--cc": cat?.color }}>
      <Link to={`/product/${product.id}`} className="card-media" aria-label={product.name}>
        {product.badge && <span className={`badge badge-${product.badge.toLowerCase().replace(/\s/g, "-")}`}>{product.badge}</span>}
        {off > 0 && <span className="off-chip">-{off}%</span>}
        <ProductMedia product={product} />
      </Link>
      <div className="card-body">
        <span className="card-cat">{cat?.name}{product.age ? ` · ${product.age}` : ""}</span>
        <h3 className="card-title"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="card-short">{product.short}</p>
        <div className="card-colors" aria-label="Available colours">
          {product.colors.map((c) => <span key={c.name} style={{ background: c.hex }} title={c.name} />)}
          <small>{product.colors.map((c) => c.name).join(" / ")}</small>
        </div>
        <div className="card-foot">
          <div className={`price ${product.price == null ? "price-ask" : ""}`}>
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </div>
        </div>
        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-ghost">View Details</Link>
          <a className="btn btn-wa btn-icon" href={waLink(productOrderMessage(product))} target="_blank" rel="noreferrer" aria-label={`Order ${product.name} on WhatsApp`} title="Order on WhatsApp">
            <WhatsAppIcon size={20} />
          </a>
        </div>
      </div>
    </article>
  );
}
