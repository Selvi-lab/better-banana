
"use client";

<<<<<<< HEAD
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Star } from "./Icons";
import { useStore } from "./Store";
import { useAuth } from "./Auth";
import { imgSrc } from "./data";

export default function ProductCard({ p, compact = false }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const { requireAuth } = useAuth();
  const router = useRouter();

  const liked = wishlist.includes(p.id);

  const price = Number(p.price || 0);
  const oldPrice = Number(p.old || 0);
  const href = `/product/${p.id}`;

  const handleAddToCart = () =>
    requireAuth(() => addToCart(p), "cart");

  const handleBuyNow = () =>
    requireAuth(() => {
      addToCart(p);
      router.push("/checkout");
    }, "buy");

  const handleWishlist = () =>
    requireAuth(() => toggleWish(p.id), "wishlist");

  return (
    <article
      className={`
        product-card group relative flex items-center
        overflow-hidden rounded-xl bg-white
        shadow-[0_2px_10px_rgba(24,61,43,0.08)]
        transition-all duration-300
        hover:shadow-[0_7px_18px_rgba(24,61,43,0.13)]
        ${compact
          ? "min-h-[106px] w-full min-w-0 gap-2 p-2 sm:min-h-[116px] sm:gap-3 sm:p-2.5"
          : "h-[175px] w-[290px] min-w-[255px] shrink-0 snap-start gap-3 p-2"
        }
      `}
    >
      {/* Product Image */}
      <Link
        href={href}
        aria-label={`View ${p.name}`}
        className={`
          product-card-image block shrink-0 overflow-hidden
          rounded-lg bg-cream
          ${compact
            ? "h-[88px] w-[88px] sm:h-[96px] sm:w-[96px]"
            : "h-[100px] w-[100px]"
          }
        `}
      >
        <img
          src={imgSrc(p.img)}
          alt={p.name || "Banana fibre product"}
=======
import { Heart, Star } from "./Icons";
import { useStore } from "./Store";

const imgSrc = (img) => {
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

export default function ProductCard({ p, compact = false }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const liked = wishlist.includes(p.id);

  return (
    <article
      className={`card group relative flex h-[175px] items-center gap-3 overflow-hidden rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-4 sm:p-5 ${
        compact
          ? "mx-auto w-full min-w-0 max-w-[600px]"
          : "w-[290px] min-w-[255px] shrink-0 snap-start"
      }`}
    >
      {/* Product Image */}
      <div className="h-[105px] w-[105px] shrink-0 overflow-hidden rounded-xl bg-cream sm:h-[120px] sm:w-[120px]">
        <img
          src={imgSrc(p.img)}
          alt={p.name}
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder.svg";
          }}
<<<<<<< HEAD
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Product Details */}
      <div
        className={`
          product-card-details min-w-0 flex-1
          ${compact ? "pr-5" : "pr-5"}
        `}
      >
        <Link href={href}>
          <h3
            className={`
              line-clamp-2 font-semibold leading-snug
              text-forest-dark hover:underline
              ${compact
                ? "text-[11px] sm:text-xs lg:text-sm"
                : "text-xs sm:text-base"
              }
            `}
          >
            {p.name}
          </h3>
        </Link>

        {/* Rating */}
        {p.rating && (
          <div className="mt-1 flex items-center gap-1 text-[10px] text-forest-dark/70 sm:text-xs">
            <span className="flex shrink-0 text-gold">
              <Star />
            </span>
            <span>{p.rating}</span>
=======
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Details */}
      <div className="min-w-0 flex-1 pr-4">
        <h3 className="line-clamp-3 text-[13px] font-semibold leading-snug text-forest-dark sm:text-base">
          {p.name}
        </h3>

        {p.rating && (
          <div className="mt-1 flex items-center gap-1 text-xs text-forest-dark/70">
            <span className="flex text-gold">
              <Star />
            </span>
            {p.rating}
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
            {p.reviews && <span>({p.reviews})</span>}
          </div>
        )}

<<<<<<< HEAD
        {/* Price and Discount */}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={`
              whitespace-nowrap font-bold text-forest-dark
              ${compact ? "text-sm sm:text-base" : "text-base"}
            `}
          >
            ₹{price.toLocaleString("en-IN")}
          </span>

          {oldPrice > price && (
            <span className="whitespace-nowrap text-[9px] text-forest-dark/50 line-through sm:text-xs">
              ₹{oldPrice.toLocaleString("en-IN")}
            </span>
          )}

          {p.off && (
            <span className="whitespace-nowrap rounded bg-sage/40 px-1.5 py-0.5 text-[9px] font-bold text-forest sm:text-[10px]">
              {p.off}% OFF
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={handleAddToCart}
            className="whitespace-nowrap text-[10px] font-semibold text-gold transition hover:text-forest-dark sm:text-xs"
          >
            + Add to cart
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="whitespace-nowrap rounded bg-forest-dark px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-forest sm:text-xs"
          >
            Buy now
          </button>
        </div>
=======
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-base font-bold text-forest-dark">
            ₹{p.price.toLocaleString("en-IN")}
          </span>

          <span className="text-xs text-forest-dark/50 line-through">
            ₹{p.old.toLocaleString("en-IN")}
          </span>

          <span className="rounded bg-sage px-1.5 py-0.5 text-[10px] font-bold text-forest">
            {p.off}% OFF
          </span>
        </div>

        <button
          onClick={addToCart}
          className="mt-2 text-xs font-semibold text-gold transition hover:text-forest-dark"
        >
          + Add to cart
        </button>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
      </div>

      {/* Wishlist */}
      <button
<<<<<<< HEAD
        type="button"
        aria-label="Toggle wishlist"
        onClick={handleWishlist}
        className={`
          absolute right-2 top-2 z-10
          transition hover:scale-110
          ${liked ? "text-red-500" : "text-forest/40"}
        `}
=======
        aria-label="Wishlist"
        onClick={() => toggleWish(p.id)}
        className={`absolute right-3 top-3 transition hover:scale-125 ${
          liked ? "text-red-500" : "text-forest/40"
        }`}
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
      >
        <span
          key={String(liked)}
          className={liked ? "inline-block animate-pop" : ""}
        >
<<<<<<< HEAD
          <Heart
            className="h-4 w-4 sm:h-5 sm:w-5"
            filled={liked}
          />
=======
          <Heart className="h-5 w-5" filled={liked} />
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
        </span>
      </button>
    </article>
  );
}
