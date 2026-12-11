import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoImg from "../assets/logo.jpg";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About Us", to: "/about#story" },
      { label: "Our Vision & Mission", to: "/about#vision-mission" },
      { label: "Our Core Values", to: "/about#core-values" },
      { label: "Why Luxe Affairs?", to: "/about#why-luxe-affairs" },
      { label: "Our Approach", to: "/approach" },
      { label: "Meet the Founder", to: "/founder" },
    ],
  },
  {
    label: "Our Services",
    to: "/services",
    children: [
      { label: "Corporate Events", to: "/services#corporate-events" },
      { label: "MICE", to: "/services#mice" },
      {
        label: "Brand Experiences & Activations",
        to: "/services#brand-experiences",
      },
      { label: "Event Production & Décor", to: "/services#event-production" },
      {
        label: "Event Consultancy & Management",
        to: "/services#event-consultancy",
      },
      {
        label: "Institutional & Special Events",
        to: "/services#institutional-events",
      },
    ],
  },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const ChevronDown = ({ className = "h-3.5 w-3.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ChevronRight = ({ className = "h-3.5 w-3.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleGo = (to) => {
    navigate(to);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const isNavItemActive = (item) => {
    if (pathname === item.to) return true;
    if (item.label === "Gallery" && pathname === "/portfolio") return true;
    if (
      item.label === "About" &&
      (pathname === "/approach" || pathname === "/founder")
    ) {
      return true;
    }
    return false;
  };

  const transparentMobileHero = pathname === "/" && !isScrolled && !mobileOpen;

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[1460px] md:top-2 md:px-5 lg:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className={`relative flex items-center justify-between gap-4 px-4 py-2 transition-colors duration-200 md:rounded-[18px] md:border md:border-[#E8DEC3]/60 md:border-b-[2.5px] md:border-b-[#D4A441] md:bg-white/98 md:px-6 md:py-1.5 md:shadow-[0_8px_28px_rgba(10,22,40,0.08)] md:backdrop-blur-md lg:px-7 ${
          transparentMobileHero
            ? "border-b-0 bg-transparent"
            : "border-b border-[#E8DEC3]/60 bg-white/95 backdrop-blur-md"
        }`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => handleGo("/")}
          className="flex shrink-0 items-center py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99636]"
        >
          <img
            src={logoImg}
            alt="Luxe Affairs — Corporate Events & MICE"
            draggable={false}
            className="h-11 w-auto select-none mix-blend-multiply md:h-10"
          />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-2 lg:flex xl:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item);
            const hasChildren = Boolean(item.children?.length);
            const isDropdownOpen = openDropdown === item.label;

            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                {hasChildren ? (
                  <Link
                    to={item.to}
                    aria-expanded={isDropdownOpen}
                    onClick={() => {
                      setOpenDropdown(null);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-1.5 text-[0.9rem] font-medium transition-all duration-200 xl:px-5 xl:text-[0.94rem] ${isActive
                      ? "bg-gradient-to-r from-[#E4BD5B] via-[#EFCF78] to-[#DBAE4A] font-semibold text-[#0A1628] shadow-[0_2px_10px_rgba(212,164,65,0.28)]"
                      : "text-[#0A1628] hover:text-[#B8862C]"
                      }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""
                        }`}
                    />
                  </Link>
                ) : (
                  <Link
                    to={item.to}
                    onClick={() => {
                      setOpenDropdown(null);
                      setMobileOpen(false);
                    }}
                    className={`inline-flex items-center whitespace-nowrap rounded-full px-4 py-1.5 text-[0.9rem] font-medium transition-all duration-200 xl:px-5 xl:text-[0.94rem] ${isActive
                      ? "bg-gradient-to-r from-[#E4BD5B] via-[#EFCF78] to-[#DBAE4A] font-semibold text-[#0A1628] shadow-[0_2px_10px_rgba(212,164,65,0.28)]"
                      : "text-[#0A1628] hover:text-[#B8862C]"
                      }`}
                  >
                    {item.label}
                  </Link>
                )}

                {hasChildren && isDropdownOpen && (
                  <div className="absolute top-full left-0 pt-2">
                    <ul className="min-w-[250px] rounded-xl border border-[#E8DEC3] bg-white p-1.5 shadow-[0_14px_32px_rgba(10,22,40,0.12)]">
                      {item.children.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.to}
                            onClick={() => {
                              setOpenDropdown(null);
                              setMobileOpen(false);
                            }}
                            className="block w-full rounded-lg px-3.5 py-2 text-left text-[0.86rem] font-medium text-[#0A1628] transition-colors hover:bg-[#FDF7E7] hover:text-[#B8862C]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right CTA Button + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            onClick={() => {
              setOpenDropdown(null);
              setMobileOpen(false);
            }}
            className="group hidden items-center gap-2.5 rounded-full border border-[#D4A441]/75 bg-[#0A1628] py-1.5 pr-1.5 pl-4 text-[0.84rem] font-medium text-white shadow-[0_4px_14px_rgba(10,22,40,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#11223D] hover:shadow-[0_6px_18px_rgba(212,164,65,0.28)] sm:inline-flex xl:gap-3 xl:pl-5 xl:text-[0.88rem]"
          >
            <span className="whitespace-nowrap">Plan Your Event</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F0D17B] via-[#DFB352] to-[#C69335] text-[#0A1628] transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4A441]/70 bg-white/95 text-[#0A1628] shadow-xs transition-colors hover:bg-[#FDF7E7] lg:hidden"
          >
            {mobileOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-[#E8DEC3] border-b-[2.5px] border-b-[#D4A441] bg-white p-4 shadow-[0_14px_34px_rgba(10,22,40,0.12)] lg:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item);
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = mobileSubmenu === item.label;

              return (
                <li key={item.label}>
                  {hasChildren ? (
                    <>
                      <div className="flex items-center gap-1">
                        <Link
                          to={item.to}
                          onClick={() => handleGo(item.to)}
                          className={`flex-1 rounded-xl px-3.5 py-2.5 text-left text-[0.95rem] font-medium transition-colors ${isActive
                            ? "bg-gradient-to-r from-[#E4BD5B] via-[#EFCF78] to-[#DBAE4A] font-semibold text-[#0A1628]"
                            : "text-[#0A1628] hover:bg-[#FDF7E7]"
                            }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          onClick={() =>
                            setMobileSubmenu(isExpanded ? null : item.label)
                          }
                          className="cursor-pointer rounded-xl p-2.5 text-[#0A1628] hover:bg-[#FDF7E7]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>
                      {isExpanded && (
                        <ul className="mt-1 space-y-1 pl-4">
                          {item.children.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                to={sub.to}
                                onClick={() => handleGo(sub.to)}
                                className="block w-full rounded-lg px-3 py-2 text-left text-[0.88rem] font-medium text-[#334155] hover:bg-[#FDF7E7] hover:text-[#B8862C]"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={() => handleGo(item.to)}
                      className={`block w-full rounded-xl px-3.5 py-2.5 text-left text-[0.95rem] font-medium transition-colors ${isActive
                        ? "bg-gradient-to-r from-[#E4BD5B] via-[#EFCF78] to-[#DBAE4A] font-semibold text-[#0A1628]"
                        : "text-[#0A1628] hover:bg-[#FDF7E7]"
                        }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-3 border-t border-[#E8DEC3]/70 pt-3 sm:hidden">
            <Link
              to="/contact"
              onClick={() => handleGo("/contact")}
              className="flex w-full items-center justify-between rounded-full border border-[#D4A441]/75 bg-[#0A1628] py-2 pr-2 pl-5 text-[0.92rem] font-medium text-white"
            >
              <span>Plan Your Event</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F0D17B] via-[#DFB352] to-[#C69335] text-[#0A1628]">
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
