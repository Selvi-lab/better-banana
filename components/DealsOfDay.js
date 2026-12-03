
"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { deals } from "./data";

function useCountdown(start = 8 * 3600 + 42 * 60 + 15) {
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

      </div>
    </section>
  );
}
