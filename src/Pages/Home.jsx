import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import PlanEventBanner from "../components/PlanEventBanner";
import {
  ABOUT_CONTENT,
  APPROACH_STEPS,
  FOUNDER_CONTENT,
  PORTFOLIO_CONTENT,
  SERVICES_LIST,
  WHY_LUXE_AFFAIRS,
} from "../data/siteContent";

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <Hero />

      {/* About Us & Vision/Mission Preview — Warm Silk Ivory */}
      <section className="border-t border-[#D4A441]/25 bg-[#FBF8F2] py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[0.76rem] font-semibold tracking-[0.26em] text-[#9E6E1E] uppercase">
                About Us
              </p>
              <h2 className="font-editorial mt-2.5 text-[2.05rem] font-bold leading-[1.14] text-[#081324] sm:text-[2.7rem]">
                Purposeful Planning.{" "}
                <span className="text-gold-metallic italic">
                  Lasting Impact.
                </span>
              </h2>
              <div
                aria-hidden="true"
                className="bg-gold-metallic mt-4 mb-6 h-[3px] w-20 rounded-full"
              />
              <p className="text-[1.08rem] font-semibold leading-[1.7] text-[#081324]">
                {ABOUT_CONTENT.lead}
              </p>
              <p className="mt-4 text-[0.99rem] leading-[1.78] text-[#4A3A34]">
                {ABOUT_CONTENT.paragraphs[0]} {ABOUT_CONTENT.paragraphs[1]}
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#081324] bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-[#081324] shadow-sm transition-all duration-300 hover:bg-[#081324] hover:text-[#F1D483]"
              >
                <span>Explore About Us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid gap-5 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#D4A441]/30 bg-white p-7 shadow-[0_12px_32px_rgba(8,19,36,0.05)]">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <span className="text-[0.74rem] font-semibold tracking-[0.22em] text-[#9E6E1E] uppercase">
                  Our Vision
                </span>
                <p className="mt-3 text-[0.97rem] leading-[1.74] text-[#3B2D28]">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-[#D4A441]/40 bg-[#081324] p-7 text-white shadow-[0_18px_40px_rgba(8,19,36,0.18)]">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <span className="text-[0.74rem] font-semibold tracking-[0.22em] text-[#E8C872] uppercase">
                  Our Mission
                </span>
                <p className="mt-3 text-[0.97rem] leading-[1.74] text-[#E5DDD0]">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Overview — Midnight Royal Navy Showcase */}
      <section className="bg-luxe-navy-glow relative overflow-hidden py-18 text-white sm:py-22 lg:py-26">
        <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[0.76rem] font-semibold tracking-[0.26em] text-[#E8C872] uppercase">
                Our Services
              </p>
              <h2 className="font-editorial mt-2.5 text-[2.05rem] font-bold leading-[1.15] text-white sm:text-[2.7rem]">
                Integrated{" "}
                <span className="text-gold-champagne italic">
                  Event Solutions
                </span>
              </h2>
            </div>
            <Link
              to="/services"
              className="bg-gold-metallic inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-[0.9rem] font-semibold text-[#081324] shadow-[0_8px_22px_rgba(212,164,65,0.28)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span>View All Services</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4A441]/25 bg-[#0E1E36]/85 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E8C872]/65 hover:bg-[#122542] hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
              >
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
                />
                <div>
                  <span className="font-editorial text-gold-champagne text-[1.55rem] font-bold">
                    {service.number}
                  </span>
                  <h3 className="font-editorial mt-2 text-[1.42rem] font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.68] text-[#D8CFC0]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#D4A441]/20 pt-4 text-[0.87rem] text-[#EDE6DA]">
                    {service.items.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8C872]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/services#${service.id}`}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-[0.88rem] font-semibold text-[#E8C872] transition-colors group-hover:text-[#F5DC8E]"
                >
                  <span>Explore {service.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Luxe Affairs — Crisp Alabaster */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="text-[0.76rem] font-semibold tracking-[0.26em] text-[#9E6E1E] uppercase">
              Why Luxe Affairs?
            </p>
            <h2 className="font-editorial mt-2.5 text-[2rem] font-bold leading-[1.15] text-[#081324] sm:text-[2.6rem]">
              Clarity, Coordination &{" "}
              <span className="text-gold-metallic italic">Confidence</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LUXE_AFFAIRS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E5D7BC] bg-[#FBF8F2] p-7 transition-all duration-300 hover:border-[#C89535] hover:bg-white hover:shadow-[0_12px_28px_rgba(8,19,36,0.06)]"
              >
                <span className="font-editorial inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A441]/50 bg-[#081324] text-[0.88rem] font-bold text-[#F1D483]">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-[1.08rem] font-bold text-[#081324]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.93rem] leading-[1.68] text-[#4A3A34]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Preview — Warm Silk Ivory */}
      <section className="border-y border-[#D4A441]/25 bg-[#FBF8F2] py-16 sm:py-22">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[0.76rem] font-semibold tracking-[0.26em] text-[#9E6E1E] uppercase">
                Our Approach
              </p>
              <h2 className="font-editorial mt-2.5 text-[2rem] font-bold leading-[1.15] text-[#081324] sm:text-[2.6rem]">
                Structured{" "}
                <span className="text-gold-metallic italic">
                  6-Stage Execution
                </span>
              </h2>
            </div>
            <Link
              to="/approach"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#081324]/25 bg-white px-5 py-2 text-[0.9rem] font-semibold text-[#081324] transition-colors hover:border-[#081324] hover:bg-[#081324] hover:text-[#F1D483]"
            >
              <span>View Full Process</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {APPROACH_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-[#E5D7BC] bg-white p-7 shadow-[0_8px_22px_rgba(8,19,36,0.03)] transition-all duration-300 hover:border-[#C89535]"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-editorial text-gold-metallic text-[1.75rem] font-bold">
                    {phase.step}.
                  </span>
                  <h3 className="font-editorial text-[1.4rem] font-bold text-[#081324]">
                    {phase.title}
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2.5 mb-3 h-[2px] w-10 rounded-full bg-[#D4A441]/60"
                />
                <p className="text-[0.93rem] leading-[1.68] text-[#4A3A34]">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery & Founder Preview — Crisp Alabaster */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Gallery Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-8 shadow-[0_12px_30px_rgba(8,19,36,0.05)] sm:p-10">
              <div>
                <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#9E6E1E] uppercase">
                  Gallery & Portfolio
                </p>
                <h2 className="font-editorial mt-2.5 text-[1.95rem] font-bold leading-[1.2] text-[#081324]">
                  Selected Event{" "}
                  <span className="text-gold-metallic italic">Experiences</span>
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.75] text-[#4A3A34]">
                  {PORTFOLIO_CONTENT.lead} {PORTFOLIO_CONTENT.subtitle}
                </p>
              </div>
              <Link
                to="/gallery"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#081324] px-6 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#112442]"
              >
                <span>Explore Gallery</span>
                <span className="text-[#F1D483]" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>

            {/* Founder Card */}
            <div className="bg-luxe-navy-glow flex flex-col justify-between rounded-3xl border border-[#D4A441]/45 p-8 text-white shadow-[0_18px_40px_rgba(8,19,36,0.16)] sm:p-10">
              <div>
                <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#E8C872] uppercase">
                  Meet the Founder
                </p>
                <h2 className="font-editorial mt-2.5 text-[1.95rem] font-bold text-white">
                  {FOUNDER_CONTENT.name}
                </h2>
                <p className="mt-1 text-[0.86rem] font-medium text-[#E8C872]">
                  {FOUNDER_CONTENT.role}
                </p>
                <blockquote className="font-editorial mt-5 border-l-2 border-[#D4A441] pl-4 text-[1.1rem] leading-[1.65] text-[#EDE6DA] italic">
                  “{FOUNDER_CONTENT.quote}”
                </blockquote>
              </div>
              <Link
                to="/founder"
                className="bg-gold-metallic mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-[0.9rem] font-semibold text-[#081324] shadow-[0_8px_20px_rgba(212,164,65,0.28)]"
              >
                <span>Read Founder’s Story</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PlanEventBanner />
    </div>
  );
};

export default Home;
