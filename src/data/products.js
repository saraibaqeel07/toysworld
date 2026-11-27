/* =========================================================
   TOYS WORLD — Product Catalogue
   ---------------------------------------------------------
   To add / edit a product just edit this list.
   - name:   exactly as written on the product picture.
   - price:  number in Rupees. Set to null to show "Ask for price".
   - images: photos in /public/images/products, e.g. ["/images/products/jeep-red.jpg"]
             If empty, a colourful illustration (art + artColor) is shown instead.
   - colors: [{ name, hex, img }] — `img` is the index in `images` to show for that colour.
   - age:    optional; only shown when set.
   ========================================================= */

export const STORE = {
  name: "Toys World",
  tagline: "Kids Ride-On Cars | Bikes | Toys - Karachi",
  whatsapp: "923412472450",           // international format, no + or spaces
  phoneDisplay: "0341-2472450",
  email: "evtoys110@gmail.com",
  address: "PL-2, Sindh Govt Society, Shadman No. 2, Sec 14/B, North Karachi",
  city: "Karachi, Pakistan",
  hours: "Daily 11:00 AM – 10:00 PM",
};

// Only categories that have products.
export const CATEGORIES = [
  { id: "jeeps",    name: "Ride-On Jeeps", art: "jeep",    color: "#FFC928", blurb: "12V battery jeeps with parent remote" },
  { id: "bikes",    name: "Kids Bikes",    art: "bike",    color: "#3F7FD1", blurb: "Electric dirt bikes & 3-wheel bikes" },
  { id: "scooters", name: "Scooters",      art: "scooter", color: "#F25C54", blurb: "Classic ride-on scooters" },
];

export const JEEP_PRICE = 49999; // all jeeps have this fixed price unless set otherwise
const IMG = (name) => `/images/products/${name}.jpg`;

/** Small builder so every jeep entry stays short. */
const jeep = ({ id, name, color, hex, images, features, short, description, badge, price = JEEP_PRICE }) => ({
  id, name, category: "jeeps", price, badge,
  images: images.map(IMG),
  colors: [{ name: color, hex, img: 0 }],
  art: "jeep", artColor: hex,
  short, description, features,
  specs: { "Battery": "12V", "Control": "Self drive + parent remote", "Colour": color },
});

