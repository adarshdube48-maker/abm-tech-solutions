"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Users,
  BriefcaseBusiness,
  Search,
  UserRoundSearch,
  Building2,
  Layers,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "services",
      "industries",
      "careers",
      "contact",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);

        if (
          element &&
          scrollPosition >= element.offsetTop &&
          scrollPosition < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const serviceItems = [
    {
      title: "Permanent Staffing",
      description: "Build strong long-term teams",
      icon: Users,
    },
    {
      title: "Contract Staffing",
      description: "Flexible workforce solutions",
      icon: BriefcaseBusiness,
    },
    {
      title: "Talent Acquisition",
      description: "Find the right professionals",
      icon: Search,
    },
    {
      title: "Executive Search",
      description: "Leadership talent for growth",
      icon: UserRoundSearch,
    },
    {
      title: "IT Recruitment",
      description: "Specialized technology talent",
      icon: Building2,
    },
    {
      title: "Workforce Solutions",
      description: "Scalable business support",
      icon: Layers,
    },
  ];

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="relative z-50 flex shrink-0 items-center"
        >
          <img
          src="/logo/logo.png"
          alt="ABM Tech Solutions"
          className="h-14 w-auto object-contain lg:h-18 mix-blend-multiply"
        />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-medium text-slate-600">
            {/* HOME */}
            <li>
              <a
                href="#home"
                className={`rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "home"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                Home
              </a>
            </li>

            {/* ABOUT */}
            <li>
              <a
                href="#about"
                className={`rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "about"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                About
              </a>
            </li>

            {/* SERVICES DROPDOWN */}
            <li
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "services"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                Services

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* DROPDOWN */}
              <div
                className={`absolute left-1/2 top-full mt-4 w-[680px] -translate-x-1/2 transition-all duration-300 ${
                  servicesOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-3 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10">
                  <div className="grid grid-cols-2 gap-2">
                    {serviceItems.map((service) => {
                      const Icon = service.icon;

                      return (
                        <a
                          key={service.title}
                          href="#services"
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-4 rounded-2xl p-4 transition-all duration-300 hover:bg-blue-50"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                            <Icon size={22} />
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-slate-900">
                                {service.title}
                              </h3>

                              <ArrowUpRight
                                size={15}
                                className="text-blue-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                              />
                            </div>

                            <p className="mt-1 text-sm leading-6 text-slate-500">
                              {service.description}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  {/* DROPDOWN FOOTER */}
                  <div className="mt-3 flex items-center justify-between rounded-2xl bg-slate-950 px-5 py-4">
                    <div>
                      <p className="font-semibold text-white">
                        Looking for a customized solution?
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Let&apos;s discuss your business requirements.
                      </p>
                    </div>

                    <a
                      href="#contact"
                      onClick={() => setServicesOpen(false)}
                      className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
                    >
                      Talk to Us
                    </a>
                  </div>
                </div>
              </div>
            </li>

            {/* INDUSTRIES */}
            <li>
              <a
                href="#industries"
                className={`rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "industries"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                Industries
              </a>
            </li>

            {/* CAREERS */}
            <li>
              <a
                href="#careers"
                className={`rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "careers"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                Careers
              </a>
            </li>

            {/* CONTACT */}
            <li>
              <a
                href="#contact"
                className={`rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  activeSection === "contact"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* CTA */}
        <a
          href="#contact-form"
          className="hidden rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl lg:inline-flex"
        >
          Get Started
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-slate-200 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "max-h-[800px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 py-6">
          <div className="flex flex-col gap-2">
            <a
              href="#home"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              About
            </a>

            {/* MOBILE SERVICES */}
            <div className="rounded-xl border border-slate-100">
              <button
                type="button"
                onClick={() =>
                  setMobileServicesOpen(!mobileServicesOpen)
                }
                className="flex w-full items-center justify-between px-4 py-3 font-semibold text-slate-700"
              >
                Services

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="border-t border-slate-100 p-2">
                  {serviceItems.map((service) => {
                    const Icon = service.icon;

                    return (
                      <a
                        key={service.title}
                        href="#services"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Icon size={18} />
                        {service.title}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="#industries"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              Industries
            </a>

            <a
              href="#careers"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              Careers
            </a>

            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              Contact
            </a>

            <a
              href="#contact-form"
              onClick={closeMobileMenu}
              className="mt-3 rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Get Started
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}