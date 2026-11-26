# Toys World — Website

Product showcase site for **Toys World, Karachi** (kids ride-on cars, bikes, scooters, toys).
Built with **Vite + React**. There is no cart and no dashboard — every order goes straight to WhatsApp with a pre-filled message.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Pages

| Route              | Page                                                      |
| ------------------ | --------------------------------------------------------- |
| `/`                | Home — hero, categories, best sellers, deals, how to order, reviews, shop location |
| `/products`        | Product listing — category chips, search, price filter, sort, "On Sale" filter |
| `/product/:id`     | Product detail — colour & quantity picker, **Order on WhatsApp**, features/specs tabs, related products |

## Editing products

All products, categories and shop details live in **`src/data/products.js`**.

- **WhatsApp number / address / email / hours:** edit the `STORE` object.
- **Add a product:** copy an existing entry in `PRODUCTS` and give it a unique `id`.
- **Real photos:** put images in `public/images/` and set
  `images: ["/images/jeep-1.jpg", "/images/jeep-2.jpg"]`.
  The first image shows on the card; all of them show as thumbnails on the detail page.
  If `images` is empty, a colourful illustration (`art` + `artColor`) is shown instead.

## Deploying

Upload the `dist/` folder to any static host. Routing rewrites are already included for
**Netlify** (`public/_redirects`) and **Vercel** (`vercel.json`).
