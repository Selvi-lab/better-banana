"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportWidget from "@/components/SupportWidget";
import { Heart, Star } from "@/components/Icons";
import { useStore } from "@/components/Store";
import { useAuth } from "@/components/Auth";
import { getProductById, imgSrc } from "@/components/data";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { wishlist, toggleWish, addToCart } = useStore();
  const { user, ready, requireAuth } = useAuth();

  const p = getProductById(id);

  if (!p) {
    return (
      <>
        <TopBar />
        <Header />
        <main className="container-x py-20 text-center">
          <h1 className="section-title">Product not found</h1>
          <Link href="/" className="mt-4 inline-block font-semibold text-gold">
            ← Back to home
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const price = Number(p.price || 0);
  const oldPrice = Number(p.old || 0);
  const liked = wishlist.includes(p.id);

  /* ---------- LOGIN GUARDED ACTIONS ---------- */
  const handleAddToCart = () => requireAuth(() => addToCart(p), "cart");

  const handleBuyNow = () =>
    requireAuth(() => {
      addToCart(p);
      router.push("/checkout"); // unga checkout/cart path ku maathunga
    }, "buy");

  const handleWishlist = () => requireAuth(() => toggleWish(p.id), "wishlist");

  return (
    <>
      <TopBar />
      <Header />

      <main className="container-x py-8 sm:py-12">
        <Link href="/" className="text-sm font-semibold text-forest-dark/70 hover:text-forest-dark">
          ← Back to shop
        </Link>

        <div className="mt-5 grid gap-8 md:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl bg-cream">
            <img
              src={imgSrc(p.img)}
              alt={p.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/placeholder.svg";
              }}
              className="h-full max-h-[480px] w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-forest-dark sm:text-3xl">{p.name}</h1>

            {p.rating && (
              <div className="mt-2 flex items-center gap-1 text-sm text-forest-dark/70">
                <span className="flex text-gold">
                  <Star />
                </span>
                {p.rating}
                {p.reviews && <span>({p.reviews} reviews)</span>}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-forest-dark">
                ₹{price.toLocaleString("en-IN")}
              </span>
              {oldPrice > price && (
                <span className="text-lg text-forest-dark/50 line-through">
                  ₹{oldPrice.toLocaleString("en-IN")}
                </span>
              )}
              {p.off && (
                <span className="rounded bg-sage px-2 py-1 text-xs font-bold text-forest">
                  {p.off}% OFF
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-forest-dark/80">
              Handmade from natural banana fibre by our artisans. Eco-friendly,
              durable and beautifully crafted.
            </p>

            {/* Guest notice */}
            {ready && !user && (
              <div className="mt-5 rounded-lg bg-cream px-4 py-3 text-sm text-forest-dark">
                🔒 Cart ku add panna / buy panna{" "}
                <Link
                  href={`/login?next=${encodeURIComponent(`/product/${p.id}`)}`}
                  className="font-bold text-gold underline"
                >
                  login
                </Link>{" "}
                pannunga.
              </div>
            )}

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="rounded-lg border-2 border-forest-dark px-6 py-3 font-semibold text-forest-dark transition hover:bg-forest-dark hover:text-white"
              >
                Add to cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="rounded-lg bg-forest-dark px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Buy now
              </button>

              <button
                type="button"
                aria-label="Toggle wishlist"
                onClick={handleWishlist}
                className={`rounded-lg border border-forest/20 px-4 py-3 ${
                  liked ? "text-red-500" : "text-forest/50"
                }`}
              >
                <Heart className="h-5 w-5" filled={liked} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <SupportWidget />
    </>
  );
}
