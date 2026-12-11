import { Link } from "react-router-dom";
import { BRAND, CONTACT_CONTENT } from "../data/siteContent";

const PlanEventBanner = () => {
  return (
    <section className="bg-luxe-navy-glow relative overflow-hidden border-t border-[#D4A441]/25 py-16 text-white sm:py-20">
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#D4A441]/40 bg-gradient-to-br from-[#0F203B]/90 to-[#081324]/95 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-2.5 text-[0.76rem] font-semibold tracking-[0.26em] text-[#E8C872] uppercase">
              {BRAND.tagline}
            </p>
            <h2 className="font-editorial text-[2rem] font-bold leading-[1.15] text-white sm:text-[2.65rem]">
              Plan Your Next{" "}
              <span className="text-gold-champagne italic">Event with Us.</span>
            </h2>
            <p className="mt-3.5 text-[0.98rem] leading-[1.7] text-[#D8CFC0] sm:text-[1.05rem]">
              {CONTACT_CONTENT.subtext}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="bg-gold-metallic group inline-flex items-center gap-3.5 rounded-full py-2.5 pr-2.5 pl-6 text-[0.95rem] font-semibold text-[#081324] shadow-[0_10px_28px_rgba(212,164,65,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(212,164,65,0.45)]"
            >
              <span>Let’s Create Your Next Experience.</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#081324] text-[#F1D483] transition-transform duration-300 group-hover:translate-x-0.5">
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

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A441]/55 bg-white/[0.03] px-5 py-3 text-[0.9rem] font-medium text-[#F1D483] transition-colors hover:border-[#F1D483] hover:bg-[#D4A441]/10"
            >
              <span>WhatsApp: {BRAND.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanEventBanner;
