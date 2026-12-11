import { Link } from "react-router-dom";
import logoImg from "../assets/logo.jpg";
import { BRAND, SERVICES_LIST } from "../data/siteContent";

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Our Approach", to: "/approach" },
  { label: "Meet the Founder", to: "/founder" },
  { label: "Contact", to: "/contact" },
];

const Footer = () => {
  return (
    <footer className="border-t border-[#D4A441]/30 bg-[#050C18] text-[#D8CFC0]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-xl border border-[#D4A441]/30 bg-white px-4 py-2.5 shadow-sm"
            >
              <img
                src={logoImg}
                alt="Luxe Affairs — Corporate Events & MICE"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-[0.76rem] font-semibold tracking-[0.22em] text-[#E8C872] uppercase">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm text-[0.92rem] leading-[1.7] text-[#B8AE9E]">
              Pune-based event management and experiential solutions brand
              specializing in corporate events, MICE, business gatherings and
              professional celebrations.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.78rem] font-semibold tracking-[0.2em] text-[#E8C872] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.92rem]">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-left text-[#D8CFC0] transition-colors hover:text-[#F1D483]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.78rem] font-semibold tracking-[0.2em] text-[#E8C872] uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.92rem]">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-left text-[#D8CFC0] transition-colors hover:text-[#F1D483]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.78rem] font-semibold tracking-[0.2em] text-[#E8C872] uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-[0.92rem] text-[#D8CFC0]">
              <li>
                <span className="block font-semibold text-white">
                  Luxe Affairs
                </span>
                <span className="text-[#B8AE9E]">{BRAND.location}</span>
              </li>
              <li>
                <span className="text-[#B8AE9E]">Email: </span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-white transition-colors hover:text-[#F1D483]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="text-[#B8AE9E]">Phone: </span>
                <a
                  href={`tel:+91${BRAND.phone}`}
                  className="text-white transition-colors hover:text-[#F1D483]"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <span className="text-[#B8AE9E]">WhatsApp: </span>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white transition-colors hover:text-[#F1D483]"
                >
                  {BRAND.whatsapp}
                </a>
              </li>
              <li>
                <span className="text-[#B8AE9E]">Website: </span>
                <a
                  href={BRAND.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white transition-colors hover:text-[#F1D483]"
                >
                  {BRAND.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D4A441]/15 pt-6 text-[0.84rem] text-[#9E9484] sm:flex-row">
          <p>
            © {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-[#E8C872]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
