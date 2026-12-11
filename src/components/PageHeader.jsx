import { Link } from "react-router-dom";

const PageHeader = ({ eyebrow, title, highlight, description }) => {
  return (
    <section className="bg-luxe-navy-glow relative overflow-hidden border-b border-[#D4A441]/30 pt-30 pb-14 text-white sm:pt-34 sm:pb-18 lg:pt-38 lg:pb-20">
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="mb-4 flex items-center gap-2.5 text-[0.76rem] font-semibold tracking-[0.22em] text-[#E8C872] uppercase">
          <Link
            to="/"
            className="text-[#D9C7A3] transition-colors hover:text-[#F1D483]"
          >
            Home
          </Link>
          <span className="text-[#D4A441]/60" aria-hidden="true">
            /
          </span>
          <span>{eyebrow}</span>
        </div>

        <h1 className="font-editorial max-w-4xl text-[2.3rem] font-bold leading-[1.12] tracking-[-0.015em] text-white sm:text-[3.1rem] lg:text-[3.7rem]">
          {title}{" "}
          {highlight && (
            <span className="text-gold-champagne italic">{highlight}</span>
          )}
        </h1>

        <div
          aria-hidden="true"
          className="bg-gold-metallic mt-5 mb-6 h-[3px] w-24 rounded-full"
        />

        {description && (
          <p className="max-w-3xl text-[1.02rem] leading-[1.75] text-[#DCD4C6] sm:text-[1.12rem]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
