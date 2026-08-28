"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Landmark,
  HeartPulse,
  Factory,
  ShoppingCart,
  GraduationCap,
  Building2,
  Zap,
  Radio,
  Film,
  Hotel,
  Rocket,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  Users,
  Target,
  TrendingUp,
  Grid2X2,
  Globe2,
  ChevronRight,
} from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  return (
    <>
      <Navbar />

      <div id="home">
      <Hero />
      </div>
{/* CTA BANNER */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto mt-8 max-w-7xl px-6"
>
  <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-blue-50 px-6 py-6 shadow-sm md:flex-row md:px-8">

    {/* LEFT */}
    <div className="flex items-center gap-5">

      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-blue-500 bg-white text-blue-600 shadow-sm">
        <Users size={27} strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
          Let's build something great together.
        </h3>

        <p className="mt-1 text-sm text-slate-500 sm:text-base">
          Partner with us for reliable hiring and technology solutions.
        </p>
      </div>

    </div>

    {/* RIGHT BUTTON */}
    <a
      href="#contact"
      className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
    >
      Let's Talk

      <ArrowRight
        size={19}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>

  </div>
</motion.div>
      {/* ABOUT SECTION */}
      <section id="about" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600">
              ABOUT ABM TECH SOLUTIONS
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-900 lg:text-5xl">
              Building Teams.
              <br />
              Building Technology.
            </h2>

            <div className="mb-6 mt-6 h-1 w-20 bg-blue-500" />

            <p className="text-lg leading-8 text-slate-600">
              ABM Tech Solutions helps organizations find the right talent,
              build high-performing teams, and implement reliable technology
              solutions that support long-term business growth.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              We combine recruitment expertise with technology capabilities
              to deliver practical, scalable, and business-focused solutions.
            </p>
          </div>
          
          {/* RIGHT SIDE - ABM ECOSYSTEM */}
<div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-50 via-white to-slate-100 p-8">

  {/* Background glow */}
  <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />

  {/* Decorative circles */}
  <div className="absolute left-8 top-10 h-24 w-24 rounded-full border border-blue-200/70" />
  <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full border border-blue-200/50" />

  {/* CENTER ABM CARD */}
  <div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-2xl shadow-blue-200/50">
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 text-3xl font-black text-white shadow-lg shadow-blue-500/30">
      ABM
    </div>

    <p className="mt-4 text-sm font-bold tracking-[0.2em] text-slate-700">
      TECH SOLUTIONS
    </p>
  </div>

  {/* TALENT CARD */}
  <div className="absolute left-4 top-16 z-20 w-52 rounded-2xl border border-white bg-white/90 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-sm transition duration-300 hover:-translate-y-2">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
      👥
    </div>

    <h3 className="font-bold text-slate-800">
      Talent Acquisition
    </h3>

    <p className="mt-1 text-sm leading-5 text-slate-500">
      Connecting the right people with the right opportunities.
    </p>
  </div>

  {/* TECHNOLOGY CARD */}
  <div className="absolute right-4 top-20 z-20 w-52 rounded-2xl border border-white bg-white/90 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-sm transition duration-300 hover:-translate-y-2">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
      💻
    </div>

    <h3 className="font-bold text-slate-800">
      Technology
    </h3>

    <p className="mt-1 text-sm leading-5 text-slate-500">
      Smart digital solutions built for modern businesses.
    </p>
  </div>

  {/* GROWTH CARD */}
  <div className="absolute bottom-12 left-1/2 z-20 w-56 -translate-x-1/2 rounded-2xl border border-white bg-white/90 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-sm transition duration-300 hover:-translate-y-2">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
      📈
    </div>

    <h3 className="font-bold text-slate-800">
      Business Growth
    </h3>

    <p className="mt-1 text-sm leading-5 text-slate-500">
      Scalable strategies designed for long-term success.
    </p>
  </div>

  {/* Connection lines */}
  <div className="absolute left-[23%] top-[34%] h-px w-24 rotate-[25deg] bg-gradient-to-r from-blue-300 to-transparent" />
  <div className="absolute right-[23%] top-[35%] h-px w-24 -rotate-[25deg] bg-gradient-to-l from-blue-300 to-transparent" />
</div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <Services />

     {/* INDUSTRIES SECTION */}
<section
  id="industries"
  className="relative overflow-hidden bg-slate-950 px-6 py-24"
>
  {/* BACKGROUND GLOW */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
    <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
    <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
  </div>

  <div className="relative mx-auto max-w-7xl">

    {/* ========================================= */}
    {/* TOP INDUSTRIES INTRO */}
    {/* ========================================= */}

    <div className="grid items-center gap-12 lg:grid-cols-2">

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="mb-5 text-sm font-bold tracking-[0.3em] text-blue-400">
          INDUSTRIES WE SERVE
        </p>

        <h2 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
          Expertise That Works
          <br />
          <span className="text-blue-500">
            Across Industries.
          </span>
        </h2>

        <div className="mb-7 mt-7 h-1 w-20 bg-blue-500" />

        <p className="max-w-2xl text-lg leading-8 text-slate-400">
          We understand the unique challenges, talent requirements, and
          technology needs of different industries — helping businesses
          build stronger teams and move forward with confidence.
        </p>
      </motion.div>


      {/* ========================================= */}
      {/* RIGHT FEATURE PANEL */}
      {/* ========================================= */}

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-slate-900/70 p-8 shadow-2xl backdrop-blur-sm"
      >

        {/* BLUE GLOW */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
      {/* WORLD MAP */}
      <img
        src="/world-map.png"
        alt="Global network map"
        className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-70"
      />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
          {/* FEATURE POINTS */}
          <div className="space-y-7">

            {/* DOMAINS */}
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <Users size={27} />
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-400">
                  15+
                </h3>

                <p className="font-bold text-white">
                  Domains We Serve
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Diverse industry expertise to match every business need.
                </p>
              </div>
            </div>


            {/* TAILORED */}
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <Target size={27} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Tailored Solutions
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Industry-specific hiring strategies that deliver the right
                  talent.
                </p>
              </div>
            </div>


            {/* FUTURE READY */}
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <TrendingUp size={27} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Future-Ready Talent
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Access to skilled professionals who drive growth and
                  innovation.
                </p>
              </div>
            </div>

          </div>


          {/* ========================================= */}
          {/* WORLD MAP VISUAL */}
          {/* ========================================= */}

          <div className="relative min-h-[280px] overflow-hidden">

            {/* MAP GRID */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(59,130,246,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.25) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage:
                  "radial-gradient(circle at center, black 35%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(circle at center, black 35%, transparent 75%)",
              }}
            />

            {/* WORLD MAP STYLE */}
            <motion.div
              animate={{
                opacity: [0.45, 0.8, 0.45],
                scale: [0.98, 1, 0.98],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-4 flex items-center justify-center"
            >
              <div className="relative h-52 w-full max-w-md">

                {/* MAP SHAPE */}
                <div className="absolute left-[8%] top-[25%] h-14 w-24 rounded-[50%] border border-blue-500/40 bg-blue-500/5 rotate-[15deg]" />

                <div className="absolute left-[25%] top-[18%] h-24 w-20 rounded-[45%] border border-blue-500/40 bg-blue-500/5 rotate-[20deg]" />

                <div className="absolute left-[38%] top-[38%] h-20 w-16 rounded-[50%] border border-blue-500/40 bg-blue-500/5 rotate-[10deg]" />

                <div className="absolute right-[18%] top-[22%] h-20 w-28 rounded-[50%] border border-blue-500/40 bg-blue-500/5 rotate-[-12deg]" />

                <div className="absolute right-[8%] top-[48%] h-14 w-20 rounded-[50%] border border-blue-500/40 bg-blue-500/5 rotate-[20deg]" />

                <div className="absolute left-[48%] bottom-[8%] h-16 w-12 rounded-[50%] border border-blue-500/40 bg-blue-500/5" />


                {/* CONNECTION DOTS */}
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute left-[28%] top-[42%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.9)]"
                />

                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                  className="absolute left-[51%] top-[48%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.9)]"
                />

                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, delay: 1, repeat: Infinity }}
                  className="absolute right-[25%] top-[38%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.9)]"
                />


                {/* CONNECTION LINES */}
                <div className="absolute left-[29%] top-[44%] h-px w-[23%] rotate-[8deg] bg-gradient-to-r from-blue-500/70 to-transparent" />

                <div className="absolute left-[52%] top-[48%] h-px w-[23%] -rotate-[10deg] bg-gradient-to-r from-blue-500/70 to-transparent" />

                <div className="absolute left-[28%] top-[44%] h-20 w-24 rounded-full border-t border-blue-500/30 rotate-[25deg]" />

              </div>
            </motion.div>


            {/* MAP ICON */}
            <motion.div
              animate={{
                y: [-5, 5, -5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-2 right-2 flex h-12 w-12 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400"
            >
              <Globe2 size={25} />
            </motion.div>

          </div>

        </div>


        {/* EXPLORE BUTTON */}
        <div className="relative mt-5 flex justify-end">
          <a
            href="#industry-domains"
            className="group inline-flex items-center gap-3 rounded-xl border border-blue-500/70 bg-blue-500/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Explore All Domains
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

      </motion.div>

    </div>


    {/* ========================================= */}
    {/* FEATURED DOMAINS */}
    {/* ========================================= */}

    <div id="industry-domains" className="mt-16">

      <div className="mb-7 flex items-center justify-between">

        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-white"
        >
          Featured Domains
        </motion.h3>

        <button
          onClick={() => {
            const element = document.getElementById("industry-domains");
            element?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }}
          className="group hidden items-center gap-2 text-sm font-semibold text-blue-400 sm:flex"
        >
          View All 15+ Domains
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

      </div>


      {/* DOMAIN CAROUSEL */}

      <div className="relative">

        <div className="overflow-hidden">

          <div className="flex gap-5 overflow-x-auto pb-5 scrollbar-hide">

            {/* IT */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 transition-all group-hover:bg-blue-600 group-hover:text-white">
                <Monitor size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Information Technology
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Software, IT Services, Consulting & More
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* BANKING */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 text-green-400">
                <Landmark size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Banking & Financial Services
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Banking, Fintech, Insurance & NBFC
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* HEALTHCARE */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <HeartPulse size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Healthcare & Life Sciences
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Hospitals, Pharma, Biotech & Medical Devices
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* MANUFACTURING */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
                <Factory size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Manufacturing & Engineering
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Production, Automation, Industrial & More
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* RETAIL */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                <ShoppingCart size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Retail & E-commerce
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Retail, E-commerce, Supply Chain & Logistics
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* EDUCATION */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400">
                <GraduationCap size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Education
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                EdTech, Universities, Training & Learning
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* REAL ESTATE */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Building2 size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Real Estate
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Property, Infrastructure & Construction
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* ENERGY */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400">
                <Zap size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Energy & Utilities
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Power, Renewable Energy & Utilities
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* TELECOM */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
                <Radio size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Telecom
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Telecommunications, Networks & Connectivity
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* MEDIA */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-400">
                <Film size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Media & Entertainment
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Media, Content, Entertainment & Digital
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* HOSPITALITY */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-400">
                <Hotel size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Hospitality & Travel
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Hotels, Travel, Tourism & Hospitality
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>


            {/* STARTUPS */}
            <motion.div
              whileHover={{ y: -8 }}
              className="group min-w-[250px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <Rocket size={27} />
              </div>

              <h4 className="mt-7 text-xl font-bold text-white">
                Startups & Emerging Tech
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Startups, SaaS, AI & Emerging Technology
              </p>

              <div className="mt-6 flex justify-end text-blue-400">
                <ChevronRight size={20} />
              </div>
            </motion.div>

          </div>

        </div>


        {/* SCROLL ARROWS */}

        <div className="mt-6 flex justify-center gap-3">

          <button
            onClick={() => {
              const container = document.querySelector(
                "#industry-domains .overflow-x-auto"
              );

              container?.scrollBy({
                left: -350,
                behavior: "smooth",
              });
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:border-blue-500/50 hover:bg-blue-600"
            aria-label="Previous domains"
          >
            <ArrowRight className="rotate-180" size={18} />
          </button>


          <button
            onClick={() => {
              const container = document.querySelector(
                "#industry-domains .overflow-x-auto"
              );

              container?.scrollBy({
                left: 350,
                behavior: "smooth",
              });
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:border-blue-500/50 hover:bg-blue-600"
            aria-label="Next domains"
          >
            <ArrowRight size={18} />
          </button>

        </div>

      </div>


      {/* ========================================= */}
      {/* MANY MORE DOMAINS */}
      {/* ========================================= */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 px-7 py-7 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:px-9"
      >

        <div className="flex items-center gap-5">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
            <Grid2X2 size={27} />
          </div>

          <div>
            <p className="text-xl font-bold text-white">
              And Many More Domains
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Education, Real Estate, Energy, Telecom, Media, Hospitality,
              Startups & More.
            </p>
          </div>

        </div>


        <a
          href="#industry-domains"
          className="group flex shrink-0 items-center justify-center gap-3 rounded-xl border border-blue-500/70 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20"
        >
          Explore All 15+ Domains
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

      </motion.div>


      {/* ========================================= */}
      {/* DON'T SEE YOUR INDUSTRY */}
      {/* ========================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-transparent px-8 py-7 md:flex-row md:items-center"
      >

        <div>

          <p className="text-xl font-bold text-white">
            Don't see your industry?
          </p>

          <p className="mt-2 text-slate-400">
            Our team can build customized staffing and technology solutions
            for your business needs.
          </p>

        </div>


        <a
          href="#contact"
          className="group shrink-0 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
        >
          <span className="flex items-center gap-2">
            Talk to Us
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </a>

      </motion.div>

    </div>

  </div>
</section>

      {/* CAREERS SECTION */}
      <section
        id="careers"
        className="relative overflow-hidden bg-white px-6 py-24"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-16 max-w-3xl"
          >
            <p className="mb-5 text-sm font-bold tracking-[0.3em] text-blue-600">
              CAREERS
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
              Find the Right Opportunity.
              <br />
              <span className="text-blue-600">
                Build Your Future.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              We connect talented professionals with opportunities where their
              skills, ambition, and potential can make a real impact.
            </p>
          </motion.div>

          <div className="grid items-start gap-10 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white lg:p-10"
            >
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />

              <div className="relative">
                <h3 className="text-3xl font-bold">
                  Your next opportunity
                  <br />
                  could start here.
                </h3>

                <p className="mt-5 max-w-md leading-7 text-slate-400">
                  Whether you're looking for your next challenge, a new
                  industry, or an opportunity to grow, we're here to help you
                  move forward.
                </p>

                <div className="mt-10 grid grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-2xl font-extrabold text-blue-400">
                      100+
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Opportunities
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-2xl font-extrabold text-blue-400">
                      24/7
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Career Support
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-2xl font-extrabold text-blue-400">
                      6+
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Industries
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-10 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl"
                >
                  Start Your Journey
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </motion.div>

            {/* RIGHT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-slate-900">
                  Featured Opportunities
                </h3>

                <span className="text-sm font-semibold text-blue-600">
                  OPEN ROLES
                </span>
              </div>

              <div className="space-y-4">
                {/* JOB 1 */}
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">
                        Software Developer
                      </h4>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          Full Time
                        </span>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          Hybrid
                        </span>
                      </div>
                    </div>

                    <button className="flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-3">
                      Apply Now
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>

                {/* JOB 2 */}
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">
                        HR Recruiter
                      </h4>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          Full Time
                        </span>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          On-site
                        </span>
                      </div>
                    </div>

                    <button className="flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-3">
                      Apply Now
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>

                {/* JOB 3 */}
                <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">
                        Business Analyst
                      </h4>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          Full Time
                        </span>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          Remote
                        </span>
                      </div>
                    </div>

                    <button className="flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-3">
                      Apply Now
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition-all hover:gap-3"
              >
                Explore All Opportunities
                <ArrowUpRight size={19} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="relative overflow-hidden bg-slate-50 px-6 py-24"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <p className="mb-5 text-sm font-bold tracking-[0.3em] text-blue-600">
              CONTACT US
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
              Let's Build Something
              <br />
              <span className="text-blue-600">
                Great Together.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Whether you are looking for the right talent, workforce
              solutions, technology support, or your next career opportunity,
              our team is ready to help.
            </p>
          </motion.div>

          <div className="grid items-stretch gap-10 lg:grid-cols-2">
            {/* LEFT CONTACT DETAILS */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-2xl lg:p-10"
            >
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
              <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative">
                <h3 className="text-3xl font-bold">
                  Let's start a conversation.
                </h3>

                <p className="mt-5 max-w-lg leading-7 text-slate-400">
                  Tell us what you are looking for, and our team will help you
                  find the right people, the right solution, and the right
                  opportunity.
                </p>

                <div className="mt-10 space-y-5">
                  {/* EMAIL */}
                  <div className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                      <Mail size={24} />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">
                        Email Us
                      </p>

                      <p className="mt-1 font-semibold text-white">
                        info@abmtechsolutions.com
                      </p>
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                      <Phone size={24} />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">
                        Call Us
                      </p>

                      <p className="mt-1 font-semibold text-white">
                        +91 95951 53152
                      </p>
                    </div>
                  </div>

                  {/* LOCATION */}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Indira%20Nagar%2C%20Nashik%2C%20Maharashtra%2C%20India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-white/10"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white">
                      <MapPin size={24} />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">
                        Location
                      </p>

                      <p className="mt-1 font-semibold text-white transition-colors group-hover:text-blue-400">
                        Nashik, Maharashtra, India
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Indira Nagar • Click to view on map
                      </p>
                    </div>
                  </a>
                </div>

                <div className="mt-10 border-t border-white/10 pt-7">
                  <p className="text-sm leading-6 text-slate-500">
                    Right People. Right Skills. Right Time.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT CONTACT FORM */}
            <motion.div
              id="contact-form"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 lg:p-10"
            >
              <div className="mb-8">
                <p className="text-sm font-bold tracking-[0.2em] text-blue-600">
                  SEND A MESSAGE
                </p>

                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  How can we help?
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  Fill out the form below and we'll get back to you shortly.
                </p>
              </div>

              <div className="space-y-5">
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Your Message
                  </label>

                  <textarea
                    placeholder="Tell us how we can help you..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                  {/* ATTACH CV */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Attach Your CV
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50 px-5 py-4 transition hover:border-blue-500 hover:bg-blue-100">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {cvFile ? cvFile.name : "Upload your CV"}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        PDF, DOC or DOCX • Max 5MB
                      </p>
                    </div>

                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                    />

                    <span className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
                      Choose File
                    </span>
                  </label>
                </div>
                {/* SEND BUTTON */}
<button
  type="button"
  onClick={async () => {
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("email", email);
      formData.append("message", message);

      if (cvFile) {
        formData.append("cv", cvFile);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert("Thank you! Your message has been submitted successfully.");
        setSubmitted(true);

        // Clear form
        setName("");
        setEmail("");
        setMessage("");
        setCvFile(null);
      } else {
        alert(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Unable to submit the form. Please try again.");
    }
  }}
  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/30"
>
  Send Message

  <Send
    size={19}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* SUCCESS POPUP */}
        {submitted && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-6 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-30" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-xl">
                  <span className="text-5xl font-bold text-white">
                    ✓
                  </span>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Message Sent!
              </h2>

              <p className="mt-4 text-lg leading-7 text-slate-600">
                Thank you for contacting{" "}
                <span className="font-semibold text-slate-900">
                  ABM Tech Solutions
                </span>
                .
                <br />
                We'll get back to you shortly.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");

                  window.location.href = "/#home";
                }}
                className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-6 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            {/* COMPANY */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold">
                ABM Tech Solutions
              </h2>

              <p className="mt-4 max-w-md leading-7 text-slate-400">
                Right People. Right Skills. Right Time.
                <br />
                Technology, recruitment, staffing and workforce solutions
                for modern businesses.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="mb-4 font-semibold">
                Quick Links
              </h3>

              <div className="space-y-3 text-slate-400">
                <a
                  href="#about"
                  className="block transition hover:text-white"
                >
                  About
                </a>

                <a
                  href="#services"
                  className="block transition hover:text-white"
                >
                  Services
                </a>

                <a
                  href="#industries"
                  className="block transition hover:text-white"
                >
                  Industries
                </a>

                <a
                  href="#careers"
                  className="block transition hover:text-white"
                >
                  Careers
                </a>
              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="mb-4 font-semibold">
                Contact
              </h3>

              <div className="space-y-3 text-slate-400">
                <p>info@abmtechsolutions.com</p>
                <p>+91 9595153152</p>
                <p>India</p>
              </div>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row">
            <p>
              © 2026 ABM Tech Solutions. All rights reserved.
            </p>

            <p>
              Right People. Right Skills. Right Time.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}