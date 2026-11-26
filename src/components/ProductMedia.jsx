import { ART } from "../lib/art";

/** Shows the product photo if one exists, otherwise the illustration. */
export default function ProductMedia({ product, index = 0, className = "" }) {
  const img = product.images?.[index];
  if (img) {
    return <img className={`media-img ${className}`} src={img} alt={product.name} loading="lazy" />;
  }
  return (
    <div
      className={`media-art ${className}`}
      dangerouslySetInnerHTML={{ __html: ART(product.art, product.artColor, product.name) }}
    />
  );
}
