import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <div className="empty-emoji bounce">🚗💨</div>
        <h1>Oops! This toy drove away.</h1>
        <p>The page you're looking for doesn't exist. Let's get you back on the road.</p>
        <Link to="/products" className="btn btn-primary btn-lg">Browse products</Link>
      </div>
    </section>
  );
}
