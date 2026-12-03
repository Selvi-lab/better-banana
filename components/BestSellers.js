
import Reveal from "./Reveal";
import ProductCard from "./ProductCard";
import { best } from "./data";

export default function BestSellers() {
  return (
<<<<<<< HEAD
    <section className="container-x w-full py-8 sm:py-12">

      {/* Heading */}
      <div className="mb-6 flex w-full flex-col items-center text-center lg:mb-8">
=======
    <section className="container-x w-full py-10 sm:py-12">

      {/* Heading */}
      <div className="mb-6 flex w-full flex-col items-center text-center lg:mb-8 lg:items-start lg:text-left">
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
        <Reveal v="center">
          <h2 className="section-title">
            Best Sellers
          </h2>

          <p className="mt-2 text-sm text-forest-dark/90 sm:text-base">
            Loved by our customers
          </p>
        </Reveal>
      </div>

<<<<<<< HEAD
      {/* Responsive Product Grid */}
      <div className="
        mx-auto grid w-full min-w-0
        grid-cols-1
        gap-3
        sm:grid-cols-2 sm:gap-4
        xl:grid-cols-4 xl:gap-5
      ">
=======
      {/* Product Grid */}
      <div className="mx-auto grid w-full grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
        {best.map((p, i) => (
          <Reveal
            key={p.id}
            v="up"
            delay={i * 110}
<<<<<<< HEAD
            className="w-full min-w-0"
=======
            className="w-full"
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
          >
            <ProductCard p={p} compact />
          </Reveal>
        ))}
<<<<<<< HEAD
      </div>

=======

      </div>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
    </section>
  );
}
