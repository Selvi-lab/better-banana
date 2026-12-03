<<<<<<< HEAD

import Reveal from "./Reveal";
=======
import Reveal from "./Reveal";
import Carousel from "./Carousel";
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
import { Star } from "./Icons";
import { reviews } from "./data";

export default function Testimonials() {
<<<<<<< HEAD
  // Duplicate reviews for seamless infinite scrolling
  const scrollingReviews = [...reviews, ...reviews];

  return (
    <section className="testimonials-section overflow-hidden py-16 sm:py-20">
      <div className="container-x">

        {/* Section Heading */}
        <Reveal v="up">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Customer Stories
            </span>

            <h2 className="mt-3 font-serif text-3xl font-bold text-forest-dark sm:text-4xl">
              What Our Customers Say
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-forest-dark/70">
              Real experiences from people who love our natural,
              handmade banana fibre products.
            </p>
          </div>
        </Reveal>

        {/* Review Cards - Automatic Scroll */}
        <Reveal v="up" delay={150}>
          <div className="testimonial-marquee">
            <div className="testimonial-track">

              {scrollingReviews.map((r, index) => (
                <div
                  key={`${r.n}-${index}`}
                  className="testimonial-card"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={`/images/${r.img}.jpg`}
                      alt={r.n}
                      className="h-14 w-14 shrink-0 rounded-full object-cover"
                    />

                    <div>
                      <p className="font-semibold text-forest-dark">
                        {r.n}
                      </p>

                      <div className="mt-1 flex gap-0.5 text-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-forest-dark/80">
                    "{r.t}"
                  </p>

                  <div className="mt-4 border-t border-forest-dark/10 pt-3">
                    <span className="text-xs font-medium text-green-700">
                      ✓ Verified Customer
                    </span>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </Reveal>

=======
  return (
    <section className="container-x py-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <Reveal v="left" className="shrink-0 lg:w-[150px]">
          <h2 className="font-serif text-lg font-bold leading-tight text-forest-dark">
            What Our Customers Say
          </h2>
        </Reveal>
        <Reveal v="up" delay={120} className="min-w-0 flex-1">
          <Carousel step={0.9}>
            {reviews.map((r) => (
              <div
                key={r.n + r.t}
                className="card flex w-[290px] shrink-0 snap-start items-center gap-3 p-2.5 sm:w-[calc(33.33%-8px)] sm:min-w-[260px]"
              >
                <img
                  src={`/images/${r.img}.jpg`}
                  alt={r.n}
                  className="h-[62px] w-[62px] shrink-0 rounded-md object-cover"
                />
                <div>
                  <div className="flex gap-0.5 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-forest-dark">
                    {r.t}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-forest-dark/80">
                    {r.n}
                  </p>
                </div>
              </div>
            ))}
          </Carousel>
        </Reveal>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
      </div>
    </section>
  );
}