export const PRODUCTS = [
  /* ---------------- JEEPS ---------------- */
  jeep({
    id: "mercedes-aon-jeep-grey", name: "Mercedes AON Jeep - Grey", color: "Grey", hex: "#7A7F87",
    images: ["mercedes-aon-jeep-grey"],
    short: "Mercedes-style 12V ride-on jeep with roof lights and big off-road tyres.",
    description: "A premium Mercedes-styled ride-on jeep for little adventurers. Powered by a 12V rechargeable battery, with roof lights, big off-road tyres and a parent remote so you can take control whenever needed.",
    features: ["12V Battery", "Roof Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "mercedes-aon-jeep-white", name: "Mercedes AON Jeep - White", color: "White", hex: "#F4F4F4",
    images: ["mercedes-aon-jeep-white"],
    short: "Clean white Mercedes AON jeep with roof lights and big off-road tyres.",
    description: "The Mercedes AON jeep in a clean white finish. 12V rechargeable battery, roof lights, big off-road tyres and a parent remote for safe, fun rides.",
    features: ["12V Battery", "Roof Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "mercedes-jeep-red", name: "Mercedes Jeep - Red", color: "Red", hex: "#C3132B",
    images: ["mercedes-jeep-red"], badge: "New",
    short: "Shiny red Mercedes jeep with LED lights, music and big tyres.",
    description: "Turn heads with this glossy red Mercedes-styled jeep. LED lights and built-in music make every ride exciting, while the 12V battery, big tyres and parent remote keep it powerful and safe.",
    features: ["LED Lights + Music", "12V Battery", "Big Tyres", "Parent Remote"],
  }),
  jeep({
    id: "mercedes-615-jeep-black", name: "Mercedes 615 Jeep - Black", color: "Black", hex: "#1C1C1C",
    images: ["mercedes-615-jeep-black"],
    short: "Bold black Mercedes 615 jeep with roof lights and off-road tyres.",
    description: "Strong, stylish and ready for anything. The Mercedes 615 jeep in black features roof lights, big off-road tyres, a 12V battery and a parent remote for safe driving.",
    features: ["12V Battery", "Roof Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "toyota-super-jeep-grey", name: "Toyota Super Jeep - Grey", color: "Grey", hex: "#8A8F96",
    images: ["toyota-super-jeep-grey"],
    short: "Land Cruiser-style 12V jeep with big 4x4 tyres and LED headlights.",
    description: "Big, tough and full of style — the Toyota Super Jeep looks just like the real thing. 12V battery power, big 4x4 tyres, LED headlights and a parent remote for complete peace of mind.",
    features: ["12V Battery", "Big 4x4 Tyres", "LED Headlights", "Parent Remote"],
  }),
  jeep({
    id: "toyota-super-jeep-red", name: "Toyota Super Jeep - Red", color: "Red", hex: "#D32F2F",
    images: ["toyota-super-jeep-red"],
    short: "Red Toyota Super Jeep with roof LED lights and big off-road tyres.",
    description: "The Toyota Super Jeep in bold red. 12V battery, roof LED lights, big off-road tyres and a parent remote — built for backyard adventures.",
    features: ["12V Battery", "Roof LED Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "toyota-police-jeep-red", name: "Toyota Police Jeep - Red", color: "Red", hex: "#C62828",
    images: ["toyota-police-jeep-red"], badge: "New",
    short: "Police-style Toyota jeep with flashing blue & red LED lights.",
    description: "On patrol! This Toyota police jeep has flashing blue and red police LED lights, a 12V battery, big off-road tyres and a parent remote — perfect for imaginative play.",
    features: ["Police LED Lights - Blue + Red", "12V Battery", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "police-jeep-silver", name: "Police Jeep - Silver", color: "Silver", hex: "#B8BCC2",
    images: ["police-jeep-silver"],
    short: "Silver police jeep with LED lights, siren and music system.",
    description: "Lights, siren, action! This silver police jeep features colourful police LED lights with siren sounds, a music system, 12V battery and parent remote.",
    features: ["Police LED Lights + Siren", "12V Battery", "Music System", "Parent Remote"],
  }),
  jeep({
    id: "big-foot-jeep-black", name: "Big Foot Jeep - Black", color: "Black", hex: "#1C1C1C",
    images: ["big-foot-jeep-black"], badge: "New",
    short: "2-seater Big Foot jeep — room for a friend!",
    description: "Double the fun with two seats! The Big Foot jeep has a 12V battery, LED lights and a parent remote control, so siblings and friends can ride together.",
    features: ["12V Battery", "2 Seats", "Parent Remote Control", "LED Lights"],
  }),
  jeep({
    id: "mini-jeep-grey", name: "Mini Jeep - Grey", color: "Grey", hex: "#6E737A",
    images: ["mini-jeep-grey-1", "mini-jeep-grey-2"],
    short: "Compact 12V jeep with roof LED lights and big off-road tyres.",
    description: "A compact, sporty jeep that's easy to handle. Features a 12V battery, roof LED lights, big off-road tyres and a parent remote.",
    features: ["12V Battery", "Roof LED Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),
  jeep({
    id: "jj80a-jeep-black", name: "JJ80A Jeep - Black", color: "Black", hex: "#1C1C1C",
    images: ["jj80a-jeep-black"], price: 37100,
    short: "Classic boxy JJ80A jeep with roof LED lights and off-road tyres.",
    description: "A classic boxy off-roader look with roof LED lights, big off-road tyres, a 12V battery and a parent remote.",
    features: ["12V Battery", "Roof LED Lights", "Big Off-Road Tyres", "Parent Remote"],
  }),

  /* ---------------- BIKES ---------------- */
  {
    id: "ego-dirt-bike",
    name: "EGO Dirt Bike",
    category: "bikes",
    price: 39100,
    age: "3 – 8 years",
    images: [IMG("ego-dirt-bike-blue")],
    colors: [{ name: "Blue", hex: "#1E50C8", img: 0 }],
    art: "bike", artColor: "#1E50C8",
    short: "Electric motocross bike with LED headlight and training wheels.",
    description: "Little riders will love this motocross-style electric dirt bike. 12V battery, LED headlight and training wheels for confident, balanced riding. Suitable for ages 3–8.",
    features: ["12V Battery", "LED Headlight", "Training Wheels", "Age 3-8 Years"],
    specs: { "Battery": "12V", "Recommended age": "3 – 8 years", "Colour": "Blue" },
  },
  {
    id: "monkey-bike-yellow",
    name: "Monkey Bike - Yellow",
    category: "bikes",
    price: 19112,
    age: "2 – 7 years",
    images: [IMG("monkey-bike-yellow-1"), IMG("monkey-bike-yellow-2")],
    colors: [{ name: "Yellow", hex: "#F2C200", img: 0 }],
    art: "bike", artColor: "#F2C200",
    short: "3-wheel mini bike with LED headlight — safe and stable.",
    description: "A cute mini bike with 3 wheels for safe balance. LED headlight, brown leather seat and a 12V battery. Perfect for ages 2–7.",
    features: ["3 Wheels - Safe Balance", "LED Headlight", "Brown Leather Seat", "12V Battery", "Age 2-7 Years"],
    specs: { "Battery": "12V", "Wheels": "3", "Recommended age": "2 – 7 years", "Colour": "Yellow" },
  },
  {
    id: "cafe-racer-bike-white",
    name: "Cafe Racer Bike - White",
    category: "bikes",
    price: 49999,
    age: "2 – 7 years",
    badge: "New",
    images: [IMG("cafe-racer-bike-white")],
    colors: [{ name: "White", hex: "#F3EFE6", img: 0 }],
    art: "bike", artColor: "#F3EFE6",
    short: "Vintage cafe-racer style 3-wheel bike with LED headlight.",
    description: "Classic cafe-racer looks for little riders. 3 wheels for safe balance, LED headlight and a 12V battery. Suitable for ages 2–7.",
    features: ["3 Wheels - Safe Balance", "LED Headlight", "12V Battery", "Age 2-7 Years"],
    specs: { "Battery": "12V", "Wheels": "3", "Recommended age": "2 – 7 years", "Colour": "White" },
  },

  /* ---------------- SCOOTERS ---------------- */
  {
    id: "classic-vespa-scooter-98",
    name: "Classic Vespa Scooter 98",
    category: "scooters",
    price: 29811,
    age: "2 – 6 years",
    badge: "New",
    images: [IMG("classic-vespa-scooter-98")],
    colors: [{ name: "Cream", hex: "#EADFC8", img: 0 }],
    art: "scooter", artColor: "#EADFC8",
    short: "Retro Vespa-style ride-on scooter with music, lights and backrest.",
    description: "Timeless Vespa style made for kids. 12V battery, music and lights, and a comfy backrest seat. Suitable for ages 2–6.",
    features: ["12V Battery", "Music + Lights", "Backrest Seat", "Age 2-6 Years"],
    specs: { "Battery": "12V", "Recommended age": "2 – 6 years", "Colour": "Cream" },
  },
];

/* ---------- helpers ---------- */
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
export const formatPrice = (n) => (n == null ? "Ask for price" : "Rs. " + n.toLocaleString("en-PK"));
