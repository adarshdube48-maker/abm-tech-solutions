"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Layers3,
  MapPinned,
  Workflow,
} from "lucide-react";

import HeroIllustration from "./HeroIllustration";
import AnimatedCounter from "./AnimatedCounter";

const words = ["Right People.", "Right Skills.", "Right Time."];

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-80px)] flex items-start bg-white">
      <div className="max-w-7xl mx-auto w-full px-6 pt-10 pb-20 lg:pt-12 lg:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>

          {/* TAGLINE */}
          <motion.p
            className="text-blue-600 font-bold tracking-[0.2em] text-sm mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            HR STAFFING • IT RECRUITMENT • TECHNOLOGY SOLUTIONS
          </motion.p>

          {/* MAIN HEADING */}
          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight text-slate-900 mb-8">
            {words.map((word, index) => (
              <motion.div
                key={word}
                initial={{
                  opacity: 0,
                  y: -80,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 1,
                  delay: 0.8 + index * 1.2,
                  type: "spring",
                  stiffness: 70,
                  damping: 14,
                }}
                className="block"
              >
                <span className="text-slate-900">
                  {word.split(" ")[0]}{" "}
                </span>

                {word.includes("People") && (
                  <span className="text-blue-600">
                    People.
                  </span>
                )}

                {word.includes("Skills") && (
                  <span className="text-blue-600">
                    Skills.
                  </span>
                )}

                {word.includes("Time") && (
                  <span className="text-blue-600">
                    Time.
                  </span>
                )}
              </motion.div>
            ))}
          </h1>

          {/* BLUE LINE */}
          <motion.div
            className="w-36 h-1 bg-blue-500 mb-10 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 144 }}
            transition={{
              duration: 1,
              delay: 4.5,
            }}
          />

          {/* DESCRIPTION */}
          <motion.p
            className="text-lg text-slate-600 leading-8 max-w-xl mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 4.8,
            }}
          >
            ABM Tech Solutions helps businesses hire exceptional talent,
            build high-performing teams, and deliver technology solutions
            with speed, quality, and reliability.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            className="flex flex-wrap gap-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 5.2,
            }}
          >
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition">
              Get Started
            </button>

            <button className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold transition">
              Our Services →
            </button>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            x: -150,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1.8,
            delay: 5.8,
            type: "spring",
            stiffness: 60,
            damping: 18,
          }}
        >
          <HeroIllustration />

          {/* COUNTERS */}
          <motion.div
            className="grid grid-cols-2 gap-5 mt-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 6.5,
            }}
          >

           {/* CARD 1 */}
<motion.div
  whileHover={{ y: -8, scale: 1.02 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
>
  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/5 transition-transform duration-500 group-hover:scale-[2]" />

  <div className="relative">
    <div className="mb-5 flex items-center justify-between">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
        <TrendingUp size={21} />
      </div>

      <span className="text-xs font-semibold tracking-wider text-blue-500">
        IMPACT
      </span>
    </div>

    <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">
      <AnimatedCounter
        end={2000}
        suffix="+"
        delay={6.8}
      />
    </h3>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Hiring Per Year
    </p>

    <div className="mt-5 h-1 w-10 rounded-full bg-blue-500 transition-all duration-500 group-hover:w-20" />
  </div>
</motion.div>


{/* CARD 2 */}
<motion.div
  whileHover={{ y: -8, scale: 1.02 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
>
  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/5 transition-transform duration-500 group-hover:scale-[2]" />

  <div className="relative">
    <div className="mb-5 flex items-center justify-between">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
        <Layers3 size={21} />
      </div>

      <span className="text-xs font-semibold tracking-wider text-blue-500">
        EXPERTISE
      </span>
    </div>

    <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">
      <AnimatedCounter
        end={15}
        suffix="+"
        delay={7}
      />
    </h3>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Domains We Serve
    </p>

    <div className="mt-5 h-1 w-10 rounded-full bg-blue-500 transition-all duration-500 group-hover:w-20" />
  </div>
</motion.div>


{/* CARD 3 */}
<motion.div
  whileHover={{ y: -8, scale: 1.02 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
>
  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/5 transition-transform duration-500 group-hover:scale-[2]" />

  <div className="relative">
    <div className="mb-5 flex items-center justify-between">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
        <MapPinned size={21} />
      </div>

      <span className="text-xs font-semibold tracking-wider text-blue-500">
        REACH
      </span>
    </div>

    <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">
      <AnimatedCounter
        end={85}
        suffix="+"
        delay={7.2}
      />
    </h3>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Cities of Work
    </p>

    <div className="mt-5 h-1 w-10 rounded-full bg-blue-500 transition-all duration-500 group-hover:w-20" />
  </div>
</motion.div>


{/* CARD 4 */}
<motion.div
  whileHover={{ y: -8, scale: 1.02 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
>
  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/5 transition-transform duration-500 group-hover:scale-[2]" />

  <div className="relative">
    <div className="mb-5 flex items-center justify-between">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
        <Workflow size={21} />
      </div>

      <span className="text-xs font-semibold tracking-wider text-blue-500">
        SOLUTIONS
      </span>
    </div>

    <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">
      End-to-End
    </h3>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Hiring Solutions
    </p>

    <div className="mt-5 h-1 w-10 rounded-full bg-blue-500 transition-all duration-500 group-hover:w-20" />
  </div>
</motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}