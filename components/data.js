export const deals = [
  {
    id: "d1",
    name: "Everyday Banana Fibre Tote",
    price: 899,
    old: 1299,
    off: 31,
    img: "tote",
  },
  {
    id: "d2",
    name: "Handwoven Storage Basket",
    price: 649,
    old: 899,
    off: 28,
    img: "basket-new",
  },
  {
    id: "d3",
    name: "Rustic Table Mat",
    price: 499,
    old: 699,
    off: 29,
    img: "table-mat",
    rating: 4.8,
  },
  {
    id: "d4",
    name: "Eco Woven Sling",
    price: 1099,
    old: 1499,
    off: 27,
    img: "sling",
  },
  {
    id: "d5",
    name: "Natural Placemat Set",
    price: 399,
    old: 599,
    off: 33,
    img: "mat-new",
  },
<<<<<<< HEAD
  {
    id: "d6",
    name: "tote with Banana Fibre",
    price: 399,
    old: 599,
    off: 33,
    img: "tote",
  },
=======
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
];
export const categories = [
  { n: "Bags", s: "Carry nature", img: "bags" },
  { n: "Mats", s: "Natural living", img: "mats" },
  { n: "Décor", s: "Style your space", img: "decor" },
  {
    n: "Fabrics",
    s: "Feel the texture",
    img: "fabrics",
  },
  { n: "Yarn", s: "Craft naturally", img: "yarn" },
  {
    n: "Stationery",
    s: "Write sustainably",
    img: "stationery",
  },
];
export const best = [
  {
    id: "b1",
    name: "Everyday Banana Fibre Tote",
    price: 899,
    old: 1299,
    off: 31,
    rating: 4.8,
    reviews: 128,
    img: "tote",
  },
  {
    id: "b2",
    name: "Natural Storage Basket",
    price: 649,
    old: 899,
    off: 28,
    rating: 4.7,
    reviews: 96,
    img: "storage-basket",
  },
  {
    id: "b3",
    name: "Banana Fibre Coaster Set",
    price: 299,
    old: 449,
    off: 33,
    rating: 4.5,
    reviews: 41,
    img: "coaster-set",
  },
  {
    id: "b4",
    name: "Decorative Tray",
    price: 549,
    old: 799,
    off: 31,
    rating: 4.8,
    reviews: 54,
    img: "tray",
  },
];
<<<<<<< HEAD
export const arrivals = [
  { image: "basket-new.jpg", name: "Handwoven Basket" },
  { image: "macrame.jpg", name: "Macrame Wall Hanging" },
  { image: "storage-basket.jpg", name: "Storage Basket" },
  { image: "tray.jpg", name: "Serving Tray" },
  { image: "handbag-new.jpg", name: "Handcrafted Handbag" },
  { image: "mat-new.jpg", name: "Woven Mat" },
  { image: "coaster-set.jpg", name: "Coaster Set" },
];
=======
export const arrivals = ["basket-new.jpg", "macrame.jpg", "storage-basket.jpg", "tray.jpg", "handbag-new.jpg","mat-new.jpg","coaster-set.jpg"];

>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
export const reviews = [
  {
    n: "Raju C",
    t: "“Beautiful quality and eco-friendly. Absolutely loved it!”",
    img: "raju",
  },
  {
    n: "Ravi N",
    t: "“Perfect for a sustainable living. Highly recommended!”",
    img: "raju",
  },
  {
    n: "Vedha N",
    t: "“Stylish, durable and truly natural.”",
    img: "vedha",
  },
  {
    n: "Selvi S",
    t: "“The craftsmanship is wonderful. Will buy again!”",
    img: "vedha",
  },
];
<<<<<<< HEAD

/* =====================================================
   NEW: helpers (ProductCard um product page um use pannum)
===================================================== */

// Image path normalize (ProductCard la irundha adhey function, ippo shared)
export const imgSrc = (img) => {
  if (!img) return "/placeholder.svg";

  let s = img.replace(/^\/?public\//, "/");

  if (!s.startsWith("/") && !/^https?:/.test(s)) {
    s = `/products/${s}`;
  }

  if (!/\.(jpe?g|png|webp|avif|svg)$/i.test(s)) {
    s += ".jpg";
  }

  return s;
};

// deals + best rendum serthu oru list
export const allProducts = [...deals, ...best];

export const getProductById = (id) =>
  allProducts.find((p) => String(p.id) === String(id));
=======
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
