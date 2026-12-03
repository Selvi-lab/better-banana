import { arrivals } from "./data";

export default function NewArrivals() {
  return (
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