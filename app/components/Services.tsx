"use client";

import { motion } from "framer-motion";
import {
  Users,
  BriefcaseBusiness,
  Search,
  UserCheck,
  ArrowRight,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Permanent Staffing",
    description:
      "We connect businesses with skilled professionals who are the right fit for long-term success.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Contract Staffing",
    description:
      "Flexible and reliable workforce solutions designed to meet your project and business requirements.",
  },
  {
    icon: Search,
    title: "Talent Acquisition",
    description:
      "Our recruitment specialists identify, evaluate, and deliver the right talent for your organization.",
  },
  {
    icon: UserCheck,
    title: "Executive Search",
    description:
      "Find experienced leaders and senior professionals who can drive your business forward.",
  },
  {
    icon: Building2,
    title: "IT Recruitment",
    description:
      "Specialized technology recruitment to help companies build strong and high-performing IT teams.",
  },
  {
    icon: Users,
    title: "Workforce Solutions",
    description:
      "Complete staffing support and workforce strategies tailored to your organization's needs.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-50 py-24 px-6"
    >
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-100/40 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-blue-600 font-bold tracking-[0.3em] text-sm mb-4">
            WHAT WE OFFER
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            Staffing Solutions Built For{" "}
            <span className="text-blue-600">Your Success.</span>
          </h2>

          <p className="text-slate-600 text-lg leading-8">
            From finding the right professionals to building high-performing
            teams, ABM Tech Solutions delivers staffing solutions that help
            businesses grow with confidence.
          </p>
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{
                  y: -10,
                }}
                className="group relative flex flex-col bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                {/* ICON */}
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <Icon
                    size={28}
                    className="text-blue-600 group-hover:text-white transition-colors duration-300"
                  />
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-slate-600 leading-7 mb-8 flex-grow">
                  {service.description}
                </p>

                {/* LINK */}
                <button
                  type="button"
                  className="flex items-center gap-2 text-blue-600 font-semibold w-fit group-hover:gap-4 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}