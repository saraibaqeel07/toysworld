import { Link } from "react-router-dom";
import { CATEGORIES, PRODUCTS, STORE } from "../data/products";
import { ART } from "../lib/art";
import { waLink, generalMessage } from "../lib/whatsapp";
import ProductCard from "../components/ProductCard";
import { WhatsAppIcon, ArrowIcon, TruckIcon, ShieldIcon, CashIcon, StarIcon, PinIcon, ClockIcon, PhoneIcon } from "../components/Icons";

const STEPS = [
  { n: 1, title: "Pick a toy", text: "Browse our collection and open any product to see details, colours and price." },
  { n: 2, title: "Tap WhatsApp", text: "Press “Order on WhatsApp” — your order message is written for you automatically." },
  { n: 3, title: "We deliver", text: "We confirm availability & delivery, then bring it to your door. Pay cash on delivery." },
];

const REVIEWS = [
  { name: "Ayesha K.", area: "Gulshan-e-Iqbal", text: "Bought the 12V jeep for my son's birthday. Great quality and they delivered the same day. He hasn't stopped driving it!" },
  { name: "Faraz A.", area: "North Nazimabad", text: "Very cooperative on WhatsApp, sent real videos before delivery. The bike was exactly as shown. Highly recommended." },
  { name: "Sana M.", area: "DHA", text: "Best prices I found in Karachi for ride-on cars. Packing was perfect and the remote control works great." },
];

