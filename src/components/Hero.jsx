import { Link } from "react-router-dom";
import mobileHallImg from "../assets/gallery/event-1.jpg";
import heroImg from "../assets/hero2.png";
import logoImg from "../assets/logo.jpg";

const Hero = () => {
  const scrollToNext = () => {
    const heroEl = document.getElementById("home");
    if (heroEl?.nextElementSibling) {
      heroEl.nextElementSibling.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      aria-label="Luxe Affairs Hero"
      className="relative min-h-dvh w-full overflow-hidden bg-white md:h-dvh md:min-h-[600px]"
    >
      {/* Desktop background photo aligned below the floating navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-[62px] bottom-0 hidden md:block">
        <img
          src={heroImg}
          alt="Luxe Affairs luxury event hall"
          draggable={false}
          className="hero-bg-img h-full w-full select-none"
        />
      </div>

      {/* Mobile soft-blended ballroom photo on the right + bottom navy/gold wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      >
        {/* Softly framed ballroom photo showing chandelier & floral centerpiece */}
        <div className="absolute top-[52px] right-0 bottom-[70px] w-[76%]">
          <img
            src={mobileHallImg}
            alt=""
            draggable={false}
            className="h-full w-full select-none object-cover object-[28%_center]"
          />
          {/* Smooth left-to-right white fade so left text sits on pure white */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 via-[38%] to-transparent" />
          {/* Gentle top fade under mobile header */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/25 via-[22%] to-transparent" />
          {/* Gentle bottom fade into the wave */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/75 to-transparent" />
        </div>

        {/* Bottom Gold & Deep Midnight Navy Wave */}
        <svg
          viewBox="0 0 390 160"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[140px] w-full"
        >
          <defs>
            <linearGradient
              id="mobileBottomGold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#E4BB5A" />
              <stop offset="45%" stopColor="#F4DA8A" />
              <stop offset="78%" stopColor="#C8912B" />
              <stop offset="100%" stopColor="#E8C260" />
            </linearGradient>
            <linearGradient
              id="mobileBottomNavy"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#091934" />
              <stop offset="100%" stopColor="#050D1D" />
            </linearGradient>
          </defs>

          {/* Upper gold wave crest */}
          <path
            d="M 0 66 C 95 26, 200 116, 390 42 L 390 160 L 0 160 Z"
            fill="url(#mobileBottomGold)"
          />

          {/* Soft ivory/gold secondary ribbon on right */}
          <path
            d="M 0 76 C 102 36, 212 132, 390 72 L 390 160 L 0 160 Z"
            fill="#FBF5E6"
            opacity="0.92"
          />
          <path
            d="M 0 78 C 100 38, 210 132, 390 82 L 390 160 L 0 160 Z"
            fill="url(#mobileBottomGold)"
            opacity="0.55"
          />

          {/* Deep Midnight Navy foreground wave */}
          <path
            d="M 0 74 C 108 42, 224 146, 390 132 L 390 160 L 0 160 Z"
            fill="url(#mobileBottomNavy)"
          />
          <path
            d="M 0 98 C 110 74, 215 148, 390 144 L 390 160 L 0 160 Z"
            fill="#0D2244"
            opacity="0.55"
          />
        </svg>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex min-h-dvh w-full flex-col px-5 pt-[88px] pb-28 sm:px-8 md:h-full md:min-h-0 md:w-[54%] md:pt-[70px] md:pr-2 md:pb-6 md:pl-10 lg:pl-12 xl:pl-16">
        <div className="my-auto flex w-full flex-col">
          {/* Brand Logo (Desktop only — mobile already shows logo in top header) */}
          <div className="mb-2.5 hidden justify-center sm:mb-3 md:flex md:max-w-[92%] lg:mb-4">
            <img
              src={logoImg}
              alt="Luxe Affairs — Corporate Events & MICE — Inspire | Create | Celebrate"
              draggable={false}
              className="h-auto w-[180px] select-none mix-blend-multiply sm:w-[215px] md:w-[190px] lg:w-[235px] xl:w-[270px]"
            />
          </div>

          {/* Subtle top gold hairline accent on mobile */}
          <div
            aria-hidden="true"
            className="mb-4 h-[1.5px] w-28 bg-gradient-to-r from-[#C69335]/30 via-[#C69335] to-transparent md:hidden"
          />

          {/* Editorial Serif Headline */}
          <h1 className="font-editorial max-w-[78%] text-[clamp(2.25rem,9.8vw,3.1rem)] font-extrabold leading-[1.02] tracking-[-0.025em] md:max-w-none md:text-[clamp(2.35rem,4.55vw,5.15rem)]">
            <span className="block text-[#08172E] md:whitespace-nowrap">
              <span className="block md:inline">Exceptional </span>
              <span className="block md:inline">Events.</span>
            </span>
            <span className="block bg-gradient-to-r from-[#9C6C1B] via-[#CFA040] to-[#E9C96F] bg-clip-text text-transparent md:whitespace-nowrap">
              <span className="block md:inline">Seamlessly </span>
              <span className="block md:inline">Executed.</span>
            </span>
          </h1>

          {/* Gold Accent Rule */}
          <div
            aria-hidden="true"
            className="mt-3 mb-4 h-[4px] w-20 rounded-full bg-gradient-to-r from-[#C69335] via-[#F2D582] to-[#C69335] sm:w-28 lg:w-36"
          />

          {/* Supporting Copy */}
          <div className="max-w-[72%] space-y-2.5 text-[0.9rem] leading-[1.48] sm:text-[1rem] md:max-w-[590px] md:text-[clamp(0.86rem,1.12vw,1.14rem)] md:leading-[1.52] lg:space-y-3">
            <p className="font-medium text-[#111827] md:font-semibold">
              We transform business objectives into meaningful event experiences{" "}
              <br className="hidden xl:inline" />
              through creative thinking, structured planning and professional
              execution.
            </p>
            <p className="hidden font-normal text-[#374151] md:block">
              From corporate conferences to milestone celebrations,{" "}
              <br className="hidden xl:inline" />
              Luxe Affairs brings every detail together with purpose, precision
              and passion.
            </p>
          </div>

          {/* CTA Pill Button */}
          <div className="mt-6 flex justify-start md:mt-6 lg:mt-7">
            <Link
              to="/contact"
              className="group inline-flex max-w-full items-center gap-3 rounded-full border border-[#C99430]/55 bg-gradient-to-r from-[#E3BA59] via-[#F6DF9A] to-[#D6A43E] py-2 pr-2 pl-5 text-[0.84rem] font-semibold whitespace-nowrap text-[#0A1628] shadow-[0_8px_22px_rgba(198,147,53,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(198,147,53,0.42)] sm:gap-4 sm:py-2.5 sm:pr-2.5 sm:pl-7 sm:text-[0.96rem] lg:text-[1.04rem]"
            >
              <span>Let’s Create Your Next Experience.</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A1931] text-[#F1D483] transition-transform duration-300 group-hover:translate-x-0.5 sm:h-9 sm:w-9">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Scroll-Down Indicator sitting cleanly above bottom wave */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        className="absolute bottom-[98px] left-1/2 z-20 flex h-8 w-8 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C89535]/65 bg-white/95 text-[#9E6E1E] shadow-sm transition-transform hover:translate-y-0.5 md:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </section>
  );
};

export default Hero;
