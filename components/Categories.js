
"use client";

import Reveal from "./Reveal";
import { categories } from "./data";

export default function Categories() {
  return (
    <section id="categories" className="categories-section">
      <div className="container-x">

        <div className="categories-layout">

          {/* LEFT SIDE - SECTION TITLE */}
          <div className="categories-heading">
            <Reveal v="left">
              <h2 className="categories-title">
                Shop by
                <br />
                Category
              </h2>

              <p className="categories-subtitle">
                Find your perfect match
              </p>
            </Reveal>
          </div>

          {/* RIGHT SIDE - CATEGORY CARDS */}
          <div className="categories-grid">

            {categories.map((c, i) => (
              <Reveal
                key={c.n}
                v="up"
                delay={i * 70}
                className="category-reveal"
              >
                <a
                  href="#"
                  className="category-card"
                  aria-label={`Explore ${c.n}`}
                >

                  {/* HEART ICON */}
                  <span className="category-heart">
                    ♡
                  </span>

                  {/* CATEGORY IMAGE */}
                  <div className="category-image-box">
                    <img
                      src={`/categories/${c.img}.jpg`}
                      alt={c.n}
                      className="category-image"
                      loading="lazy"
                    />
                  </div>

                  {/* CATEGORY DETAILS */}
                  <div className="category-content">

                    <h3>{c.n}</h3>

                    <p>{c.s}</p>

                  </div>

                </a>
              </Reveal>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