export default function Home() {
  const featured = [...PRODUCTS.filter((p) => p.badge === "New"), ...PRODUCTS.filter((p) => p.badge !== "New")].slice(0, 8);
  const jeeps = PRODUCTS.filter((p) => p.category === "jeeps");
  const jeepPrice = jeeps.filter((p) => p.price === 49999).length;
  const photoOf = (id) => PRODUCTS.find((p) => p.id === id)?.images[0];
  const catPhoto = (catId) => PRODUCTS.find((p) => p.category === catId && p.images.length)?.images[0];

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="cloud c1" /><span className="cloud c2" /><span className="cloud c3" />
          <span className="balloon b1" /><span className="balloon b2" /><span className="balloon b3" />
          <span className="star s1">★</span><span className="star s2">★</span><span className="star s3">✦</span>
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow pop-in">🎉 Karachi's favourite kids' store</span>
            <h1 className="pop-in" style={{ animationDelay: "80ms" }}>
              Ride, play &amp; <span className="hl hl-yellow">grow</span> with <span className="text-brand">Toys World</span>
            </h1>
            <p className="lead pop-in" style={{ animationDelay: "160ms" }}>
              12V ride-on jeeps, electric kids bikes and scooters your kids will love — with delivery across Karachi and easy ordering on WhatsApp.
            </p>
            <div className="hero-actions pop-in" style={{ animationDelay: "240ms" }}>
              <Link to="/products" className="btn btn-primary btn-lg">Shop Now <ArrowIcon size={18} /></Link>
              <a href={waLink(generalMessage)} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">
                <WhatsAppIcon size={20} /> Order on WhatsApp
              </a>
            </div>
            <ul className="hero-stats pop-in" style={{ animationDelay: "320ms" }}>
              <li><strong>5,000+</strong><span>Happy kids</span></li>
              <li><strong>{PRODUCTS.length}+</strong><span>Products</span></li>
              <li><strong>4.9★</strong><span>Customer rating</span></li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-blob" />
            <div className="hero-road" />
            <div className="hero-car">
              <img src="/logo.svg" alt="" />
            </div>
            <div className="hero-chip chip-1"><TruckIcon size={18} /> Fast delivery</div>
            <div className="hero-chip chip-2"><ShieldIcon size={18} /> Quality checked</div>
            <div className="hero-mini mini-bike"><img src={photoOf("ego-dirt-bike")} alt="" /></div>
            <div className="hero-mini mini-toy"><img src={photoOf("classic-vespa-scooter-98")} alt="" /></div>
          </div>
        </div>
      </section>

      {/* ---------- TRUST STRIP ---------- */}
      <section className="trust">
        <div className="container trust-grid">
          {[
            [TruckIcon, "Karachi-wide delivery", "Same / next day"],
            [CashIcon, "Cash on delivery", "Pay when you receive"],
            [ShieldIcon, "Quality checked", "Tested before dispatch"],
            [WhatsAppIcon, "WhatsApp support", "Real people, quick replies"],
          ].map(([Icon, t, s], i) => (
            <div className="trust-item reveal" style={{ "--delay": `${i * 80}ms` }} key={t}>
              <span className="trust-icon"><Icon size={22} /></span>
              <div><strong>{t}</strong><span>{s}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Shop by category</span>
            <h2>What will they love today?</h2>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <Link to={`/products?category=${c.id}`} key={c.id} className="cat-card reveal" style={{ "--delay": `${i * 90}ms`, "--c": c.color }}>
                {catPhoto(c.id) ? (
                  <div className="cat-art cat-photo"><img src={catPhoto(c.id)} alt={c.name} loading="lazy" /></div>
                ) : (
                  <div className="cat-art" dangerouslySetInnerHTML={{ __html: ART(c.art, c.color) }} />
                )}
                <div className="cat-info">
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <span className="cat-count">{PRODUCTS.filter((p) => p.category === c.id).length} products <ArrowIcon size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED ---------- */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head section-head-row reveal">
            <div>
              <span className="eyebrow">Our collection</span>
              <h2>New arrivals &amp; featured rides</h2>
            </div>
            <Link to="/products" className="btn btn-ghost">View all products <ArrowIcon size={16} /></Link>
          </div>
          <div className="product-grid">
            {featured.map((p, i) => <ProductCard key={p.id} product={p} delay={(i % 4) * 80} />)}
          </div>
        </div>
      </section>

      {/* ---------- PROMO BANNER ---------- */}
      <section className="section">
        <div className="container">
          <div className="promo reveal">
            <div className="promo-copy">
              <span className="eyebrow eyebrow-light">One price · {jeepPrice} models</span>
              <h2>Ride-on jeeps at just Rs. 49,999</h2>
              <p>Mercedes, Toyota, Police and Big Foot jeeps — 12V battery, big off-road tyres and parent remote. Perfect for birthdays, Eid and surprise gifts.</p>
              <Link to="/products?category=jeeps" className="btn btn-yellow btn-lg">See all jeeps <ArrowIcon size={18} /></Link>
            </div>
            <div className="promo-art" aria-hidden="true">
              <div className="promo-spin" />
              <div className="promo-photo"><img src={photoOf("toyota-super-jeep-red")} alt="" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- HOW TO ORDER ---------- */}
      <section className="section section-tint" id="how-to-order">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Easy as 1-2-3</span>
            <h2>How to order</h2>
            <p className="muted">No sign-ups, no carts — just a quick WhatsApp chat.</p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step reveal" style={{ "--delay": `${i * 120}ms` }} key={s.n}>
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Happy parents</span>
            <h2>What Karachi families say</h2>
          </div>
          <div className="reviews">
            {REVIEWS.map((r, i) => (
              <figure className="review reveal" style={{ "--delay": `${i * 100}ms` }} key={r.name}>
                <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, k) => <StarIcon key={k} size={18} />)}</div>
                <blockquote>“{r.text}”</blockquote>
                <figcaption><span className="avatar">{r.name[0]}</span><span><strong>{r.name}</strong><small>{r.area}</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section className="section section-tint">
        <div className="container visit reveal">
          <div>
            <span className="eyebrow">Visit our shop</span>
            <h2>Come test-drive in store!</h2>
            <ul className="visit-list">
              <li><PinIcon size={20} /> {STORE.address}, {STORE.city}</li>
              <li><ClockIcon size={20} /> {STORE.hours}</li>
              <li><PhoneIcon size={20} /> {STORE.phoneDisplay}</li>
            </ul>
            <div className="hero-actions">
              <a href={waLink("Assalam o Alaikum! Please share your shop location.")} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon size={18} /> Get location on WhatsApp</a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.address + ", Karachi")}`} target="_blank" rel="noreferrer" className="btn btn-ghost">Open in Maps</a>
            </div>
          </div>
          <div className="visit-art" aria-hidden="true">
            <div dangerouslySetInnerHTML={{ __html: ART("blocks", "#5157B8") }} />
          </div>
        </div>
      </section>
    </>
  );
}
