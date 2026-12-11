import PageHeader from "../components/PageHeader";
import PlanEventBanner from "../components/PlanEventBanner";
import { APPROACH_STEPS, WHY_LUXE_AFFAIRS } from "../data/siteContent";

const Approach = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="Our Approach"
        title="Disciplined Planning."
        highlight="Predictable Excellence."
        description="Every successful event is built on clarity, structured timelines and aligned teams. Our six-stage methodology turns objectives into seamless on-ground execution."
      />

      {/* 6-Step Approach Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {APPROACH_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="group relative overflow-hidden rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C89535] hover:bg-white hover:shadow-[0_16px_34px_rgba(8,19,36,0.08)]"
              >
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px] opacity-70 transition-opacity group-hover:opacity-100"
                />
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-gold-metallic text-[2.25rem] font-bold">
                    {phase.step}.
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4A441]/55 transition-colors group-hover:bg-[#081324]" />
                </div>
                <h2 className="font-editorial mt-2 text-[1.6rem] font-bold text-[#081324]">
                  {phase.title}
                </h2>
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic mt-3 mb-4 h-[2.5px] w-12 rounded-full"
                />
                <p className="text-[0.98rem] leading-[1.72] text-[#4A3A34]">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Luxe Affairs Reinforcement */}
      <section className="bg-luxe-navy-glow border-t border-[#D4A441]/30 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#E8C872] uppercase">
              Why Luxe Affairs?
            </p>
            <h2 className="font-editorial mt-2.5 text-[2rem] font-bold text-white sm:text-[2.5rem]">
              Built on Ownership &{" "}
              <span className="text-gold-champagne italic">Partnerships</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LUXE_AFFAIRS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D4A441]/25 bg-[#0E1E36]/85 p-6"
              >
                <span className="font-editorial text-gold-champagne text-[1.25rem] font-bold">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[1.06rem] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.93rem] leading-[1.68] text-[#D8CFC0]">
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

export default Approach;
