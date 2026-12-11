import PageHeader from "../components/PageHeader";
import PlanEventBanner from "../components/PlanEventBanner";
import { FOUNDER_CONTENT } from "../data/siteContent";

const Founder = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="Meet the Founder"
        title={FOUNDER_CONTENT.name}
        description={FOUNDER_CONTENT.role}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Highlight & Quote Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="bg-luxe-navy-glow relative overflow-hidden rounded-3xl border border-[#D4A441]/45 p-8 text-white shadow-[0_18px_38px_rgba(8,19,36,0.16)] sm:p-10">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A441]/55 bg-white/[0.06]">
                  <span className="font-editorial text-gold-champagne text-[1.7rem] font-bold">
                    NS
                  </span>
                </div>

                <h2 className="font-editorial mt-5 text-[1.85rem] font-bold text-white">
                  {FOUNDER_CONTENT.name}
                </h2>
                <p className="mt-1.5 text-[0.88rem] font-medium leading-[1.55] text-[#E8C872]">
                  {FOUNDER_CONTENT.role}
                </p>

                <blockquote className="font-editorial mt-6 border-l-2 border-[#D4A441] pl-4 text-[1.12rem] leading-[1.68] text-[#EDE6DA] italic">
                  “{FOUNDER_CONTENT.quote}”
                </blockquote>
              </div>

              <div className="rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-7">
                <p className="text-[0.75rem] font-semibold tracking-[0.2em] text-[#9E6E1E] uppercase">
                  Published Work
                </p>
                <h3 className="font-editorial mt-1.5 text-[1.45rem] font-bold text-[#081324]">
                  {FOUNDER_CONTENT.bookTitle}
                </h3>
                <p className="mt-2 text-[0.94rem] leading-[1.68] text-[#4A3A34]">
                  A book focused on translating intentions into meaningful
                  action through structured thinking, leadership and disciplined
                  execution.
                </p>
              </div>
            </div>

            {/* Right Biography Column */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#9E6E1E] uppercase">
                  Leadership & Philosophy
                </p>
                <h2 className="font-editorial mt-2 text-[1.95rem] font-bold text-[#081324]">
                  Two Decades of{" "}
                  <span className="text-gold-metallic italic">
                    Strategy, Creativity & Execution
                  </span>
                </h2>
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic mt-4 mb-6 h-[3px] w-16 rounded-full"
                />

                <div className="space-y-4 text-[0.99rem] leading-[1.82] text-[#3B2D28]">
                  {FOUNDER_CONTENT.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlanEventBanner />
    </div>
  );
};

export default Founder;
