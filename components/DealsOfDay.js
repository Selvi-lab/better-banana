<<<<<<< HEAD

"use client";

import { useEffect, useState } from "react";
=======
"use client";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import Carousel from "./Carousel";
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
import ProductCard from "./ProductCard";
import { deals } from "./data";

function useCountdown(start = 8 * 3600 + 42 * 60 + 15) {
<<<<<<< HEAD
  const [seconds, setSeconds] = useState(start);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(secs).padStart(2, "0"),
  };
}

export default function DealsOfDay() {
  const time = useCountdown();

  return (
    <section className="deals-section">
      <div className="container-x">

        {/* SECTION HEADER */}
        <div className="deals-header">

          <div className="deals-heading">
            <span className="deals-subtitle">
              LIMITED TIME OFFERS
            </span>

            <h2 className="deals-title">
              Deals of the Day
            </h2>

            <p className="deals-description">
              Grab your favourite handmade banana fibre products
              at special prices.
            </p>
          </div>

          {/* COUNTDOWN */}
          <div className="deals-countdown">

            <span className="countdown-label">
              Ending In
            </span>

            <div className="deals-timer">

              <div className="timer-box">
                <span>{time.hours}</span>
                <small>Hours</small>
              </div>

              <span className="timer-separator">:</span>

              <div className="timer-box">
                <span>{time.minutes}</span>
                <small>Minutes</small>
              </div>

              <span className="timer-separator">:</span>

              <div className="timer-box">
                <span>{time.seconds}</span>
                <small>Seconds</small>
              </div>

            </div>
          </div>

        </div>

        {/* ALL PRODUCTS GRID */}
        <div className="deals-grid">

          {deals && deals.length > 0 ? (
            deals.map((product, index) => (
              <div
                className="deals-product-item"
                key={product.id || product._id || index}
              >
                <ProductCard p={product} />
              </div>
            ))
          ) : (
            <p className="deals-empty">
              No deals available right now.
            </p>
          )}

        </div>

=======
  const [s, setS] = useState(start);
  useEffect(() => {
    const t = setInterval(() => setS((x) => (x > 0 ? x - 1 : start)), 1000);
    return () => clearInterval(t);
  }, [start]);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) =>
    String(n).padStart(2, "0"),
  );
}

export default function DealsOfDay() {
  const [h, m, s] = useCountdown();
  return (
    <section className="container-x py-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        <Reveal v="left" className="shrink-0 lg:w-[200px]">
          <h2 className="section-title">Deals of the Day</h2>
          <p className="mt-1 text-xs text-forest-dark/80">
            Grab these amazing offers!
          </p>
          <div className="mt-3 flex items-center gap-1.5">
            {[
              [h, "Hours"],
              [m, "Mins"],
              [s, "Secs"],
            ].map(([v, l], idx) => (
              <div key={l} className="flex items-center gap-1.5">
                <div className="w-[46px] rounded-md bg-forest py-1 text-center text-white shadow">
                  <div
                    key={v}
                    className="animate-pop font-serif text-lg font-bold leading-tight"
                  >
                    {v}
                  </div>
                  <div className="text-[8px]">{l}</div>
                </div>
                {idx < 2 && <span className="font-bold text-forest">.</span>}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal
          v="right"
          delay={150}
          className="min-w-0 flex-1 rounded-xl border border-forest/10 bg-white/60 px-3 py-2 shadow-sm"
        >
          <Carousel step={0.9}>
            {deals.map((d) => (
              <ProductCard key={d.id} p={d} />
            ))}
          </Carousel>
        </Reveal>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
      </div>
    </section>
  );
}
