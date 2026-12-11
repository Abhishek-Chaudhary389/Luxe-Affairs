import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { BRAND, CONTACT_CONTENT, SERVICES_LIST } from "../data/siteContent";

const INITIAL_FORM = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  service: SERVICES_LIST[0].title,
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="Contact Us"
        title="Let's turn your next event into"
        highlight="a meaningful experience."
        description={CONTACT_CONTENT.subtext}
      />

      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="bg-luxe-navy-glow relative overflow-hidden rounded-3xl border border-[#D4A441]/40 p-8 text-white shadow-[0_18px_40px_rgba(8,19,36,0.16)] sm:p-10">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-[#E8C872] uppercase">
                  {BRAND.tagline}
                </p>
                <h2 className="font-editorial mt-2.5 text-[1.95rem] font-bold text-white">
                  Plan Your Next{" "}
                  <span className="text-gold-champagne italic">
                    Event with Us.
                  </span>
                </h2>
                <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#D8CFC0]">
                  {CONTACT_CONTENT.subtext}
                </p>

                <div className="mt-8 space-y-5 border-t border-[#D4A441]/20 pt-7 text-[0.95rem]">
                  <div>
                    <span className="block text-[0.74rem] font-semibold tracking-[0.18em] text-[#E8C872] uppercase">
                      Office
                    </span>
                    <p className="mt-1 font-semibold text-white">
                      Luxe Affairs
                    </p>
                    <p className="text-[#D8CFC0]">{BRAND.location}</p>
                  </div>

                  <div>
                    <span className="block text-[0.74rem] font-semibold tracking-[0.18em] text-[#E8C872] uppercase">
                      Email
                    </span>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="mt-1 inline-block text-white transition-colors hover:text-[#F1D483]"
                    >
                      {BRAND.email}
                    </a>
                  </div>

                  <div>
                    <span className="block text-[0.74rem] font-semibold tracking-[0.18em] text-[#E8C872] uppercase">
                      Phone & WhatsApp
                    </span>
                    <div className="mt-1 flex flex-wrap items-center gap-4">
                      <a
                        href={`tel:+91${BRAND.phone}`}
                        className="text-white transition-colors hover:text-[#F1D483]"
                      >
                        {BRAND.phone}
                      </a>
                      <a
                        href={BRAND.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-[#D4A441]/60 bg-white/[0.04] px-3.5 py-1 text-[0.82rem] font-medium text-[#F1D483] transition-colors hover:bg-[#D4A441]/15"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[0.74rem] font-semibold tracking-[0.18em] text-[#E8C872] uppercase">
                      Website
                    </span>
                    <a
                      href={BRAND.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-white transition-colors hover:text-[#F1D483]"
                    >
                      {BRAND.website}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Event Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-[#E5D7BC] bg-[#FBF8F2] p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="bg-gold-metallic absolute inset-x-0 top-0 h-[3px]"
                />
                <h2 className="font-editorial text-[1.9rem] font-bold text-[#081324]">
                  Share Your Event{" "}
                  <span className="text-gold-metallic italic">
                    Requirements
                  </span>
                </h2>
                <p className="mt-2 text-[0.95rem] text-[#4A3A34]">
                  Tell us about your upcoming event and our team will connect
                  with you promptly.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-[#D4A441]/50 bg-white p-7 shadow-sm">
                    <p className="text-[0.76rem] font-semibold tracking-[0.2em] text-[#9E6E1E] uppercase">
                      Inquiry Received
                    </p>
                    <h3 className="font-editorial mt-2 text-[1.55rem] font-bold text-[#081324]">
                      Thank you, {formData.name || "Partner"}.
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.7] text-[#4A3A34]">
                      We appreciate you reaching out to Luxe Affairs regarding{" "}
                      <span className="font-semibold text-[#081324]">
                        {formData.service}
                      </span>
                      . You can also connect directly via email at{" "}
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-semibold text-[#9E6E1E] underline"
                      >
                        {BRAND.email}
                      </a>{" "}
                      or WhatsApp at {BRAND.whatsapp}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="mt-5 cursor-pointer rounded-full bg-[#081324] px-5 py-2 text-[0.86rem] font-medium text-[#F1D483]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Organization name"
                          className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 97663 17066"
                          className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                      >
                        Event Category
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                      >
                        {SERVICES_LIST.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-[0.86rem] font-semibold text-[#081324]"
                      >
                        Event Brief / Requirements *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your tentative dates, city, expected audience size and event objectives..."
                        className="w-full rounded-xl border border-[#E5D7BC] bg-white px-4 py-3 text-[0.94rem] text-[#081324] outline-none transition-colors focus:border-[#C89535]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-gold-metallic group inline-flex cursor-pointer items-center gap-3.5 rounded-full py-2.5 pr-2.5 pl-6 text-[0.95rem] font-semibold text-[#081324] shadow-[0_8px_22px_rgba(200,155,60,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(200,155,60,0.42)]"
                    >
                      <span>Plan Your Next Event with Us.</span>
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
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
