import { STORE, formatPrice } from "../data/products";

export const waLink = (text) =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;

export const productOrderMessage = (p, { color, qty = 1 } = {}) => {
  const lines = [
    `Assalam o Alaikum Toys World! 👋`,
    `I'd like to order:`,
    ``,
    `🧸 *${p.name}*`,
    p.price == null ? `💰 Price: please share the price` : `💰 Price: ${formatPrice(p.price)}`,
    `🔢 Quantity: ${qty}`,
  ];
  if (color) lines.push(`🎨 Colour: ${color}`);
  lines.push(`🔗 ${window.location.origin}/product/${p.id}`, ``, `Please share delivery details. Thank you!`);
  return lines.join("\n");
};

export const generalMessage = `Assalam o Alaikum Toys World! 👋 I'd like to know more about your products.`;
