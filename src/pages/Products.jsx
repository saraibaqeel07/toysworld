import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, PRODUCTS, getCategory } from "../data/products";
import ProductCard from "../components/ProductCard";
import { SearchIcon } from "../components/Icons";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: Low to High", fn: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) },
  "price-desc": { label: "Price: High to Low", fn: (a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity) },
  name: { label: "Name: A – Z", fn: (a, b) => a.name.localeCompare(b.name) },
};

const PRICE_BANDS = [
  { id: "", label: "Any price" },
  { id: "0-30000", label: "Under Rs. 30,000" },
  { id: "30000-45000", label: "Rs. 30,000 – 45,000" },
  { id: "45000-999999", label: "Above Rs. 45,000" },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";
  const q = params.get("q") || "";
  const sort = params.get("sort") || "featured";
  const price = params.get("price") || "";
  const sale = params.get("sale") === "1";

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const [min, max] = price ? price.split("-").map(Number) : [0, Infinity];
    const term = q.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (!category || p.category === category) &&
        (!sale || p.oldPrice) &&
        (!price || (p.price != null && p.price >= min && p.price <= max)) &&
        (!term || `${p.name} ${p.short} ${getCategory(p.category)?.name}`.toLowerCase().includes(term))
    ).sort(SORTS[sort]?.fn || SORTS.featured.fn);
  }, [category, q, sort, price, sale]);

  // Animate the grid out → in whenever category / sale / price / sort changes.
  // (Typing in search updates instantly, no animation, so it stays snappy.)
  const filterKey = `${category}|${sale}|${price}|${sort}`;
  const [shown, setShown] = useState({ key: filterKey, list });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (filterKey === shown.key) {
      if (shown.list !== list) setShown({ key: filterKey, list });
      return;
    }
    setLeaving(true);
    const t = setTimeout(() => {
      setShown({ key: filterKey, list });
      setLeaving(false);
    }, 220);
    return () => clearTimeout(t);
  }, [filterKey, list]); // eslint-disable-line react-hooks/exhaustive-deps

  const active = getCategory(category);
  const hasFilters = category || q || price || sale;
  const heroKey = `${category}|${sale}`;

  return (
    <>
      <section className="page-hero" style={{ "--c": active?.color || "#5157B8" }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>{active ? active.name : "All Products"}</span></nav>
          <div key={heroKey} className="hero-swap">
            <h1>{sale ? "Hot Deals 🔥" : active ? active.name : "All Products"}</h1>
            <p>{active ? active.blurb : "Ride-on jeeps, kids bikes and scooters — order easily on WhatsApp."}</p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="filters">
            <div className="chips" role="tablist" aria-label="Categories">
              <button className={`chip ${!category ? "is-active" : ""}`} onClick={() => update("category", "")}>All</button>
              {CATEGORIES.map((c) => (
                <button key={c.id} className={`chip ${category === c.id ? "is-active" : ""}`} style={{ "--c": c.color }} onClick={() => update("category", c.id)}>
                  {c.name}
                </button>
              ))}
              {PRODUCTS.some((p) => p.oldPrice) && (
                <button className={`chip chip-sale ${sale ? "is-active" : ""}`} onClick={() => update("sale", sale ? "" : "1")}>🔥 On Sale</button>
              )}
            </div>

            <div className="filter-row">
              <label className="search">
                <SearchIcon size={18} />
                <input type="search" placeholder="Search jeeps, bikes, scooters…" value={q} onChange={(e) => update("q", e.target.value)} aria-label="Search products" />
              </label>
              <select value={price} onChange={(e) => update("price", e.target.value)} aria-label="Filter by price">
                {PRICE_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
              </select>
              <select value={sort} onChange={(e) => update("sort", e.target.value)} aria-label="Sort products">
                {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>Sort: {v.label}</option>)}
              </select>
            </div>
          </div>

          <div className="results-bar">
            <span><strong>{list.length}</strong> {list.length === 1 ? "product" : "products"} found</span>
            {hasFilters && <button className="link-btn" onClick={() => setParams({}, { replace: true })}>Clear filters ✕</button>}
          </div>

          {shown.list.length ? (
            <div className={`product-grid grid-anim ${leaving ? "is-leaving" : ""}`} key={shown.key}>
              {shown.list.map((p, i) => <ProductCard key={p.id} product={p} pop delay={Math.min(i, 11) * 60} />)}
            </div>
          ) : (
            <div className={`empty grid-anim ${leaving ? "is-leaving" : ""}`} key={shown.key}>
              <div className="empty-emoji">🧸</div>
              <h3>No toys found</h3>
              <p>Try a different search or clear the filters — or ask us on WhatsApp, we may have it in stock!</p>
              <button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>Show all products</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
