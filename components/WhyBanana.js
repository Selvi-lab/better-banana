
import Reveal from "./Reveal";
import { Leaf, LeafLogo, Hands, Recycle, People } from "./Icons";

const items = [
  [LeafLogo, "Eco-Friendly", "Gentle on Earth"],
  [Hands, "Handmade", "Supports Artisans"],
  [Recycle, "Biodegradable", "Returns to Nature"],
  [People, "Supports Rural", "Empowerment"],
];

export default function WhyBanana() {
  return (
    <section className="container-x py-3 sm:py-6 lg:py-12">
      <Reveal
        wipe
        className="
          relative overflow-hidden rounded-xl
          border border-[#E9DFC9]
          bg-[#F5EBD7]
          shadow-[0_5px_20px_rgba(90,75,45,0.14)]
          lg:rounded-2xl
          lg:shadow-[0_10px_30px_rgba(90,75,45,0.16)]
        "
      >
        <div className="relative lg:aspect-[1670/941]">

          {/* Background Image */}
          <img
            src="/banners/fibre-process.png"
            alt="Banana fibre production process"
            className="
              relative block
              h-auto w-full
              object-contain
              select-none
              lg:absolute lg:inset-0
              lg:h-full
              lg:object-cover
              lg:object-center
            "
            draggable={false}
          />

          {/* Desktop Cream Overlay */}
          <div
            className="
              pointer-events-none
              absolute inset-0 hidden
              bg-gradient-to-t
              from-[#F5EBD7]/95
              via-[#F5EBD7]/55
              to-[#F5EBD7]/10
              lg:block
            "
          />

          {/* Decorative Leaves */}
          <Leaf
            className="
              pointer-events-none
              absolute bottom-12 left-0
              hidden h-20 w-20
              -rotate-45 text-forest/50
              lg:block
            "
          />

          <Leaf
            className="
              pointer-events-none
              absolute bottom-10 right-0
              hidden h-20 w-20
              rotate-45 text-forest/50
              lg:block
            "
          />

          {/* Main Content */}
          <div
            className="
              relative
              flex flex-col items-center
              bg-[#F5EBD7]
              px-3 py-3

              sm:px-5 sm:py-5

              lg:absolute lg:inset-x-0
              lg:bottom-0
              lg:flex-row
              lg:items-center
              lg:bg-transparent
              lg:px-10
              lg:pb-12 lg:pt-16
            "
          >

            {/* Heading */}
            <div
              className="
                relative z-10
                mb-3 w-full
                text-center

                sm:mb-5

                lg:mb-0
                lg:w-[34%]
                lg:pl-4
                lg:text-left
              "
            >
              <h2
                className="
                  font-serif
                  text-xl font-bold
                  leading-tight
                  text-forest

                  sm:text-2xl
                  md:text-4xl
                  lg:text-5xl
                "
              >
                Why Banana Fiber?
              </h2>

              <p
                className="
                  mt-1
                  text-[9px]
                  leading-relaxed
                  text-forest-dark/85
                  sm:text-xs
                  lg:text-sm
                "
              >
                A sustainable choice for a better tomorrow
              </p>
            </div>

            {/* Features Grid */}
            <div
              className="
                relative z-10
                grid w-full
                grid-cols-2
                gap-x-1
                gap-y-1

                sm:grid-cols-4
                sm:gap-y-2

                lg:flex-1
                lg:gap-0
                lg:px-3
              "
            >
              {items.map(([Icon, title, subtitle], index) => (
                <Reveal
                  key={title}
                  v="zoom"
                  delay={200 + index * 100}
                  className={`
                    flex flex-col
                    items-center justify-center
                    px-1.5 py-1
                    text-center
                    border-forest/15

                    ${index % 2 === 0 ? "border-r" : "border-r-0"}

                    ${index < 2 ? "border-b sm:border-b-0" : ""}

                    sm:border-r
                    sm:border-b-0
                    sm:last:border-r-0

                    lg:border-r
                    lg:border-forest/25
                    lg:last:border-r-0
                  `}
                >

                  {/* Icon */}
                  <div
                    className="
                      mb-0.5
                      grid h-7 w-7
                      place-items-center
                      text-forest
                      transition-all duration-500
                      hover:scale-110
                      hover:rotate-12

                      sm:h-9 sm:w-9
                      lg:h-11 lg:w-11
                    "
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8" />
                  </div>

                  {/* Title */}
                  <h3
                    className="
                      text-[10px]
                      font-bold
                      leading-tight
                      text-forest-dark
                      sm:text-xs
                      lg:text-sm
                    "
                  >
                    {title}
                  </h3>

                  {/* Description */}
                  <p
                    className="
                      mt-0.5
                      text-[8px]
                      leading-tight
                      text-forest-dark/80
                      sm:text-[10px]
                      lg:text-xs
                    "
                  >
                    {subtitle}
                  </p>

                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
