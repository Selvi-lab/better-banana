<<<<<<< HEAD
=======

import Reveal from "./Reveal";
import Carousel from "./Carousel";
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
import { arrivals } from "./data";

export default function NewArrivals() {
  return (
<<<<<<< HEAD
    <section className="new-arrivals-section py-10 sm:py-14">
      <div className="container-x">
        <div className="mb-7 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Just Arrived
          </span>
          <h2 className="section-title mt-2">New Arrivals</h2>
          <p className="mt-2 text-sm text-forest-dark/70">Fresh from our artisans</p>
        </div>

        <div className="new-arrivals-grid">
          {arrivals.map((a, i) => {
            const image = typeof a === "string" ? a : a.image;
            const name = typeof a === "string" ? image : a.name;

            return (
              <div
                key={`${image}-${i}`}
                className="new-arrival-item"
                style={{ position: "relative", overflow: "hidden" }}
              >
                <img
                  src={`/products/${image}`}
                  alt={name}
                  loading="lazy"
                  className="new-arrival-image"
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: "24px 10px 10px",
                    background: "linear-gradient(to top, rgba(0,0,0,.75), transparent)",
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 600,
                    textAlign: "center",
                    zIndex: 2,
                  }}
                >
                  {name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
=======
    <section className="container-x py-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <Reveal v="left" className="shrink-0 lg:w-[150px]">
          <h2 className="section-title">New Arrivals</h2>
          <p className="mt-1 text-xs text-forest-dark/80">
            Fresh from our artisans
          </p>
        </Reveal>
        <Reveal v="right" delay={120} className="min-w-0 flex-1">
          <Carousel left step={0.8}>
            {arrivals.map((a, i) => (
              <a
                key={a}
                href="#"
                className="card group relative h-[72px] w-[150px] shrink-0 snap-start overflow-hidden bg-white sm:h-[130px] sm:w-[calc(16.66%-10px)] sm:min-w-[130px]"
              >
                <img
                  src={`/products/${a}`}
                  alt={`New arrival ${i + 1}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-forest/0 transition group-hover:bg-forest/10" />
              </a>
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
