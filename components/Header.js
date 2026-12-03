<<<<<<< HEAD

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, User, Heart, Cart } from "./Icons";
import { useStore } from "./Store";

// Category images
=======
"use client";
import { useEffect, useState } from "react";
import { Search, User, Heart, Cart, LeafLogo } from "./Icons";
import { useStore } from "./Store";

// image files ah /public/categories/ folder la podunga
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
const nav = [
  { name: "Bags", img: "/categories/bags.jpg" },
  { name: "Mats", img: "/categories/mats.jpg" },
  { name: "Décor", img: "/categories/decor.jpg" },
  { name: "Fabrics", img: "/categories/fabrics.jpg" },
  { name: "Yarn", img: "/categories/yarn.jpg" },
  { name: "Stationery", img: "/categories/stationery.jpg" },
];

export default function Header() {
  const { wishlist, cart } = useStore();
<<<<<<< HEAD

=======
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
  const [stuck, setStuck] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState("Bags");

<<<<<<< HEAD
  // Location states
  const [showLocation, setShowLocation] = useState(false);
  const [location, setLocation] = useState("Select Location");
  const [locationInput, setLocationInput] = useState("");

  useEffect(() => {
    const f = () => setStuck(window.scrollY > 40);

    f();
    window.addEventListener("scroll", f, { passive: true });

=======
  useEffect(() => {
    const f = () => setStuck(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
    return () => window.removeEventListener("scroll", f);
  }, []);

  const badge =
    "absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-white";

<<<<<<< HEAD
  const handleLocation = (e) => {
    e.preventDefault();

    if (!locationInput.trim()) return;

    setLocation(locationInput.trim());
    setShowLocation(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-cream/95 backdrop-blur transition-shadow duration-300 ${
        stuck ? "shadow-md" : ""
      }`}
    >
      {/* MAIN HEADER */}
      <div className="container-x flex items-center gap-4 py-3 md:gap-8">

        {/* LOGO */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-forest bg-white text-forest transition-transform duration-500 hover:rotate-[360deg]">
            <img
              className="h-6 w-6"
              src="/banners/logo.png"
              alt="logo"
            />
          </span>

          <span className="leading-none">
            <span className="block font-serif text-[23px] font-bold tracking-wide text-forest">
              BANANA FIBRE
            </span>

            <span className="block text-[8px] font-semibold tracking-[.2em] text-forest-light">
              NATURE IN EVERY THREAD
            </span>
          </span>
        </Link>

        {/* SEARCH */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative mx-auto hidden max-w-[400px] flex-1 sm:block"
        >
=======
  return (
    <header className={`sticky top-0 z-50 bg-cream/95 backdrop-blur transition-shadow duration-300 ${stuck ? "shadow-md" : ""}`}>
      <div className="container-x flex items-center gap-4 py-3 md:gap-8">
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-forest bg-white text-forest transition-transform duration-500 hover:rotate-[360deg]">
            <LeafLogo className="h-7 w-7" />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-[26px] font-bold tracking-wide text-forest">BANANA FIBRE</span>
            <span className="block text-[8px] font-semibold tracking-[.2em] text-forest-light">NATURE IN EVERY THREAD</span>
          </span>
        </a>

        <form onSubmit={(e) => e.preventDefault()} className="relative mx-auto hidden max-w-[400px] flex-1 sm:block">
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for bags, home décor, accessories..."
            className="w-full rounded-full border border-forest/25 bg-white/80 py-2.5 pl-4 pr-10 text-xs outline-none transition focus:border-forest focus:shadow-[0_0_0_3px_rgba(27,82,51,.12)]"
          />
<<<<<<< HEAD

          <button
            type="submit"
            aria-label="Search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-forest"
          >
=======
          <button aria-label="Search" className="absolute right-3 top-1/2 -translate-y-1/2 text-forest">
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
            <Search className="h-4 w-4" />
          </button>
        </form>

<<<<<<< HEAD
        {/* HEADER ACTIONS */}
        <div className="ml-auto flex items-center gap-4 md:gap-5 text-xs font-medium text-forest">

          {/* LOCATION */}
          <div className="relative">

            <button
              type="button"
              onClick={() => setShowLocation(!showLocation)}
              className="flex items-center gap-1.5 transition hover:text-gold"
            >
              {/* Location SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              <span className="hidden sm:block text-left">
                <span className="block text-[9px] text-gray-500">
                  Deliver to
                </span>

                <span className="block max-w-[100px] truncate font-semibold">
                  {location}
                </span>
              </span>
            </button>

            {/* LOCATION DROPDOWN */}
            {showLocation && (
              <div className="absolute right-0 top-12 z-[100] w-[280px] rounded-xl border border-forest/10 bg-white p-5 shadow-xl">

                <h3 className="mb-1 text-sm font-bold text-forest">
                  Choose Your Location
                </h3>

                <p className="mb-4 text-[11px] text-gray-500">
                  Enter your city or delivery pincode.
                </p>

                <form onSubmit={handleLocation}>

                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    placeholder="Enter city or pincode"
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-xs outline-none transition focus:border-forest"
                  />

                  <button
                    type="submit"
                    className="mt-3 w-full rounded-lg bg-forest py-2.5 text-xs font-semibold text-white transition hover:bg-forest-light"
                  >
                    Apply Location
                  </button>

                </form>

                <button
                  type="button"
                  onClick={() => {
                    setLocation("Bengaluru");
                    setLocationInput("Bengaluru");
                    setShowLocation(false);
                  }}
                  className="mt-3 flex w-full items-center gap-2 text-xs font-medium text-forest hover:text-gold"
                >
                  <span>📍</span>
                  Use Bengaluru
                </button>

              </div>
            )}
          </div>

          {/* LOGIN */}
          <Link
            href="/login"
            className="hidden items-center gap-1.5 transition hover:text-gold md:flex"
          >
            <User className="h-5 w-5" />
            <span>Login</span>
          </Link>

          {/* WISHLIST */}
          <Link
            href="/wishlist"
            className="relative flex items-center gap-1.5 transition hover:text-gold"
          >
            <span className="relative">
              <Heart className="h-5 w-5" />

              {wishlist.length > 0 && (
                <span
                  key={wishlist.length}
                  className={`${badge} animate-pop`}
                >
                  {wishlist.length}
                </span>
              )}
            </span>

            <span className="hidden md:inline">Wishlist</span>
          </Link>

          {/* CART */}
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 transition hover:text-gold"
          >
            <span className="relative">
              <Cart className="h-5 w-5" />

              <span key={cart} className={`${badge} animate-pop`}>
                {cart}
              </span>
            </span>

            <span className="hidden md:inline">Cart</span>
          </Link>

        </div>
      </div>

      {/* CATEGORY NAVIGATION */}
      <nav className="container-x no-scrollbar flex justify-start gap-6 overflow-x-auto pb-3 pt-1 md:justify-center md:gap-8">

        {nav.map(({ name, img }) => {
          const isActive = active === name;

          return (
            <Link
              key={name}
              href={`/shop?category=${encodeURIComponent(name)}`}
              onClick={() => setActive(name)}
              className={`group flex shrink-0 items-center gap-2 text-sm font-medium transition-colors ${
                isActive
                  ? "text-forest"
                  : "text-forest-dark hover:text-forest"
=======
        <div className="ml-auto flex items-center gap-5 text-xs font-medium text-forest">
          <a href="#" className="hidden items-center gap-1.5 transition hover:text-gold md:flex">
            <User className="h-5 w-5" />Login
          </a>
          <a href="#" className="relative flex items-center gap-1.5 transition hover:text-gold">
            <span className="relative">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <span key={wishlist.length} className={`${badge} animate-pop`}>{wishlist.length}</span>}
            </span>
            <span className="hidden md:inline">Wishlist</span>
          </a>
          <a href="#" className="relative flex items-center gap-1.5 transition hover:text-gold">
            <span className="relative">
              <Cart className="h-5 w-5" />
              <span key={cart} className={`${badge} animate-pop`}>{cart}</span>
            </span>
            <span className="hidden md:inline">Cart</span>
          </a>
        </div>
      </div>

      {/* Category nav with thumbnail images */}
      <nav className="container-x no-scrollbar flex justify-start gap-6 overflow-x-auto pb-3 pt-1 md:justify-center md:gap-8">
        {nav.map(({ name, img }) => {
          const isActive = active === name;
          return (
            <a
              key={name}
              href="#"
              onClick={() => setActive(name)}
              className={`group flex shrink-0 items-center gap-2 text-sm font-medium transition-colors ${
                isActive ? "text-forest" : "text-forest-dark hover:text-forest"
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
              }`}
            >
              <img
                src={img}
                alt={name}
                width={32}
                height={32}
                loading="lazy"
                className="h-8 w-8 rounded-md object-cover ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110"
              />
<<<<<<< HEAD

              <span className="underline-grow">{name}</span>
            </Link>
          );
        })}

      </nav>
    </header>
  );
}
=======
              <span className="underline-grow">{name}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
