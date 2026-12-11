import PageHeader from "../components/PageHeader";
import PlanEventBanner from "../components/PlanEventBanner";
import { ABOUT_CONTENT, WHY_LUXE_AFFAIRS } from "../data/siteContent";

const About = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="About Us"
        title="Crafting Experiences That"
        highlight="Deliver Real Impact."
        description={ABOUT_CONTENT.lead}
      />

      {/* Our Story */}
      <section id="story" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-10 rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#9E6E1E] uppercase">
                Who We Are
              </p>
              <h2 className="font-editorial mt-2.5 text-[1.95rem] font-bold leading-[1.2] text-[#081324]">
                Over a Decade of{" "}
                <span className="text-gold-metallic italic">
                  Experiential Excellence
                </span>
              </h2>
              <div
                aria-hidden="true"
                className="bg-gold-metallic mt-4 h-[3px] w-16 rounded-full"
              />
            </div>

            <div className="space-y-4 text-[0.99rem] leading-[1.82] text-[#3B2D28] lg:col-span-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="scroll-mt-28 border-y border-[#D4A441]/25 bg-[#FBF8F2] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5D7BC] bg-white p-8 shadow-[0_10px_28px_rgba(8,19,36,0.05)] sm:p-10">
              <div
                aria-hidden="true"
                className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
              />
              <span className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#9E6E1E] uppercase">
                Our Vision
              </span>
              <h2 className="font-editorial mt-2.5 text-[1.85rem] font-bold text-[#081324]">
                Trusted Partner for Creative Excellence
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.78] text-[#4A3A34]">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            <div className="bg-luxe-navy-glow relative overflow-hidden rounded-3xl border border-[#D4A441]/40 p-8 text-white shadow-[0_18px_38px_rgba(8,19,36,0.16)] sm:p-10">
              <div
                aria-hidden="true"
                className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
              />
              <span className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#E8C872] uppercase">
                Our Mission
              </span>
              <h2 className="font-editorial mt-2.5 text-[1.85rem] font-bold text-white">
                Disciplined Execution, Seamless Delivery
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.78] text-[#E5DDD0]">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="core-values" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#9E6E1E] uppercase">
              Our Foundation
            </p>
            <h2 className="font-editorial mt-2.5 text-[2rem] font-bold text-[#081324] sm:text-[2.6rem]">
              Our Core{" "}
              <span className="text-gold-metallic italic">Values</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_CONTENT.coreValues.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-2xl border border-[#E5D7BC] bg-[#FBF8F2] p-7 transition-all duration-300 hover:border-[#C89535] hover:bg-white hover:shadow-[0_12px_28px_rgba(8,19,36,0.06)]"
              >
                <span className="font-editorial text-gold-metallic text-[1.45rem] font-bold">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial mt-1.5 text-[1.4rem] font-bold text-[#081324]">
                  {value.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-[1.68] text-[#4A3A34]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Luxe Affairs */}
      <section
        id="why-luxe-affairs"
        className="bg-luxe-navy-glow scroll-mt-28 border-t border-[#D4A441]/30 py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#E8C872] uppercase">
              The Luxe Affairs Advantage
            </p>
            <h2 className="font-editorial mt-2.5 text-[2rem] font-bold text-white sm:text-[2.6rem]">
              Why{" "}
              <span className="text-gold-champagne italic">Luxe Affairs?</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LUXE_AFFAIRS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D4A441]/25 bg-[#0E1E36]/85 p-7"
              >
                <span className="font-editorial text-gold-champagne text-[1.3rem] font-bold">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[1.08rem] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#D8CFC0]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlanEventBanner />
    </div>
  );
};

export default About;
