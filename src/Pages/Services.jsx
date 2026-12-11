import PageHeader from "../components/PageHeader";
import PlanEventBanner from "../components/PlanEventBanner";
import { SERVICES_LIST } from "../data/siteContent";

const Services = () => {
  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="Our Services"
        title="End-to-End Event"
        highlight="Capabilities & Solutions."
        description="From high-stakes corporate conferences and MICE programs to brand activations, technical production and institutional ceremonies, every service is structured for precision."
      />

      {/* Quick Navigation Pills */}
      <div className="border-b border-[#D4A441]/25 bg-[#FBF8F2] py-4">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2.5 px-6 sm:px-10 lg:px-14">
          {SERVICES_LIST.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToService(service.id)}
              className="cursor-pointer rounded-full border border-[#D4A441]/55 bg-white px-4 py-1.5 text-[0.84rem] font-semibold text-[#081324] transition-colors hover:bg-[#081324] hover:text-[#F1D483]"
            >
              {service.number}. {service.title}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Service Sections */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] space-y-10 px-6 sm:px-10 lg:px-14">
          {SERVICES_LIST.map((service, index) => {
            const isDark = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className={`relative scroll-mt-28 overflow-hidden rounded-3xl border p-8 sm:p-10 lg:p-12 ${
                  isDark
                    ? "bg-luxe-navy-glow border-[#D4A441]/35 text-white shadow-[0_18px_40px_rgba(8,19,36,0.14)]"
                    : "border-[#E5D7BC] bg-[#FBF8F2] text-[#081324]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 text-[0.76rem] font-bold tracking-[0.16em] uppercase ${
                        isDark
                          ? "border border-[#D4A441]/40 bg-white/[0.06] text-[#F1D483]"
                          : "border border-[#D4A441]/40 bg-white text-[#9E6E1E]"
                      }`}
                    >
                      Service {service.number}
                    </span>
                    <h2
                      className={`font-editorial mt-3.5 text-[1.95rem] font-bold leading-[1.18] sm:text-[2.25rem] ${
                        isDark ? "text-white" : "text-[#081324]"
                      }`}
                    >
                      {service.title}
                    </h2>
                    <div
                      aria-hidden="true"
                      className="bg-gold-metallic mt-3.5 mb-4 h-[3px] w-16 rounded-full"
                    />
                    <p
                      className={`text-[0.98rem] leading-[1.72] ${
                        isDark ? "text-[#DCD4C6]" : "text-[#4A3A34]"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <div
                          key={item}
                          className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 ${
                            isDark
                              ? "border-[#D4A441]/25 bg-[#0E1E36]/80 text-[#EDE6DA]"
                              : "border-[#E5D7BC] bg-white text-[#2F2420]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold ${
                              isDark
                                ? "bg-[#E8C872] text-[#081324]"
                                : "bg-[#081324] text-[#F1D483]"
                            }`}
                          >
                            ✓
                          </span>
                          <span className="text-[0.93rem] font-medium">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <PlanEventBanner />
    </div>
  );
};

export default Services;
